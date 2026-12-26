import { useEffect, useMemo, useRef, useState } from 'react';
import { LICOES, ORDEM, TOTAL_ITENS, TRILHA } from '../conteudo/trilha.js';
import { ATALHOS, DESAFIOS, SIMBOLOS } from '../conteudo/dicas.js';
import { ERROS } from '../conteudo/erros.js';
import { desafioDoDia, paraRevisar, somarDias } from '../progresso.js';
import { AjudaProfessor, CartaoErro, Editor, Html, NOME_LINGUAGEM } from '../componentes.jsx';
import { prepararCsharp, prepararPython, rodar } from '../executar/executar.js';
import * as N from '../nuvem.js';
import { Conquistas, Constancia, MapaNiveis, Missao } from './Carreira.jsx';

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// INÍCIO
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

export function Inicio({ p, hoje, abrirLicao, abrirRevisao, abrirDesafio, abrirCheckup }) {
  const feitas = ORDEM.filter((id) => p.licoes[id]?.feita).length;
  const proxima = ORDEM.find((id) => !p.licoes[id]?.feita);
  const revisar = paraRevisar(p, hoje);
  const desafio = desafioDoDia(DESAFIOS, hoje);
  const xpHoje = p.dias[hoje] || 0;
  return (
    <>
      {proxima ? (
        <div className="hero">
          <span className="rotulo">{feitas ? 'Continuar' : 'Começar'}</span>
          <h2>{LICOES[proxima].titulo}</h2>
          <p className="suave">{LICOES[proxima].nomeParte} · {LICOES[proxima].nivel} · {LICOES[proxima].exercicios.length} exercícios</p>
          <div className="trilho" aria-label={`${feitas} de ${TOTAL_ITENS} lições`}><i style={{ width: `${(feitas / TOTAL_ITENS) * 100}%` }} /></div>
          <button className="botao cheio" onClick={() => abrirLicao(proxima)}>{p.licoes[proxima] ? 'Continuar' : 'Começar'} ⋆˚✮</button>
        </div>
      ) : (
        <div className="hero">
          <span className="rotulo">Trilha</span>
          <h2>Todas as lições disponíveis estão feitas ⋆˚✮</h2>
          <p className="suave">Agora é revisar, treinar e encarar o desafio do dia.</p>
        </div>
      )}
      <Missao p={p} hoje={hoje} proxima={proxima} revisar={revisar} />
      <MapaNiveis p={p} aoCheckup={abrirCheckup} />
      <div className="numeros">
        <div className="num"><b>{p.sequencia}</b><span>dias seguidos</span></div>
        <div className="num"><b>{xpHoje}</b><span>XP hoje</span></div>
        <div className="num"><b>{revisar.length}</b><span>para revisar</span></div>
      </div>
      {revisar.length > 0 && (
        <div className="cartao">
          <span className="rotulo">↻ Revisão de hoje</span>
          <p>{revisar.length} exercício{revisar.length > 1 ? 's' : ''} que você errou volta{revisar.length > 1 ? 'm' : ''} hoje, para fixar.</p>
          <button className="botao fantasma peq" onClick={abrirRevisao}>Revisar agora</button>
        </div>
      )}
      <div className="cartao destaque">
        <span className="rotulo">✦ Desafio do dia · {desafio.linguagem === 'python' ? 'Python' : 'C#'}</span>
        <p>{desafio.texto}</p>
        <button className="botao fantasma peq" onClick={() => abrirDesafio(desafio)}>Abrir no Treino</button>
      </div>
      <Constancia p={p} hoje={hoje} />
      <Conquistas p={p} />
    </>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// TRILHA
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

export function Trilha({ p, parte, setParte, abrirLicao }) {
  const t = TRILHA.find((x) => x.id === parte);
  let n = 0;
  return (
    <>
      <div className="seg" role="tablist">{TRILHA.map((x) => <button key={x.id} role="tab" aria-selected={x.id === parte} className={x.id === parte ? 'on' : ''} onClick={() => setParte(x.id)}>{x.nome}</button>)}</div>
      <p className="suave">{t.desc}</p>
      {t.niveis.map((nv) => (
        <div key={nv.nome} className="coluna">
          <span className="rotulo">{nv.nome}</span>
          <div className="lista">
            {nv.itens.map(([id, nome]) => {
              n++;
              const info = id && p.licoes[id];
              const classe = info?.feita ? 'feita' : id ? 'pronta' : '';
              return (
                <button key={nome} className={`item-l ${classe}`} disabled={!id} onClick={() => abrirLicao(id)}>
                  <span className="bola">{info?.feita ? '✓' : n}</span>
                  <span className="t">{nome}<small>{info?.feita ? `feita · melhor nota ${info.melhor}%` : info ? `tentada · melhor nota ${info.melhor}%` : id ? 'disponível' : 'em breve'}</small></span>
                  {id && <span className="suave" aria-hidden>›</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// TREINO
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

export function Treino({ p, linguagem, setLinguagem, salvarTreino, desafio, aoVerErro }) {
  const [resultado, setResultado] = useState(null);
  const [rodando, setRodando] = useState(false);
  const [entrada, setEntrada] = useState('');
  useEffect(() => { if (linguagem === 'python') prepararPython(); else prepararCsharp(); setResultado(null); }, [linguagem]);
  async function executar() {
    setRodando(true);
    const r = await rodar(linguagem, p.treino[linguagem], { entrada });
    setRodando(false);
    setResultado(r);
  }
  return (
    <>
      <div className="seg" role="tablist">
        {[['python', 'Python'], ['csharp', 'C#']].map(([id, nome]) => <button key={id} role="tab" aria-selected={id === linguagem} className={id === linguagem ? 'on' : ''} onClick={() => setLinguagem(id)}>{nome}</button>)}
      </div>
      {desafio && desafio.linguagem === linguagem && <div className="cartao destaque"><span className="rotulo">✦ Desafio do dia</span><p>{desafio.texto}</p></div>}
      <p className="suave" style={{ fontSize: 14 }}>Espaço livre para testar código. O que estiver aqui fica salvo.</p>
      <Editor id="editor-treino" linguagem={linguagem} valor={p.treino[linguagem]} aoMudar={(v) => salvarTreino(linguagem, v)} aoRodar={executar} rodando={rodando} resultado={resultado} aoVerErro={aoVerErro}
        comEntrada entrada={entrada} aoMudarEntrada={setEntrada}
        botoes={<button className="botao peq" disabled={rodando} onClick={executar}>▶ Rodar</button>} />
      <AjudaProfessor key={`revisar-${linguagem}`} rotulo="Revisar meu código" acao="revisar-codigo"
        dados={() => ({ linguagem: NOME_LINGUAGEM[linguagem], codigo: p.treino[linguagem], resultado: resultado ? (resultado.erro ? `Erro: ${resultado.erro}` : `Saída: ${resultado.saida || '(nada)'}`) : '' })} />
      <AjudaProfessor key={`desafio-${linguagem}`} rotulo="Desafio extra" acao="desafio-extra"
        dados={() => ({ linguagem: NOME_LINGUAGEM[linguagem], feitas: titulosFeitos(p) })} />
    </>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// DICAS
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

export function Dicas({ secao, setSecao, erroRealce }) {
  const [linguagem, setLinguagem] = useState(() => ERROS.find((e) => e.id === erroRealce)?.linguagem || 'python');
  const [busca, setBusca] = useState('');
  const filtrar = (e) => !busca || `${e.en} ${e.pt} ${e.significa}`.toLowerCase().includes(busca.toLowerCase());
  return (
    <>
      <div className="seg" role="tablist">
        {[['erros', 'Erros'], ['simbolos', 'Símbolos'], ['editor', 'Editor']].map(([id, nome]) => <button key={id} role="tab" aria-selected={id === secao} className={id === secao ? 'on' : ''} onClick={() => setSecao(id)}>{nome}</button>)}
      </div>
      {secao === 'simbolos' && (
        <div className="coluna">
          <p className="suave" style={{ fontSize: 14 }}>No teclado do PC (padrão brasileiro). No celular, use a barra de símbolos do editor e das lacunas.</p>
          <div className="tabela-dicas">{SIMBOLOS.map(([s, nome, como]) => <div key={s}><code>{s}</code><span>{nome}<Html como="small" html={como} /></span></div>)}</div>
        </div>
      )}
      {secao === 'editor' && (
        <div className="tabela-dicas">{ATALHOS.map(([s, nome, como]) => <div key={nome}><code>{s}</code><span>{nome}<Html como="small" html={como} /></span></div>)}</div>
      )}
      {secao === 'erros' && (
        <>
          <p className="suave" style={{ fontSize: 14 }}>A mensagem fica em inglês, do jeito que aparece no Python e no C#, com a tradução e o que significa. Assim o inglês dos erros fica familiar.</p>
          <div className="seg">{[['python', 'Python'], ['csharp', 'C#']].map(([id, nome]) => <button key={id} className={id === linguagem ? 'on' : ''} onClick={() => setLinguagem(id)}>{nome}</button>)}</div>
          <input className="busca" type="search" placeholder="Procurar (ex.: NameError, ;, índice)" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Procurar erro" />
          {[['comum', 'Comuns'], ['avancado', 'Mais complexos']].map(([nivel, nome]) => {
            const lista = ERROS.filter((e) => e.linguagem === linguagem && e.nivel === nivel && filtrar(e));
            return lista.length > 0 && (
              <div key={nivel} className="coluna grade-erros">
                <span className="rotulo">{nome} · {lista.length}</span>
                {lista.map((e) => <CartaoErro key={e.id} erro={e} realce={e.id === erroRealce} />)}
              </div>
            );
          })}
        </>
      )}
    </>
  );
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// PROGRESSO
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

const titulosFeitos = (p) => Object.keys(p.licoes).filter((id) => p.licoes[id].feita && LICOES[id]).map((id) => LICOES[id].titulo).join('; ');

const listaDeErros = (p) => Object.entries(p.revisao).slice(0, 30).map(([chave, info]) => {
  const [licaoId, i] = chave.split(':');
  const ex = LICOES[licaoId]?.exercicios[+i];
  return ex ? `- ${LICOES[licaoId].titulo} · ${ex.titulo} (${NOME_LINGUAGEM[ex.linguagem] || ex.linguagem}): ${ex.enunciado.replace(/<[^>]+>/g, '')} · errou ${info.erros || 1}x` : null;
}).filter(Boolean).join('\n');

export function Progresso({ p, hoje, aoExportar, aoImportar, usuario, nuvem, aoSincronizar }) {
  const arquivo = useRef(null);
  const ultimos = useMemo(() => [...Array(14).keys()].map((i) => somarDias(hoje, i - 13)), [hoje]);
  const nivel = (xp) => (!xp ? '' : xp < 40 ? 'n1' : xp < 100 ? 'n2' : 'n3');
  const feitas = Object.values(p.licoes).filter((l) => l.feita).length;
  return (
    <>
      <div className="numeros">
        <div className="num"><b>{p.xp}</b><span>XP no total</span></div>
        <div className="num"><b>{p.melhorSequencia || p.sequencia}</b><span>maior sequência</span></div>
        <div className="num"><b>{feitas}</b><span>lições feitas</span></div>
      </div>
      <div className="cartao">
        <span className="rotulo">Últimos 14 dias</span>
        <div className="semana">{ultimos.map((d) => <div key={d} className={`${nivel(p.dias[d])} ${d === hoje ? 'hoje' : ''}`} title={`${d}: ${p.dias[d] || 0} XP`}>{d.slice(8)}</div>)}</div>
      </div>
      <div className="cartao">
        <span className="rotulo">Por parte</span>
        {TRILHA.map((t) => {
          const ids = t.niveis.flatMap((nv) => nv.itens.map((i) => i[0])).filter(Boolean);
          const tot = t.niveis.reduce((m, nv) => m + nv.itens.length, 0);
          const f = ids.filter((i) => p.licoes[i]?.feita).length;
          return <div key={t.id} className="barra-prog"><div className="top"><span>{t.nome}</span><span className="suave">{f}/{tot}</span></div><div className="trilho"><i style={{ width: `${(f / tot) * 100}%` }} /></div></div>;
        })}
      </div>
      {Object.keys(p.revisao).length > 0 && (
        <AjudaProfessor rotulo="Analisar meus erros" acao="analisar-erros" dados={() => ({ lista: listaDeErros(p), feitas: titulosFeitos(p) })} />
      )}
      <Sincronizar usuario={usuario} nuvem={nuvem} aoSincronizar={aoSincronizar} />
      <div className="cartao">
        <span className="rotulo">Levar o progresso</span>
        <p className="suave">Um arquivo com tudo: XP, sequência, lições, revisões e o código do Treino. Abre em qualquer aparelho com o Arcano.</p>
        <div className="linha-flex">
          <button className="botao peq" onClick={aoExportar}>⤓ Exportar</button>
          <button className="botao fantasma peq" onClick={() => arquivo.current.click()}>⤒ Importar</button>
          <input ref={arquivo} type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) aoImportar(await f.text()); }} />
        </div>
      </div>
    </>
  );
}

function Sincronizar({ usuario, nuvem, aoSincronizar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState(null);
  const [entrando, setEntrando] = useState(false);
  if (nuvem.estado === 'indisponivel') return null;
  const situacao = {
    sincronizando: <span className="carregando">Sincronizando…</span>,
    ok: <span>✓ Sincronizado às {nuvem.quando?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>,
    falha: <span style={{ color: 'var(--erro)' }}>{nuvem.mensagem}</span>,
  }[nuvem.estado];
  async function aoEntrar(e) {
    e.preventDefault();
    setEntrando(true);
    setErro(null);
    const r = await N.entrar(email, senha);
    setEntrando(false);
    if (r.erro) setErro(r.erro); else setSenha('');
  }
  return (
    <div className="cartao">
      <span className="rotulo">Sincronizar entre aparelhos</span>
      {usuario ? (
        <>
          <p style={{ fontSize: 14.5 }}>Conectada como <strong>{usuario.email}</strong>. O progresso vai para a nuvem sozinho e aparece igual no PC e no celular.</p>
          <p className="suave" style={{ fontSize: 14 }}>{situacao}</p>
          <div className="linha-flex">
            <button className="botao fantasma peq" onClick={aoSincronizar} disabled={nuvem.estado === 'sincronizando'}>↻ Sincronizar agora</button>
            <button className="botao fantasma peq" onClick={() => N.sair()}>Sair</button>
          </div>
        </>
      ) : (
        <form className="coluna" onSubmit={aoEntrar}>
          <p className="suave" style={{ fontSize: 14 }}>Entre com a mesma conta do planejador financeiro. O progresso deste aparelho se junta ao da nuvem, sem perder nada.</p>
          <input className="busca" type="email" autoComplete="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required aria-label="E-mail" />
          <input className="busca" type="password" autoComplete="current-password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required aria-label="Senha" />
          {erro && <p style={{ color: 'var(--erro)', fontSize: 14 }}>{erro}</p>}
          <button className="botao peq" type="submit" disabled={entrando}>{entrando ? 'Entrando…' : 'Entrar'}</button>
        </form>
      )}
    </div>
  );
}
