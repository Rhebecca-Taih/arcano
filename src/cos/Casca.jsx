// Casca visual no estilo do Career-OS (de CauaHm): topbar, dock, palco 3D e peças comuns.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ICONES } from './icones.js';

export function Icone({ nome, className = '' }) {
  return <svg className={`ic ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONES[nome] || '' }} />;
}

// Os scripts do Career-OS (scene.js, fx.js) carregam com defer e expõem window.*; espera ficarem prontos.
function quandoPronto(nome, fn) {
  if (window[nome]) { fn(window[nome]); return () => {}; }
  let vivo = true;
  const t = setInterval(() => { if (window[nome] && vivo) { clearInterval(t); fn(window[nome]); } }, 60);
  return () => { vivo = false; clearInterval(t); };
}
export const fx = () => window.FX || null;

export function usePalco(vista, dados) {
  useEffect(() => quandoPronto('CareerScene', (c) => c.mount(vista)), [vista]);
  const chave = JSON.stringify(dados);
  useEffect(() => quandoPronto('CareerScene', (c) => c.update(dados)), [chave]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => window.CareerScene?.mount(null), []);
}

// Título grande com palavras que sobem (o .split do Career-OS, feito em JSX).
export function Titulo({ id, antes, enfase }) {
  let wi = 0;
  const palavras = (texto, em) => texto.split(/\s+/).filter(Boolean).map((p, k) => (
    <span key={(em ? 'e' : 'n') + k}><span className={'w' + (em ? ' w-em' : '')}><span style={{ '--wi': wi++ }}>{p}</span></span>{' '}</span>
  ));
  return <h1 id={id} className="display split">{palavras(antes)}<em>{palavras(enfase, true)}</em></h1>;
}

export function Cabeca({ id, olho, antes, enfase, lede, children }) {
  return (
    <div className="page-head reveal">
      <div>
        <div className="eyebrow"><span className="eyebrow-dot" />{olho}</div>
        <Titulo id={id} antes={antes} enfase={enfase} />
        {lede && <p className="lede">{lede}</p>}
      </div>
      {children && <div className="head-actions">{children}</div>}
    </div>
  );
}

export function Anel({ razao, r = 20, className = 'ring-fill', ...resto }) {
  const c = 2 * Math.PI * r;
  return <circle className={className} r={r} {...resto} style={{ strokeDasharray: c.toFixed(2), strokeDashoffset: (c * (1 - Math.max(0, Math.min(1, razao)))).toFixed(2) }} />;
}

export const Barra = ({ razao, fina }) => <div className={'bar' + (fina ? ' bar-thin' : '')}><span style={{ width: (Math.max(0, Math.min(1, razao)) * 100).toFixed(1) + '%' }} /></div>;

// Número que conta até o valor (FX.countUp do Career-OS).
export function Conta({ valor, sufixo = '', como: Tag = 'span' }) {
  const ref = useRef(null);
  const antes = useRef(0);
  useEffect(() => {
    const f = fx();
    if (f && ref.current && !f.reduced) f.countUp(ref.current, valor, { from: antes.current, suffix: sufixo });
    else if (ref.current) ref.current.textContent = valor + sufixo;
    antes.current = valor;
  }, [valor, sufixo]);
  return <Tag ref={ref}>{valor + sufixo}</Tag>;
}

// Seção de tela: liga as animações de entrada (.reveal/.split) a cada troca de tela.
export function Vista({ nome, rotulo, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll('.reveal').forEach((r, i) => r.style.setProperty('--i', Math.min(i, 10)));
    el.classList.remove('in');
    void el.offsetWidth;
    el.classList.add('in');
  }, [nome]);
  return <section ref={ref} className="view active" data-view={nome} aria-label={rotulo}>{children}</section>;
}

const DATA = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' });

export function Topbar({ r, sequencia, aoIr, aoBuscar, sessao, aoVoltar, tituloSessao }) {
  const fase = r.fases[r.ativa];
  return (
    <header className="topbar">
      {sessao ? (
        <div className="brand">
          <button className="voltar icon-btn" onClick={aoVoltar} aria-label="Voltar"><Icone nome="arrowR" className="vira" /></button>
          <span className="brand-text"><b>{tituloSessao[0]}</b><small>{tituloSessao[1]}</small></span>
        </div>
      ) : (
        <a className="brand" href="#painel" onClick={(e) => { e.preventDefault(); aoIr('painel'); }} aria-label="Arcano: visão geral">
          <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
            <defs><linearGradient id="marcaGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#deaaf9" /><stop offset=".55" stopColor="#a35ce0" /><stop offset="1" stopColor="#ff6fb5" /></linearGradient></defs>
            <rect x="1" y="1" width="38" height="38" rx="12" fill="url(#marcaGrad)" fillOpacity=".12" stroke="url(#marcaGrad)" strokeOpacity=".5" />
            <g transform="rotate(-25 20 20)">
              <ellipse cx="20" cy="20" rx="13" ry="5.2" fill="none" stroke="url(#marcaGrad)" strokeWidth="1.6" />
              <circle r="1.9" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite" path="M7,20 a13,5.2 0 1,0 26,0 a13,5.2 0 1,0 -26,0" /></circle>
            </g>
            <path d="M20 14.5l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="url(#marcaGrad)" />
          </svg>
          <span className="brand-text"><b>Arcano</b><small>lógica · python · c#</small></span>
        </a>
      )}
      {!sessao && (
        <button className="phase-chip" onClick={() => aoIr('trilha')} title="Fase atual da trilha">
          <span className="pulse-dot" aria-hidden="true" />
          <span>Fase {fase.num} · {fase.titulo}</span>
        </button>
      )}
      <div className="top-actions">
        <button className="search-btn" onClick={aoBuscar} aria-label="Abrir paleta de comandos"><Icone nome="search" /><span>Buscar</span><kbd>Ctrl K</kbd></button>
        <div className="date-chip">{DATA.format(new Date()).replace(/\./g, '')}</div>
        <span className="chama-cos" title="Dias seguidos estudando"><Icone nome="flame" />{sequencia}</span>
        <button className="level-avatar avatar-btn" onClick={() => aoIr('progresso')} title={`Nível ${r.nivel.nivel} · ${r.nivel.titulo}`} aria-label="Progresso e sincronização">
          <svg viewBox="0 0 44 44" aria-hidden="true"><circle className="ring-track" cx="22" cy="22" r="20" /><Anel razao={r.nivel.razao} cx="22" cy="22" r={20} /></svg>
          <span className="avatar-letter">✦</span>
          <em className="level-badge">{r.nivel.nivel}</em>
        </button>
      </div>
    </header>
  );
}

export function Dock({ itens, atual, aoIr, r }) {
  const nav = useRef(null);
  const [ind, setInd] = useState(null);
  useLayoutEffect(() => {
    const medir = () => {
      const b = nav.current?.querySelector('.nav-item.active');
      if (!b) { setInd(null); return; }
      setInd({ transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)`, width: b.offsetWidth + 'px', height: b.offsetHeight + 'px' });
    };
    medir();
    addEventListener('resize', medir);
    return () => removeEventListener('resize', medir);
  }, [atual]);
  return (
    <aside className="dock" aria-label="Navegação principal">
      <div className="dock-label">Grimório</div>
      <nav className="dock-nav" ref={nav}>
        <span className={'dock-indicator' + (ind ? ' ready' : '')} style={ind || {}} aria-hidden="true" />
        {itens.map(([id, icone, nome, curto]) => (
          <button key={id} className={'nav-item' + (id === atual ? ' active' : '')} aria-current={id === atual ? 'page' : undefined} onClick={() => aoIr(id)}>
            <Icone nome={icone} /><span className="lbl">{nome}</span><span className="lbl-short">{curto}</span>
          </button>
        ))}
      </nav>
      <div className="dock-card">
        <div className="dock-card-top">
          <div className="mini-ring">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <defs><linearGradient id="dockGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#deaaf9" /><stop offset="1" stopColor="#a35ce0" /></linearGradient></defs>
              <circle className="ring-track" cx="32" cy="32" r="27" />
              <Anel razao={r.progresso} cx="32" cy="32" r={27} stroke="url(#dockGrad)" />
            </svg>
            <b><Conta valor={Math.round(r.progresso * 100)} sufixo="%" /></b>
          </div>
          <div>
            <div className="dock-card-title">Progresso geral</div>
            <div className="dock-card-sub">Lv {r.nivel.nivel} · {r.nivel.titulo}</div>
          </div>
        </div>
        <Barra razao={r.nivel.razao} fina />
        <div className="dock-card-foot">{r.nivel.dentro} / {r.nivel.precisa} XP</div>
      </div>
    </aside>
  );
}

// Paleta de comandos (Ctrl K), como a do Career-OS.
export function Paleta({ aberta, fechar, comandos }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  useEffect(() => { if (aberta) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 30); } }, [aberta]);
  if (!aberta) return null;
  const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const lista = comandos.filter((c) => norm(c.nome + ' ' + (c.dica || '')).includes(norm(q))).slice(0, 12);
  const rodar = (c) => { fechar(); c.acao(); };
  const tecla = (e) => {
    if (e.key === 'Escape') fechar();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, lista.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter' && lista[sel]) rodar(lista[sel]);
  };
  return (
    <div className="palette show">
      <div className="palette-backdrop" onClick={fechar} />
      <div className="palette-panel" role="dialog" aria-modal="true" aria-label="Paleta de comandos">
        <div className="palette-input">
          <Icone nome="search" />
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={tecla} placeholder="Ir para uma tela, fase ou lição…" autoComplete="off" spellCheck="false" role="combobox" aria-expanded="true" aria-controls="lista-paleta" />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" id="lista-paleta" role="listbox">
          {lista.map((c, i) => (
            <li key={c.nome} role="option" aria-selected={i === sel} className={'palette-item' + (i === sel ? ' active' : '')} onMouseEnter={() => setSel(i)} onClick={() => rodar(c)}>
              {c.img ? <img className="pal-img" src={c.img} alt="" width="26" height="26" /> : <Icone nome={c.icone || 'arrowR'} />}
              <span>{c.nome}</span>{c.dica && <small>{c.dica}</small>}
            </li>
          ))}
          {!lista.length && <li className="palette-empty">Nada encontrado.</li>}
        </ul>
        <div className="palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navegar</span><span><kbd>↵</kbd> abrir</span><span><kbd>esc</kbd> fechar</span></div>
      </div>
    </div>
  );
}
