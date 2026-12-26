// Página de estudo: o layout de lição do Career-OS (de CauaHm) com tudo o que a lição do Arcano tem.
// Lição: ideia, analogia, dia a dia, visual interativo, Python × C# rodando, diferenças, erros comuns,
// pontos-chave, teste rápido, ajuda do professor, links e prática com nota.
// Tópico de estudo: material da fase (Git do Career-OS; SQL, APIs, JavaScript, React e Consolidação do Arcano),
// com exemplos que rodam, revisão espaçada (1, 7 e 30 dias) e marcação com XP.
import { useEffect, useRef, useState } from 'react';
import { LICOES } from '../conteudo/trilha.js';
import { ESTUDO_LICOES, carregarMaterial } from '../conteudo/estudo/index.js';
import { AjudaProfessor, ErroExplicado, Html } from '../componentes.jsx';
import { rodar, prepararCsharp, prepararPython } from '../executar/executar.js';
import { arteFase } from '../cos/roteiro.js';
import { carregarScript } from '../cos/flashPonte.js';
import { inlineMd, md, nomeLinguagem, realcar } from '../cos/md.js';
import { Icone, fx } from '../cos/Casca.jsx';
import { usePonte } from '../professor.js';
import { INTERVALOS_TOPICO, NOTA_MINIMA, XP_TOPICO } from '../progresso.js';

const RODA = new Set(['python', 'csharp', 'sql', 'js', 'javascript']);
const LING_LICAO = { python: 'python', csharp: 'csharp', sql: 'sql', terminal: 'bash', json: 'json' };
const CHECK = <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

function Secao({ icone, titulo, classe = '', children }) {
  return <section className={'learn-sec reveal ' + classe}><h2><span className="ls-ic"><Icone nome={icone} /></span>{titulo}</h2>{children}</section>;
}

// O realce de sintaxe e os visuais vêm do widgets.js do Career-OS; redesenha quando ele termina de carregar.
function useWidgets() {
  const [pronto, setPronto] = useState(() => typeof window !== 'undefined' && !!window.CareerWidgets);
  useEffect(() => { if (!pronto) carregarScript('/cos/js/widgets.js').then(() => setPronto(true)).catch(() => {}); }, [pronto]);
  return pronto;
}

// Bloco de código do Career-OS que também roda (Python, C#, SQL e JavaScript), com o erro explicado do Arcano.
export function Exemplo({ codigo, lang, titulo, nota, fixo, aoVerErro }) {
  useWidgets();
  const [texto, setTexto] = useState(codigo);
  const [editando, setEditando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [rodando, setRodando] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const roda = !fixo && RODA.has(lang);
  const linguagem = lang === 'javascript' ? 'js' : lang;
  useEffect(() => { setTexto(codigo); setResultado(null); }, [codigo]);
  async function executar() {
    setRodando(true);
    try { setResultado(await rodar(linguagem, texto)); } catch (e) { setResultado({ saida: '', erro: String(e.message || e) }); }
    setRodando(false);
  }
  const copiar = () => { navigator.clipboard?.writeText(texto).then(() => { setCopiado(true); setTimeout(() => setCopiado(false), 1400); }).catch(() => {}); };
  return (
    <div className="ex">
      {titulo && <h3>{titulo}</h3>}
      <div className={'code-card' + (roda ? ' roda' : '')}>
        <div className="code-bar">
          <span>{nomeLinguagem(lang)}</span>
          <span className="code-acoes">
            {roda && <button type="button" className="code-copy" onClick={() => setEditando((v) => !v)}>{editando ? 'Ver realçado' : 'Editar'}</button>}
            <button type="button" className="code-copy" onClick={copiar}><Icone nome="book" />{copiado ? 'Copiado' : 'Copiar'}</button>
            {roda && <button type="button" className="code-run" onClick={executar} disabled={rodando}><Icone nome="play" />{rodando ? 'Rodando…' : 'Rodar'}</button>}
          </span>
        </div>
        {editando
          ? <textarea className="ex-editor" value={texto} onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); executar(); } }} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" rows={Math.max(4, texto.split('\n').length + 1)} aria-label={`Editar código ${nomeLinguagem(lang)}`} />
          : <pre className="wg-code"><code dangerouslySetInnerHTML={{ __html: realcar(texto, lang) }} /></pre>}
        {(rodando || resultado) && (
          <div className="console ex-saida" aria-live="polite">
            {rodando
              ? <span className="carregando">{linguagem === 'csharp' ? 'Preparando o C# (só na primeira vez)…' : linguagem === 'python' || linguagem === 'sql' ? 'Rodando (o Python carrega na primeira vez)…' : 'Rodando…'}</span>
              : resultado.saida || (resultado.erro ? '' : <span className="vazio">(o programa não mostrou nada)</span>)}
          </div>
        )}
        {!rodando && resultado?.erro && <ErroExplicado erro={resultado.erro} linguagem={linguagem === 'csharp' ? 'csharp' : 'python'} aoVerErro={aoVerErro} />}
      </div>
      {nota && <div className="ex-note" dangerouslySetInnerHTML={{ __html: md(nota) }} />}
    </div>
  );
}

// Visual interativo do Career-OS (widgets.js).
function Visual({ spec }) {
  const ref = useRef(null);
  const pronto = useWidgets();
  useEffect(() => {
    const el = ref.current;
    if (!pronto || !el) return;
    el.innerHTML = '';
    el.className = 'wg-host';
    window.CareerWidgets.mount(el, spec);
    return () => { el.innerHTML = ''; };
  }, [pronto, spec]);
  return <div className="wg-host" ref={ref} />;
}

function Quiz({ q }) {
  const [escolha, setEscolha] = useState(null);
  useEffect(() => setEscolha(null), [q]);
  const certo = escolha === q.a;
  return (
    <div className="lq">
      <p className="lq-q" dangerouslySetInnerHTML={{ __html: inlineMd(q.q) }} />
      <div className="quiz-options">
        {q.o.map((o, i) => (
          <button key={i} type="button" className={'quiz-opt' + (escolha == null ? '' : i === q.a ? ' correct' : i === escolha ? ' wrong' : ' dim')} disabled={escolha != null}
            onClick={(e) => { setEscolha(i); if (i === q.a) fx()?.burstFrom(e.currentTarget, { count: 14, power: 5 }); }}>
            <span className="quiz-key">{'ABCD'[i]}</span><span dangerouslySetInnerHTML={{ __html: inlineMd(o) }} />
          </button>
        ))}
      </div>
      {escolha != null && (
        <div className={'lq-fb quiz-feedback ' + (certo ? 'ok' : 'bad')} role="status">
          <b>{certo ? 'Correto!' : 'Não foi dessa vez.'}</b><p dangerouslySetInnerHTML={{ __html: inlineMd(q.e || '') }} />
        </div>
      )}
    </div>
  );
}

function Links({ links, aoIr }) {
  return (
    <div className="links">
      {links.map(([rotulo, url]) => {
        const interno = url.startsWith('#/');
        return interno
          ? <a key={rotulo} className="link-card in-app" href={'#' + url.slice(2)} onClick={(e) => { e.preventDefault(); aoIr(url.slice(2)); }}><span>{rotulo}</span><small>Arcano</small><Icone nome="book" /></a>
          : <a key={rotulo} className="link-card" href={url} target="_blank" rel="noopener noreferrer"><span>{rotulo}</span><small>{url.replace(/^https?:\/\//, '').split('/')[0]}</small><Icone nome="arrowUR" /></a>;
      })}
    </div>
  );
}

const minutosDe = (textos, exemplos, temVisual) => Math.max(3, Math.round(textos.join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length / 160) + exemplos * 2 + (temVisual ? 3 : 0));

export default function Estudo({ p, hoje, fase, k, aoAbrir, aoPraticar, aoMarcar, aoRevisar, aoIr, aoDesafio, aoVerErro }) {
  const item = fase.itens[k];
  const licao = item.id ? LICOES[item.id] : null;
  const extra = licao ? ESTUDO_LICOES[item.id] || {} : null;
  useWidgets();
  const [material, setMaterial] = useState(undefined);
  useEffect(() => {
    if (licao) return;
    let vivo = true;
    setMaterial(undefined);
    carregarMaterial(fase.id, carregarScript).then((m) => { if (vivo) setMaterial(m); }).catch(() => vivo && setMaterial(null));
    return () => { vivo = false; };
  }, [fase.id, licao]);
  useEffect(() => {
    prepararPython();
    if (licao?.cs) prepararCsharp();
  }, [licao]);

  const T = licao ? null : material?.[k];
  const feito = licao ? !!p.licoes[item.id]?.feita : !!p.estudos?.[item.topico];
  const info = licao ? p.licoes[item.id] : null;
  const rev = !licao && p.revEstudo?.[item.topico];
  const revisarHoje = rev && rev.data <= hoje && feito;
  const viz = licao ? extra.viz : T?.viz;
  const vizes = viz ? (Array.isArray(viz) ? viz : [viz]) : [];

  const duo = !!(licao?.py && licao?.cs);
  const exemploUnico = licao && !duo ? (licao.exemplo || (licao.py ? { linguagem: 'python', codigo: licao.py } : { linguagem: 'csharp', codigo: licao.cs })) : null;
  const ilustrativo = (l) => (l === 'python' && licao?.pyIlustrativo) || (l === 'csharp' && licao?.csIlustrativo);
  const dadosProfessor = licao
    ? { titulo: licao.titulo, parte: licao.nomeParte, nivel: licao.nivel, ideia: licao.ideia, analogia: licao.analogia, linguagens: duo ? 'Python e C#' : nomeLinguagem(LING_LICAO[exemploUnico.linguagem] || exemploUnico.linguagem) }
    : T && { titulo: item.nome, parte: fase.titulo, nivel: fase.skill, ideia: md(T.d), analogia: T.why || '', linguagens: fase.skill };

  const total = fase.itens.length;
  const anterior = k > 0 ? k - 1 : null;
  const proximo = k < total - 1 ? k + 1 : null;
  const mins = licao
    ? minutosDe([licao.ideia, licao.analogia, extra.why || '', ...(extra.key || [])], duo ? 2 : 1, vizes.length) + Math.ceil(licao.exercicios.length * 1.5)
    : T ? minutosDe([T.d, T.why || '', ...(T.ex || []).map((e) => e.n || ''), ...(T.key || [])], (T.ex || []).length, vizes.length) : 0;

  const navBtn = (i, dir) => i == null ? <span /> : (
    <button type="button" className={'learn-nav ' + dir} onClick={() => aoAbrir(i)}>
      <small>{dir === 'prev' ? '← Anterior' : 'Próximo →'}</small><b>{fase.itens[i].nome}</b>
    </button>
  );

  return (
    <div className="learn-grid in">
      <article className="learn-main">
        <nav className="crumbs reveal"><button type="button" onClick={() => aoIr('trilha')}>Trilha</button><span>/</span><button type="button" onClick={() => aoIr('trilha', fase)}>Fase {fase.num} · {fase.titulo}</button></nav>
        <header className="learn-head card glow-border reveal">
          <span className="lh-art"><img src={arteFase(fase, false)} alt="" width="140" height="140" decoding="async" /></span>
          <div className="lh-text">
            <div className="eyebrow"><span className="eyebrow-dot" />{licao ? 'Lição' : 'Tópico'} {k + 1} de {total} · {fase.skill}</div>
            <h1>{licao ? licao.titulo : item.nome}</h1>
            <div className="lh-meta">
              <span><Icone nome="timer" />~{mins} min</span>
              {vizes.length > 0 && <span><Icone nome="sparkle" />visual interativo</span>}
              {licao && <span><Icone nome="code" />{licao.exercicios.length} exercícios</span>}
              <span className={feito ? 'ok' : ''}><Icone nome={feito ? 'check' : 'target'} />{licao ? (feito ? `Concluída · ${info.melhor}%` : info ? `Melhor nota ${info.melhor}%` : 'A estudar') : feito ? 'Estudado' : 'A estudar'}</span>
              {p.foco?.[fase.id] ? <span><Icone nome="flame" />{p.foco[fase.id] < 60 ? p.foco[fase.id] + ' min' : Math.floor(p.foco[fase.id] / 60) + 'h' + (p.foco[fase.id] % 60 ? ' ' + String(p.foco[fase.id] % 60).padStart(2, '0') : '')} de foco na fase</span> : null}
              {revisarHoje && <span className="rev"><Icone nome="rotate" />revisão de hoje</span>}
            </div>
          </div>
        </header>

        {licao ? (
          <>
            <Secao icone="bookOpen" titulo="O que é">
              <Html html={licao.ideia} className="texto" />
              <div className="analogia">⋆˚✮ {licao.analogia}</div>
            </Secao>
            {extra.why && <Secao icone="wrench" titulo="No seu dia a dia" classe="why"><p>{extra.why}</p></Secao>}
            {vizes.length > 0 && <Secao icone="sparkle" titulo="Veja funcionando">{vizes.map((v, i) => <Visual key={i} spec={v} />)}</Secao>}
            <Secao icone="code" titulo={duo ? 'Python × C#, rodando de verdade' : 'No código'}>
              {duo ? (
                <div className="duo-ex">
                  <Exemplo codigo={licao.py} lang="python" fixo={ilustrativo('python')} aoVerErro={aoVerErro} />
                  <Exemplo codigo={licao.cs} lang="csharp" fixo={ilustrativo('csharp')} aoVerErro={aoVerErro} />
                </div>
              ) : (
                <Exemplo codigo={exemploUnico.codigo} lang={LING_LICAO[exemploUnico.linguagem] || exemploUnico.linguagem} fixo={exemploUnico.linguagem === 'sql' || ilustrativo(exemploUnico.linguagem)} aoVerErro={aoVerErro} />
              )}
              <p className="suave">{duo ? 'A mesma lógica nas duas. O que muda é a escrita:' : 'O que observar:'}</p>
              <ul className="diferencas">{licao.diferencas.map(([l, t]) => <li key={l}><strong>{l}:</strong> <Html como="span" html={t} /></li>)}</ul>
            </Secao>
            <Secao icone="flag" titulo="Erros comuns" classe="erros">
              <div className="erros-comuns">{licao.erros.map(([s, t]) => <div key={s + t}><b>{s}</b><Html como="span" html={t} /></div>)}</div>
            </Secao>
            {extra.key?.length > 0 && <Secao icone="check" titulo="Pontos-chave"><ul className="keys">{extra.key.map((x) => <li key={x} dangerouslySetInnerHTML={{ __html: inlineMd(x) }} />)}</ul></Secao>}
            {extra.q && <Secao icone="target" titulo="Teste rápido"><Quiz q={extra.q} /></Secao>}
          </>
        ) : material === undefined ? (
          <div className="learn-loading reveal"><Icone nome="bookOpen" />Carregando material…</div>
        ) : !T ? (
          <div className="card learn-empty reveal"><Icone nome="pen" /><b>Material deste tópico ainda não foi escrito.</b><span>Marque quando estudar.</span></div>
        ) : (
          <>
            <Secao icone="bookOpen" titulo="O que é"><div dangerouslySetInnerHTML={{ __html: md(T.d) }} /></Secao>
            {T.why && <Secao icone="wrench" titulo="No seu dia a dia" classe="why"><div dangerouslySetInnerHTML={{ __html: md(T.why) }} /></Secao>}
            {vizes.length > 0 && <Secao icone="sparkle" titulo="Veja funcionando">{vizes.map((v, i) => <Visual key={fase.id + k + i} spec={v} />)}</Secao>}
            {T.ex?.length > 0 && <Secao icone="code" titulo="Exemplos">{T.ex.map((e, i) => <Exemplo key={fase.id + k + i} codigo={e.code} lang={e.lang || 'text'} titulo={e.t} nota={e.n} fixo={e.fixo} aoVerErro={aoVerErro} />)}</Secao>}
            {T.key?.length > 0 && <Secao icone="check" titulo="Pontos-chave"><ul className="keys">{T.key.map((x) => <li key={x} dangerouslySetInnerHTML={{ __html: inlineMd(x) }} />)}</ul></Secao>}
            {T.q && <Secao icone="target" titulo="Teste rápido"><Quiz q={T.q} /></Secao>}
          </>
        )}

        {dadosProfessor && (
          <AjudaSecao>
            <AjudaProfessor rotulo="Explicar de outro jeito" acao="explicar" dados={dadosProfessor} />
            <AjudaProfessor rotulo="Perguntar ao professor" acao="perguntar" dados={dadosProfessor} comPergunta />
          </AjudaSecao>
        )}
        {(() => {
          const links = licao ? extra.links || [] : T?.links || [];
          return links.length > 0 && <Secao icone="globe" titulo="Para ir além"><Links links={links} aoIr={aoIr} /></Secao>;
        })()}

        <footer className="learn-foot card reveal">
          {licao ? (
            <div className="pratica-cta">
              <div>
                <b>{feito ? 'Lição concluída' : 'Hora de praticar'}</b>
                <span>{licao.exercicios.length} exercícios · com {NOTA_MINIMA}% ou mais a lição conta na trilha · os erros voltam na revisão</span>
              </div>
              <button type="button" className="btn btn-primary magnetic" onClick={() => aoPraticar(item.id)}><Icone nome="play" />{info ? 'Praticar de novo' : 'Praticar'}</button>
            </div>
          ) : (
            <>
              <label className={'check-row' + (feito ? ' done' : '')}>
                <input type="checkbox" className="sr-only" checked={feito} onChange={(e) => aoMarcar(item.topico, e.currentTarget)} />
                <span className="cb" aria-hidden="true">{CHECK}</span>
                <span className="check-text">Estudei e pratiquei este tópico</span>
                <span className="xp-chip">+{XP_TOPICO} XP</span>
              </label>
              {revisarHoje ? (
                <div className="review-row"><span className="rv-stage">{['1 dia', '7 dias', '30 dias'][rev.etapa]}</span><span className="rv-title">Revisão de hoje: releia os pontos-chave e refaça o teste rápido.</span><button type="button" className="btn btn-ghost btn-sm" onClick={(e) => aoRevisar(item.topico, e.currentTarget)}><Icone nome="check" />Revisei</button></div>
              ) : feito && rev ? (
                <small className="wg-muted">Próxima revisão em {rev.data.split('-').reverse().join('/')} (ciclo de {INTERVALOS_TOPICO.join(', ')} dias).</small>
              ) : null}
            </>
          )}
          <div className="learn-navs">{navBtn(anterior, 'prev')}{navBtn(proximo, 'next')}</div>
        </footer>
      </article>

      <aside className="learn-side card reveal">
        <div className="mini-title">Fase {fase.num} · {fase.titulo}</div>
        <ol className="topic-list">
          {fase.itens.map((it, i) => {
            const ok = it.id ? !!p.licoes[it.id]?.feita : !!p.estudos?.[it.topico];
            return (
              <li key={it.id || it.topico}>
                <button type="button" className={(i === k ? 'on' : '') + (ok ? ' done' : '')} onClick={() => aoAbrir(i)}>
                  <i>{ok ? <Icone nome="check" /> : i + 1}</i><span>{it.nome}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <button type="button" className="btn btn-ghost btn-sm" onClick={aoDesafio}><Icone nome="zap" />Desafio do dia</button>
      </aside>
    </div>
  );
}

function AjudaSecao({ children }) {
  if (!usePonte()) return null;
  return <section className="learn-sec reveal ajuda"><h2><span className="ls-ic"><Icone nome="sparkle" /></span>Tire dúvidas com o professor</h2>{children}</section>;
}
