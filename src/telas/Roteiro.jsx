// Trilha em fases, no formato do roadmap do Career-OS.
import { useEffect, useState } from 'react';
import { LICOES } from '../conteudo/trilha.js';
import { arteFase } from '../cos/roteiro.js';
import { Anel, Barra, Cabeca, Conta, Icone } from '../cos/Casca.jsx';

const CHECK = <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

export default function Roteiro({ p, r, foco, abrirLicao, abrirEstudo, alternarEstudo }) {
  const [abertas, setAbertas] = useState(() => new Set([foco ?? r.ativa]));
  useEffect(() => {
    if (foco == null) return;
    setAbertas((a) => new Set([...a, foco]));
    const t = setTimeout(() => document.getElementById('fase-' + foco)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    return () => clearTimeout(t);
  }, [foco]);
  const alternar = (i) => setAbertas((a) => { const n = new Set(a); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const irPara = (i) => { setAbertas((a) => new Set([...a, i])); setTimeout(() => document.getElementById('fase-' + i)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };

  let espinha = 0;
  for (const f of r.fases) { if (f.completa) espinha++; else { espinha += f.razao; break; } }
  const proxima = r.fases.find((f) => !f.completa);

  return (
    <>
      <Cabeca id="h-trilha" olho={`Trilha em ${r.fases.length} fases`} antes="Mapa de" enfase="evolução." lede="Lógica, Python e C# do básico ao avançado, com Git, SQL, APIs, JavaScript e React no caminho. Cada item abre a página de estudo; lição conta com 70 ou mais na prática, tópico se marca quando estiver dominado." />

      <div className="stats-row reveal">
        <div className="card mini-stat"><span className="stat-label">Trilha</span><b><Conta valor={Math.round(r.progresso * 100)} sufixo="%" /></b><small>progresso total</small></div>
        <div className="card mini-stat"><span className="stat-label">Fases concluídas</span><b>{r.completas}/{r.fases.length}</b><small>de {r.fases.length} fases</small></div>
        <div className="card mini-stat"><span className="stat-label">Itens</span><b><Conta valor={r.feitos} /></b><small>de {r.total} concluídos</small></div>
        <div className="card mini-stat"><span className="stat-label">Próximo</span><b>{proxima ? proxima.titulo.split(' · ')[0] : 'Completo'}</b><small>foco recomendado</small></div>
      </div>

      <div className="phase-rail reveal" aria-label="Fases da trilha">
        {r.fases.map((f, i) => (
          <button key={f.id} className={'rail-chip' + (f.completa ? ' is-complete' : '') + (i === r.ativa ? ' is-current' : '')} onClick={() => irPara(i)} title={`Fase ${f.num} · ${f.titulo}`}>
            <span className="rail-ring"><svg viewBox="0 0 42 42" aria-hidden="true"><circle className="track" cx="21" cy="21" r="17" /><Anel className="fill" razao={f.razao} cx="21" cy="21" r={17} /></svg><span className="rail-num">{f.num}</span></span>
            <span className="rail-month">{f.skill}</span>
          </button>
        ))}
      </div>

      <div className="timeline reveal">
        <div className="spine" aria-hidden="true"><span style={{ height: ((espinha / r.fases.length) * 100).toFixed(1) + '%' }} /></div>
        {r.fases.map((f, i) => {
          const aberta = abertas.has(i);
          return (
            <article key={f.id} id={'fase-' + i} className={'phase card spot' + (aberta ? ' open' : '') + (f.completa ? ' is-complete' : '') + (i === r.ativa && !f.completa ? ' is-current' : '') + (f.feitos > 0 ? ' has-progress' : '')}>
              <div className="phase-node" aria-hidden="true">{f.num}</div>
              <div className="phase-head" onClick={() => alternar(i)}>
                <div className="phase-title">
                  <span className="phase-kicker">Fase {f.num} · {f.skill}</span>
                  <h3>{f.titulo}</h3>
                  <p>{f.foco}</p>
                </div>
                <div className="phase-art" aria-hidden="true" style={{ '--d': i }}>
                  <img src={arteFase(f)} srcSet={`${arteFase(f)} 160w, ${arteFase(f, false)} 320w`} sizes="(max-width: 680px) 64px, 92px" alt="" loading="lazy" decoding="async" width="160" height="160" />
                </div>
                <div className="phase-status">
                  <span className="tag">{f.completa ? '✓ Concluída' : `${f.feitos}/${f.total}`}</span>
                  <button className="icon-btn phase-toggle" onClick={(e) => { e.stopPropagation(); alternar(i); }} aria-expanded={aberta} aria-controls={'corpo-fase-' + i} aria-label={`${aberta ? 'Recolher' : 'Expandir'} fase ${f.num}`}><Icone nome="chevron" /></button>
                </div>
              </div>
              <Barra razao={f.razao} />
              <div className="phase-body" id={'corpo-fase-' + i}><div><div className="phase-inner">
                <div className="phase-meta"><span><b>Foco</b>{f.foco}</span><span><b>Área</b>{f.skill}</span><span><b>Tipo</b>{f.parte ? 'lições com exercícios' : 'tópicos de estudo'}</span></div>
                <div className="task-grid">
                  {f.itens.map((it, k) => {
                    if (it.id) {
                      const info = p.licoes[it.id];
                      const pronta = !!LICOES[it.id];
                      return (
                        <div key={it.id} className="task-item">
                          <button className={'check-row licao-row' + (info?.feita ? ' done' : '')} disabled={!pronta} onClick={() => abrirLicao(it.id)}>
                            <input type="checkbox" className="sr-only" checked={!!info?.feita} readOnly tabIndex={-1} aria-hidden="true" />
                            <span className="cb" aria-hidden="true">{CHECK}</span>
                            <span className="check-text">{it.nome}</span>
                            {info ? <span className="xp-chip">{info.melhor}%</span> : <span className="xp-chip">+30 XP</span>}
                          </button>
                          <button className="lesson-btn" disabled={!pronta} onClick={() => abrirLicao(it.id)} title="Abrir lição" aria-label={`Abrir lição: ${it.nome}`}><Icone nome="bookOpen" /></button>
                        </div>
                      );
                    }
                    const feito = !!p.estudos?.[it.topico];
                    return (
                      <div key={it.topico} className="task-item">
                        <label className={'check-row' + (feito ? ' done' : '')}>
                          <input type="checkbox" className="sr-only" checked={feito} onChange={(e) => alternarEstudo(it.topico, e.currentTarget)} />
                          <span className="cb" aria-hidden="true">{CHECK}</span>
                          <span className="check-text">{it.nome}</span>
                          <span className="xp-chip">+20 XP</span>
                        </label>
                        <button className="lesson-btn" onClick={() => abrirEstudo(i, k)} title="Abrir material" aria-label={`Abrir material: ${it.nome}`}><Icone nome="bookOpen" /></button>
                      </div>
                    );
                  })}
                </div>
              </div></div></div>
            </article>
          );
        })}
      </div>
    </>
  );
}
