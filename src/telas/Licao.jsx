import { useEffect, useMemo, useState } from 'react';
import { LICOES } from '../conteudo/trilha.js';
import { TECLAS_LACUNA } from '../conteudo/dicas.js';
import { NOTA_MINIMA } from '../progresso.js';
import { AjudaProfessor, Editor, Html, NOME_LINGUAGEM, Quadro, Teclas } from '../componentes.jsx';
import { normalizar, prepararCsharp, prepararPython, rodar } from '../executar/executar.js';

const embaralhar = (n) => {
  const v = [...Array(n).keys()];
  for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
  return v.every((x, i) => x === i) ? v.reverse() : v;
};

export default function Licao({ modo, licaoId, itens, inicio, aoResponder, aoConcluir, aoSair, aoVerErro, BarraAcao }) {
  const licao = licaoId ? LICOES[licaoId] : null;
  const lista = useMemo(() => itens || licao.exercicios.map((_, i) => ({ licaoId, indice: i })), [itens, licao, licaoId]);
  const [passo, setPasso] = useState(modo === 'revisao' ? 2 : inicio ?? 0);
  const [atual, setAtual] = useState(0);
  const [resultados, setResultados] = useState([]);
  const [respondido, setRespondido] = useState(null);
  const [fim, setFim] = useState(null);
  const duo = !!(licao?.py && licao?.cs);
  const PASSOS = ['Ideia', duo ? 'Lado a lado' : 'No código', 'Prática'];
  const dadosLicao = licao && { titulo: licao.titulo, parte: licao.nomeParte, nivel: licao.nivel, ideia: licao.ideia, analogia: licao.analogia, linguagens: duo ? 'Python e C#' : NOME_LINGUAGEM[licao.exemplo?.linguagem || (licao.py ? 'python' : 'csharp')] };
  const exemplo = licao?.exemplo || (licao?.py ? { linguagem: 'python', codigo: licao.py } : { linguagem: 'csharp', codigo: licao?.cs });

  useEffect(() => {
    prepararPython();
    if (lista.some(({ licaoId: l, indice }) => LICOES[l].exercicios[indice].linguagem === 'csharp' && LICOES[l].exercicios[indice].tipo === 'codigo')) prepararCsharp();
  }, [lista]);
  useEffect(() => { window.scrollTo(0, 0); }, [passo, atual, fim]);

  const item = lista[atual];
  const ex = item && LICOES[item.licaoId].exercicios[item.indice];

  function responder(acertou, explicacao) {
    setRespondido({ acertou, explicacao });
    setResultados((r) => [...r, acertou]);
    aoResponder(`${item.licaoId}:${item.indice}`, acertou);
  }

  function proximo() {
    if (atual + 1 < lista.length) { setAtual(atual + 1); setRespondido(null); return; }
    const certas = resultados.filter(Boolean).length;
    const nota = Math.round((certas / resultados.length) * 100);
    setFim({ certas, nota });
    if (modo === 'licao') aoConcluir(licaoId, nota);
  }

  const cabecalho = modo === 'licao' && (
    <div className="passos">{PASSOS.map((p, i) => <div key={p} className={`passo ${i === passo ? 'on' : i < passo ? 'visto' : ''}`}><i />{p}</div>)}</div>
  );

  if (fim) {
    return (
      <>
        {cabecalho}
        <div className="exerc final">
          <div className="grande">{fim.nota}%</div>
          <p>{fim.certas} de {resultados.length} certas{modo === 'licao' && fim.nota >= NOTA_MINIMA && <> · <span className="xp-ganho">lição concluída</span></>}</p>
          <p className="suave">{modo === 'revisao' ? 'O que acertou volta mais tarde, com intervalo maior; o que errou volta amanhã.' : fim.nota >= NOTA_MINIMA ? 'Os erros voltam na revisão, para fixar. ⋆˚✮' : `Com ${NOTA_MINIMA}% a lição fica concluída. Os erros voltam na revisão.`}</p>
        </div>
        <BarraAcao>
          {modo === 'licao' && <button className="botao fantasma" onClick={() => { setPasso(2); setAtual(0); setResultados([]); setRespondido(null); setFim(null); }}>Refazer a prática</button>}
          <button className="botao" onClick={aoSair}>Concluir</button>
        </BarraAcao>
      </>
    );
  }

  if (modo === 'licao' && passo === 0) {
    return (
      <>
        {cabecalho}
        <div className="texto">
          <Html html={licao.ideia} className="texto" />
          <div className="analogia">⋆˚✮ {licao.analogia}</div>
        </div>
        <AjudaProfessor rotulo="Explicar de outro jeito" acao="explicar" dados={dadosLicao} />
        <AjudaProfessor rotulo="Perguntar ao professor" acao="perguntar" dados={dadosLicao} comPergunta />
        <BarraAcao><button className="botao" onClick={() => setPasso(1)}>Ver no código →</button></BarraAcao>
      </>
    );
  }

  if (modo === 'licao' && passo === 1) {
    return (
      <>
        {cabecalho}
        {duo ? <div className="duo"><Quadro linguagem="python" codigo={licao.py} /><Quadro linguagem="csharp" codigo={licao.cs} /></div> : <Quadro linguagem={exemplo.linguagem} codigo={exemplo.codigo} />}
        <div className="texto">
          <p className="suave">{duo ? 'A mesma lógica nas duas. O que muda é a escrita:' : 'O que observar:'}</p>
          <ul>{licao.diferencas.map(([l, t]) => <li key={l}><strong>{l}:</strong> <Html como="span" html={t} /></li>)}</ul>
        </div>
        <div className="erros-comuns">
          <span className="rotulo">Erros comuns</span>
          {licao.erros.map(([s, t]) => <div key={s + t}><b>{s}</b><Html como="span" html={t} /></div>)}
        </div>
        <BarraAcao>
          <button className="botao fantasma" onClick={() => setPasso(0)}>← Ideia</button>
          <button className="botao" onClick={() => setPasso(2)}>Praticar →</button>
        </BarraAcao>
      </>
    );
  }

  return (
    <>
      {cabecalho}
      <div className="exerc" key={`${item.licaoId}:${item.indice}:${atual}`}>
        <div className="pontos">{lista.map((_, k) => <i key={k} className={k < resultados.length ? (resultados[k] ? 'ok' : 'mal') : k === atual ? 'agora' : ''} />)}</div>
        <div className="tipo">✦ {ex.titulo}{modo === 'revisao' && <span className="suave" style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 500 }}>· {LICOES[item.licaoId].titulo}</span>}</div>
        <Html className="enunciado" html={ex.enunciado} />
        <Exercicio ex={ex} respondido={respondido} responder={responder} aoVerErro={aoVerErro} BarraAcao={BarraAcao} proximo={proximo} ultimo={atual + 1 === lista.length} />
        {respondido && (
          <div className={`retorno ${respondido.acertou ? 'ok' : 'mal'}`}>
            <strong>{respondido.acertou ? 'Isso! +10 XP' : 'Ainda não.'}</strong> <Html como="span" html={respondido.explicacao} />
          </div>
        )}
      </div>
    </>
  );
}

function Exercicio(props) {
  const { ex, respondido, proximo, ultimo, BarraAcao } = props;
  const avancar = respondido && <BarraAcao><button className="botao" onClick={proximo}>{ultimo ? 'Ver resultado' : 'Próximo →'}</button></BarraAcao>;
  const Corpo = { prever: Opcoes, traduzir: Opcoes, conceito: Opcoes, lacuna: Lacuna, erro: AcharErro, ordenar: Ordenar, codigo: Codigo }[ex.tipo];
  return <><Corpo {...props} />{avancar}</>;
}

function Opcoes({ ex, respondido, responder, BarraAcao }) {
  const [escolha, setEscolha] = useState(null);
  const alvo = ex.tipo === 'traduzir' ? ex.alvo : ex.linguagem;
  return (
    <>
      {ex.codigo && <Quadro linguagem={ex.linguagem} codigo={ex.codigo} />}
      {ex.tipo === 'traduzir' && <span className="rotulo">Em {NOME_LINGUAGEM[alvo]}:</span>}
      <div className="opcoes">
        {ex.opcoes.map((o, k) => {
          const classe = respondido ? (k === ex.certa ? 'ok' : k === escolha ? 'mal' : 'apagada') : '';
          return (
            <button key={k} className={`op ${classe}`} disabled={!!respondido} onClick={() => { setEscolha(k); responder(k === ex.certa, ex.porque); }}>
              <b>{'ABCD'[k]}</b>{ex.tipo === 'traduzir' ? <pre>{o}</pre> : <span>{o}</span>}
            </button>
          );
        })}
      </div>
      {!respondido && <BarraAcao><span className="info">Escolha uma opção</span></BarraAcao>}
    </>
  );
}

function Lacuna({ ex, respondido, responder, BarraAcao }) {
  const partes = ex.codigo.split(/\[\[(\d)\]\]/);
  const [valores, setValores] = useState(() => ex.respostas.map(() => ''));
  const certo = (k) => ex.respostas[k].includes(normalizar(valores[k]).replace(/\s+/g, ''));
  return (
    <>
      <div className="quadro">
        <div className={`ling ling-${ex.linguagem}`}>{NOME_LINGUAGEM[ex.linguagem]}</div>
        <pre>{partes.map((p, i) => (i % 2 === 0 ? p : (
          <input key={i} className={`lacuna ${respondido ? (certo(+p - 1) ? 'ok' : 'mal') : ''}`} value={valores[+p - 1]} disabled={!!respondido}
            onChange={(e) => setValores((v) => v.map((x, k) => (k === +p - 1 ? e.target.value : x)))}
            autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label={`Lacuna ${p}`} />
        )))}</pre>
      </div>
      {!respondido && <Teclas lista={TECLAS_LACUNA} solta />}
      {!respondido && <BarraAcao><button className="botao" disabled={valores.some((v) => !v.trim())} onClick={() => responder(ex.respostas.every((_, k) => certo(k)), ex.porque)}>Conferir</button></BarraAcao>}
    </>
  );
}

function AcharErro({ ex, respondido, responder, BarraAcao }) {
  const [escolha, setEscolha] = useState(null);
  return (
    <>
      <div className="cod-linhas">
        {ex.codigo.split('\n').map((l, k) => (
          <button key={k} className={`cod-linha ${respondido ? (k === ex.certa ? 'ok' : k === escolha ? 'mal' : '') : ''}`} disabled={!!respondido} onClick={() => { setEscolha(k); responder(k === ex.certa, ex.porque); }}>
            <span className="n">{k + 1}</span>{l}
          </button>
        ))}
      </div>
      {!respondido && <BarraAcao><span className="info">Toque numa linha</span></BarraAcao>}
    </>
  );
}

function Ordenar({ ex, respondido, responder, BarraAcao }) {
  const [ordem] = useState(() => embaralhar(ex.linhas.length));
  const [montagem, setMontagem] = useState([]);
  const certa = (k, pos) => ex.linhas[k] === ex.linhas[pos];
  return (
    <>
      <div className="montagem" aria-label="Seu programa">
        {montagem.length === 0 && <span className="vazia">Toque nas linhas abaixo, na ordem certa</span>}
        {montagem.map((k, pos) => (
          <button key={pos} className="peca" disabled={!!respondido} style={respondido ? { background: certa(k, pos) ? 'var(--okfundo)' : 'var(--errofundo)' } : undefined} onClick={() => setMontagem((m) => m.filter((_, i) => i !== pos))}>{ex.linhas[k]}</button>
        ))}
      </div>
      {!respondido && (
        <div className="cod-linhas">
          {ordem.map((k) => <button key={k} className={`cod-linha ${montagem.includes(k) ? 'usada' : ''}`} disabled={montagem.includes(k)} onClick={() => setMontagem((m) => [...m, k])}>{ex.linhas[k]}</button>)}
        </div>
      )}
      {!respondido && <BarraAcao>
        <button className="botao fantasma" disabled={!montagem.length} onClick={() => setMontagem([])}>Limpar</button>
        <button className="botao" disabled={montagem.length < ex.linhas.length} onClick={() => responder(montagem.every((k, pos) => certa(k, pos)), ex.porque)}>Conferir</button>
      </BarraAcao>}
    </>
  );
}

function resumirResultado(r, ex) {
  if (r.erro) return `Erro: ${r.erro}`;
  if (!r.testado) return `Saída: ${r.saida || '(nada)'}`;
  if (ex.linguagem === 'python') return r.testes.map((t) => `${t.ok ? 'passou' : 'falhou'}: ${t.expr} → esperado ${t.esperado}${t.ok ? '' : `, veio ${t.erro || t.obtido}`}`).join('\n');
  return `Saída esperada: ${ex.saida}\nSaída obtida: ${r.saida || '(nada)'}`;
}

function Codigo({ ex, respondido, responder, aoVerErro, BarraAcao }) {
  const [codigo, setCodigo] = useState(ex.inicial);
  const [resultado, setResultado] = useState(null);
  const [rodando, setRodando] = useState(false);
  const [dicas, setDicas] = useState(0);
  const total = ex.dicas.length + 1;

  async function executar(testar) {
    setRodando(true);
    const r = await rodar(ex.linguagem, codigo, testar ? (ex.linguagem === 'python' ? { testes: ex.testes } : { saida: ex.saida }) : {});
    setRodando(false);
    setResultado({ ...r, testado: testar });
    if (testar && r.passou && !respondido) {
      const viuResposta = dicas >= total;
      responder(!viuResposta, viuResposta ? 'Funcionou, mas com a resposta aberta: este volta na revisão para fixar.' : 'Todos os testes passaram.');
    }
  }

  return (
    <>
      <Editor id="editor-exercicio" linguagem={ex.linguagem} valor={codigo} aoMudar={setCodigo} aoRodar={() => executar(false)} rodando={rodando} resultado={resultado} aoVerErro={aoVerErro}
        botoes={<>
          <button className="botao fantasma peq" disabled={rodando} onClick={() => executar(false)}>▶ Rodar</button>
          <button className="botao peq" disabled={rodando || !!respondido} onClick={() => executar(true)}>✓ Testar</button>
        </>} />
      {resultado?.testado && !resultado.erro && ex.linguagem === 'python' && (
        <div className="testes">
          {resultado.testes.map((t) => (
            <div key={t.expr} className={`teste ${t.ok ? 'ok' : 'mal'}`}>
              <span>{t.ok ? '✓' : '✗'}</span>
              <span><code>{t.expr}</code> → esperado <code>{t.esperado}</code>{!t.ok && <>, veio <code>{t.erro || t.obtido}</code></>}</span>
            </div>
          ))}
        </div>
      )}
      {resultado?.testado && !resultado.erro && ex.linguagem === 'csharp' && (
        <div className={`teste ${resultado.passou ? 'ok' : 'mal'}`}>
          <span>{resultado.passou ? '✓' : '✗'}</span>
          <span>Saída esperada: <code>{ex.saida.replace(/\n/g, ' ⏎ ')}</code>{!resultado.passou && <>; veio: <code>{resultado.saida.trim().replace(/\r?\n/g, ' ⏎ ') || '(nada)'}</code></>}</span>
        </div>
      )}
      {resultado && !resultado.passou && !respondido && (
        <AjudaProfessor rotulo="Pedir uma dica ao professor" acao="dica-codigo" dados={() => ({ enunciado: ex.enunciado, linguagem: NOME_LINGUAGEM[ex.linguagem], codigo, resultado: resumirResultado(resultado, ex) })} />
      )}
      {dicas > 0 && (
        <div className="dicas">
          {ex.dicas.slice(0, dicas).map((d, k) => <div key={k} className="dica"><strong>Dica {k + 1}:</strong> <Html como="span" html={d} /></div>)}
          {dicas >= total && <div className="dica"><strong>Resposta:</strong><pre>{ex.solucao}</pre></div>}
        </div>
      )}
      {!respondido && <BarraAcao>
        <button className="botao fantasma" disabled={dicas >= total} onClick={() => setDicas((d) => d + 1)}>{dicas === total - 1 ? 'Ver resposta' : 'Pedir dica'}</button>
        <button className="botao fantasma" onClick={() => responder(false, 'Sem problema: este volta na revisão.')}>Pular</button>
      </BarraAcao>}
    </>
  );
}
