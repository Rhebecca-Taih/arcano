import { useMemo, useState } from 'react';
import { AREAS, CONQUISTAS, NIVEIS, heatmap, missaoDoDia, nivelAtual, sortearCheckup, diasEstudados } from '../carreira.js';
import { CHECKUP } from '../conteudo/checkup.js';

const fmtDia = (d) => d.slice(8, 10) + '/' + d.slice(5, 7);

export function MapaNiveis({ p, aoCheckup }) {
  const tam = 300;
  const c = tam / 2;
  const raio = 112;
  const niveis = AREAS.map((a) => ({ ...a, ...nivelAtual(p.carreira, a.id) }));
  const ponto = (i, r) => {
    const ang = (Math.PI * 2 * i) / AREAS.length - Math.PI / 2;
    return [c + Math.cos(ang) * r, c + Math.sin(ang) * r];
  };
  const forma = niveis.map((a, i) => ponto(i, 26 + (raio - 26) * ((a.nivel + 0.35) / 3.35)).join(',')).join(' ');
  const ultimo = (p.carreira?.checkups || []).slice(-1)[0];
  return (
    <div className="cartao mapa">
      <div className="mapa-topo">
        <span className="rotulo">◈ Mapa de níveis</span>
        <small className="suave">{ultimo ? 'check-up de ' + fmtDia(ultimo.dia) : 'autoavaliação · faça o check-up'}</small>
      </div>
      <svg viewBox={`0 0 ${tam} ${tam}`} className="mapa-svg" role="img" aria-label={niveis.map((a) => `${a.nome}: ${NIVEIS[a.nivel]}`).join('; ')}>
        <defs>
          <radialGradient id="nucleo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f3eafa" />
            <stop offset="35%" stopColor="#deaaf9" />
            <stop offset="100%" stopColor="#8323b5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="forma" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#deaaf9" stopOpacity=".55" />
            <stop offset="100%" stopColor="#8323b5" stopOpacity=".25" />
          </linearGradient>
        </defs>
        {[1, 2, 3].map((n) => <circle key={n} cx={c} cy={c} r={26 + ((raio - 26) * (n + 0.35)) / 3.35} className="anel" />)}
        {niveis.map((a, i) => { const [x, y] = ponto(i, raio); return <line key={a.id} x1={c} y1={c} x2={x} y2={y} className="raio" />; })}
        <polygon points={forma} className="forma" fill="url(#forma)" />
        <circle cx={c} cy={c} r="30" fill="url(#nucleo)" className="nucleo" />
        {niveis.map((a, i) => {
          const [x, y] = ponto(i, 26 + (raio - 26) * ((a.nivel + 0.35) / 3.35));
          const [lx, ly] = ponto(i, raio + 20);
          return (
            <g key={a.id} className="estrela" style={{ '--atraso': `${i * 90}ms` }}>
              <circle cx={x} cy={y} r="6" fill={a.cor} className="brilho" />
              <circle cx={x} cy={y} r="3" fill="#fff" />
              <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="mapa-nome">{a.nome}</text>
            </g>
          );
        })}
      </svg>
      <div className="mapa-legenda">
        {niveis.map((a) => (
          <div key={a.id} className="mapa-item">
            <i style={{ background: a.cor }} />
            <span>{a.nome}</span>
            <span className="barrinhas" aria-hidden>{[0, 1, 2].map((k) => <b key={k} className={a.nivel > k ? 'on' : ''} style={{ '--c': a.cor }} />)}</span>
            <small>{NIVEIS[a.nivel]}</small>
          </div>
        ))}
      </div>
      <button className="botao cheio" onClick={aoCheckup}>{ultimo ? 'Refazer o check-up' : 'Fazer o check-up técnico'} ◈</button>
    </div>
  );
}

export function Missao({ p, hoje, proxima, revisar }) {
  const itens = missaoDoDia({ p, hoje, proxima, revisar });
  const feitos = itens.filter((i) => i.feito).length;
  return (
    <div className={`cartao missao ${feitos === itens.length ? 'completa' : ''}`}>
      <div className="mapa-topo">
        <span className="rotulo">☄ Missão do dia</span>
        <small className="suave">{feitos}/{itens.length}</small>
      </div>
      <ul className="missao-lista">
        {itens.map((i) => <li key={i.id} className={i.feito ? 'feito' : ''}><span className="check" aria-hidden>{i.feito ? '✓' : ''}</span>{i.texto}</li>)}
      </ul>
      {feitos === itens.length && <p className="missao-ok">Missão cumprida ⋆˚✮</p>}
    </div>
  );
}

export function Constancia({ p, hoje }) {
  const colunas = useMemo(() => heatmap(p.dias || {}, hoje), [p.dias, hoje]);
  const total = diasEstudados(p.dias);
  return (
    <div className="cartao">
      <div className="mapa-topo">
        <span className="rotulo">✧ Constância</span>
        <small className="suave">{total === 1 ? '1 dia estudado' : `${total} dias estudados`} · recorde {p.melhorSequencia || 0} seguidos</small>
      </div>
      <div className="heat" role="img" aria-label={`Dias estudados nas últimas 26 semanas: ${total}`}>
        {colunas.map((col, k) => (
          <div key={k} className="heat-col">
            {col.map((d) => <i key={d.dia} className={`h${d.nivel}`} title={d.xp == null ? '' : `${fmtDia(d.dia)}: ${d.xp} XP`} />)}
          </div>
        ))}
      </div>
      <div className="heat-leg suave"><span>menos</span>{[0, 1, 2, 3, 4].map((n) => <i key={n} className={`h${n}`} />)}<span>mais</span></div>
    </div>
  );
}

export function Conquistas({ p }) {
  const ganhas = p.carreira?.conquistas || {};
  return (
    <div className="cartao">
      <div className="mapa-topo">
        <span className="rotulo">♛ Conquistas</span>
        <small className="suave">{Object.keys(ganhas).length}/{CONQUISTAS.length}</small>
      </div>
      <div className="conq-grade">
        {CONQUISTAS.map((c) => {
          const dia = ganhas[c.id];
          return (
            <div key={c.id} className={`conq ${dia ? 'ganha' : 'trancada'}`} title={c.desc}>
              <span className="conq-ico" aria-hidden>{dia ? c.icone : '🔒'}</span>
              <b>{c.nome}</b>
              <small>{dia ? fmtDia(dia) : c.desc}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Checkup({ aoTerminar, aoSair }) {
  const lista = useMemo(() => sortearCheckup(CHECKUP, Date.now()), []);
  const [i, setI] = useState(0);
  const [escolha, setEscolha] = useState(null);
  const [respostas, setRespostas] = useState([]);
  const q = lista[i];
  const area = q && AREAS.find((a) => a.id === q.area);

  if (!q) {
    const porArea = AREAS.map((a) => {
      const rs = respostas.filter((r) => r.area === a.id);
      return { ...a, acertos: rs.filter((r) => r.acertou).length, total: rs.length };
    });
    const acertos = respostas.filter((r) => r.acertou).length;
    return (
      <div className="checkup">
        <div className="hero">
          <span className="rotulo">Resultado</span>
          <h2>{acertos} de {respostas.length} certas</h2>
          <p className="suave">O mapa de níveis vai ser atualizado com este resultado.</p>
        </div>
        <div className="cartao">
          {porArea.map((a) => (
            <div key={a.id} className="mapa-item">
              <i style={{ background: a.cor }} /><span>{a.nome}</span>
              <span className="barrinhas" aria-hidden>{Array.from({ length: a.total }, (_, k) => <b key={k} className={k < a.acertos ? 'on' : ''} style={{ '--c': a.cor }} />)}</span>
              <small>{a.acertos}/{a.total}</small>
            </div>
          ))}
        </div>
        <button className="botao cheio" onClick={() => aoTerminar(respostas)}>Salvar e ver o mapa ◈</button>
        <button className="botao fantasma" onClick={aoSair}>Sair sem salvar</button>
      </div>
    );
  }

  const responder = (k) => {
    if (escolha != null) return;
    setEscolha(k);
    setRespostas((r) => [...r, { area: q.area, acertou: k === q.certa }]);
  };
  const proxima = () => { setEscolha(null); setI((x) => x + 1); };
  return (
    <div className="checkup">
      <div className="trilho" aria-label={`Questão ${i + 1} de ${lista.length}`}><i style={{ width: `${(i / lista.length) * 100}%` }} /></div>
      <div className="cartao">
        <span className="rotulo" style={{ color: area.cor }}>{area.icone} {area.nome} · {i + 1}/{lista.length}</span>
        <p className="pergunta">{q.pergunta}</p>
        <div className="opcoes">
          {q.opcoes.map((o, k) => {
            const estado = escolha == null ? '' : k === q.certa ? 'certa' : k === escolha ? 'errada' : 'apagada';
            return <button key={k} className={`opcao ${estado}`} disabled={escolha != null} onClick={() => responder(k)}>{o}</button>;
          })}
        </div>
        {escolha != null && (
          <div className={`explica ${escolha === q.certa ? 'ok' : 'nao'}`}>
            <b>{escolha === q.certa ? 'Isso! ⋆' : 'Quase.'}</b> {q.explicacao}
          </div>
        )}
      </div>
      {escolha != null && <button className="botao cheio" onClick={proxima}>{i + 1 < lista.length ? 'Próxima' : 'Ver resultado'}</button>}
    </div>
  );
}
