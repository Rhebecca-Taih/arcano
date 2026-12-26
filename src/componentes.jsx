import { useEffect, useRef, useState } from 'react';
import { TECLAS } from './conteudo/dicas.js';
import { explicarErro } from './conteudo/erros.js';
import { aoMudarEstado, estadoCsharp, estadoPython } from './executar/executar.js';
import { pedirAoProfessor, usePonte } from './professor.js';

export const NOME_LINGUAGEM = { python: 'Python', csharp: 'C#', sql: 'SQL', terminal: 'Terminal', json: 'JSON' };

export function Html({ como: Tag = 'div', html, ...resto }) {
  return <Tag {...resto} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Quadro({ linguagem, codigo }) {
  return (
    <div className="quadro">
      <div className={`ling ling-${linguagem}`}>{NOME_LINGUAGEM[linguagem]}</div>
      <pre>{codigo}</pre>
    </div>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// BARRA DE SÍMBOLOS
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

let ultimoCampo = null;
if (typeof document !== 'undefined') {
  document.addEventListener('focusin', (e) => { if (e.target.matches?.('textarea[data-codigo], input.lacuna')) ultimoCampo = e.target; });
}

function inserir(texto) {
  const campo = ultimoCampo && document.body.contains(ultimoCampo) ? ultimoCampo : document.querySelector('textarea[data-codigo], input.lacuna');
  if (!campo || campo.disabled || campo.readOnly) return;
  const par = texto.length === 2 && ['()', '""', '[]', '{}'].includes(texto);
  campo.focus();
  campo.setRangeText(texto, campo.selectionStart, campo.selectionEnd, 'end');
  if (par) campo.selectionStart = campo.selectionEnd = campo.selectionEnd - 1;
  campo.dispatchEvent(new Event('input', { bubbles: true }));
}

export function Teclas({ lista = TECLAS, solta = false }) {
  return (
    <div className={`teclas ${solta ? 'solta' : ''}`} role="toolbar" aria-label="Símbolos">
      {lista.map(([rotulo, texto]) => (
        <button key={rotulo} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => inserir(texto)} aria-label={`Inserir ${rotulo}`}>{rotulo}</button>
      ))}
    </div>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// EDITOR
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

function teclaNoEditor(e, aoRodar) {
  const ta = e.currentTarget;
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); aoRodar?.(); return; }
  if (e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  if (e.key === 'Enter' && !e.shiftKey) {
    const inicio = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
    const linha = ta.value.slice(inicio, ta.selectionStart);
    let recuo = linha.match(/^ */)[0];
    if (/[:{]\s*$/.test(linha)) recuo += '    ';
    e.preventDefault();
    ta.setRangeText('\n' + recuo, ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

export function useEstadoMotores() {
  const [, setN] = useState(0);
  useEffect(() => aoMudarEstado(() => setN((n) => n + 1)), []);
  return { python: estadoPython(), csharp: estadoCsharp() };
}

export function Editor({ id, linguagem, valor, aoMudar, aoRodar, botoes, resultado, rodando, comEntrada, entrada, aoMudarEntrada, aoVerErro }) {
  const motores = useEstadoMotores();
  const estado = motores[linguagem];
  const [mostrarEntrada, setMostrarEntrada] = useState(!!entrada);
  return (
    <div className="editor">
      <div className="barra-ed">
        <span className={`ling-${linguagem}`}>{NOME_LINGUAGEM[linguagem]}</span>
        <span className="esp" />
        {botoes}
      </div>
      <Teclas />
      <textarea id={id} data-codigo value={valor} onChange={(e) => aoMudar(e.target.value)} onKeyDown={(e) => teclaNoEditor(e, aoRodar)} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" aria-label={`Editor de código ${NOME_LINGUAGEM[linguagem]}`} rows={Math.max(8, valor.split('\n').length + 1)} />
      {comEntrada && (
        <div className="entrada">
          {mostrarEntrada
            ? <><span className="rotulo">Entrada (o que o input / ReadLine recebe, uma linha por vez)</span><textarea value={entrada} onChange={(e) => aoMudarEntrada(e.target.value)} spellCheck={false} aria-label="Entrada do programa" /></>
            : <button type="button" className="link" style={{ alignSelf: 'flex-start', fontSize: 13 }} onClick={() => setMostrarEntrada(true)}>+ entrada (para input / ReadLine)</button>}
        </div>
      )}
      <div className="console" aria-live="polite">
        {rodando
          ? <span className="carregando">{estado === 'pronto' ? 'Rodando…' : linguagem === 'csharp' ? 'Preparando o C# (só na primeira vez, pode levar alguns segundos)…' : 'Preparando o Python (só na primeira vez)…'}</span>
          : resultado ? (resultado.saida || (resultado.erro ? '' : <span className="vazio">(o programa não mostrou nada)</span>)) : <span className="vazio">A saída aparece aqui</span>}
      </div>
      {!rodando && resultado?.erro && <ErroExplicado erro={resultado.erro} linguagem={linguagem} aoVerErro={aoVerErro} />}
    </div>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// ERROS
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

export function ErroExplicado({ erro, linguagem, aoVerErro }) {
  const primeira = String(erro).split('\n')[0];
  const info = explicarErro(primeira, linguagem) || explicarErro(erro, linguagem);
  return (
    <div className="erro-card" style={{ margin: 8 }} role="alert">
      <div className="erro-en">{erro}</div>
      {info ? (
        <dl>
          <dt>Tradução</dt><dd>{info.ptPreenchido}</dd>
          <dt>O que significa</dt><Html como="dd" html={info.significa} />
          <dt>Como resolver</dt><Html como="dd" html={info.resolver} />
          {aoVerErro && <dd><button type="button" className="link" onClick={() => aoVerErro(info.id)}>Ver este erro nas Dicas</button></dd>}
        </dl>
      ) : (
        <dl><dd className="suave">Este erro ainda não está no guia de erros. A mensagem em inglês diz o tipo do erro e a linha.</dd></dl>
      )}
    </div>
  );
}

export function CartaoErro({ erro, realce }) {
  const ref = useRef(null);
  useEffect(() => { if (realce) ref.current?.scrollIntoView({ block: 'center' }); }, [realce]);
  return (
    <div ref={ref} id={`erro-${erro.id}`} className={`erro-card catalogo ${realce ? 'realce' : ''}`}>
      <div className="erro-en">{erro.en}</div>
      <dl>
        <dt>Tradução</dt><dd>{erro.pt.replace(/\$\d/g, '…')}</dd>
        <dt>O que significa</dt><Html como="dd" html={erro.significa} />
        <dt>Como resolver</dt><Html como="dd" html={erro.resolver} />
        <dt>Exemplo</dt><dd><pre>{erro.exemplo}</pre></dd>
      </dl>
    </div>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// PROFESSOR NO PC
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

function TrechoComCodigo({ texto }) {
  return texto.split(/(`[^`\n]+`)/).map((pedaco, i) => (pedaco.startsWith('`') && pedaco.endsWith('`') && pedaco.length > 2 ? <code key={i}>{pedaco.slice(1, -1)}</code> : pedaco));
}

export function TextoProfessor({ texto }) {
  const partes = texto.split(/```[\w#+-]*\n?([\s\S]*?)```/);
  return partes.map((parte, i) => (i % 2 === 1
    ? <pre key={i}>{parte.replace(/\n$/, '')}</pre>
    : parte.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean).map((p, k) => <p key={`${i}-${k}`}><TrechoComCodigo texto={p.replace(/\*\*/g, '')} /></p>)));
}

export function AjudaProfessor({ rotulo, acao, dados, comPergunta }) {
  const ligada = usePonte();
  const [estado, setEstado] = useState({ fase: 'pronto' });
  const [pergunta, setPergunta] = useState('');
  if (!ligada) return null;
  async function pedir() {
    setEstado({ fase: 'pensando' });
    try {
      const base = typeof dados === 'function' ? dados() : dados;
      const texto = await pedirAoProfessor(acao, comPergunta ? { ...base, pergunta } : base);
      setEstado({ fase: 'pronto', texto });
    } catch (e) {
      setEstado({ fase: 'falha', erro: e.message });
    }
  }
  return (
    <div className="professor">
      {comPergunta && (
        <textarea className="pergunta-professor" rows={2} value={pergunta} onChange={(e) => setPergunta(e.target.value)} placeholder="Escreva a sua dúvida sobre esta lição" aria-label="Pergunta para o professor" />
      )}
      <button type="button" className="botao fantasma peq" disabled={estado.fase === 'pensando' || (comPergunta && !pergunta.trim())} onClick={pedir}>✦ {rotulo}</button>
      {estado.fase === 'pensando' && <p className="suave" role="status">O professor está pensando…</p>}
      {estado.texto && estado.fase !== 'pensando' && (
        <div className="resposta-professor" role="status">
          <span className="rotulo">✦ Professor</span>
          <TextoProfessor texto={estado.texto} />
        </div>
      )}
      {estado.fase === 'falha' && <p className="erro-professor" role="alert">Não deu para falar com o professor: {estado.erro}</p>}
    </div>
  );
}
