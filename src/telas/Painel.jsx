// Visão geral no layout do Career-OS, com os dados do Arcano.
import { useMemo } from 'react';
import { LICOES, ORDEM, TOTAL_ITENS } from '../conteudo/trilha.js';
import { DESAFIOS } from '../conteudo/dicas.js';
import { desafioDoDia, paraRevisar, somarDias } from '../progresso.js';
import { AREAS, NIVEIS, missaoDoDia, nivelAtual } from '../carreira.js';
import { arteFase, dadosDaCena } from '../cos/roteiro.js';
import { Barra, Cabeca, Conta, Icone, usePalco } from '../cos/Casca.jsx';

const ESTAGIOS = [
  [0, 'Construindo fundamentos', 'Comece pelos fundamentos. Cada lição concluída rende XP e aproxima do próximo nível.'],
  [0.1, 'Ganhando tração', 'A base está tomando forma. Constância vale mais do que intensidade.'],
  [0.3, 'Autonomia em construção', 'Já dá para resolver problemas sozinha. Hora de aprofundar e ligar os conceitos.'],
  [0.6, 'Rumo à maestria', 'Mais da metade do caminho. Revisar, explicar e transformar em projeto.'],
  [0.9, 'Reta final', 'Consolidar o que foi aprendido e escolher o próximo grande foco.'],
  [1, 'Trilha concluída', 'Todas as fases concluídas. Hora de comemorar e definir a próxima meta.'],
];
export const ICONE_AREA = { python: 'code', git: 'gear', sql: 'database', apis: 'swap', js: 'layout', react: 'blocks', csharp: 'terminal', selenium: 'globe' };
const SEMANA = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
const SEMANAS = 26;

function Ritmo({ dias, hoje }) {
  const { semana, colunas, ativos, xpTotal } = useMemo(() => {
    const d = new Date(hoje + 'T12:00:00');
    const inicio = somarDias(hoje, -((d.getDay() + 6) % 7));
    const semana = SEMANA.map((n, i) => ({ n, dia: somarDias(inicio, i) }));
    const comeco = somarDias(inicio, -(SEMANAS - 1) * 7);
    const colunas = [];
    let ativos = 0, xpTotal = 0;
    for (let w = 0; w < SEMANAS; w++) for (let k = 0; k < 7; k++) {
      const dia = somarDias(comeco, w * 7 + k);
      const xp = dias[dia] || 0;
      if (dia <= hoje && xp) { ativos++; xpTotal += xp; }
      colunas.push({ dia, w, xp, futuro: dia > hoje, nivel: !xp ? 0 : xp < 30 ? 1 : xp < 60 ? 2 : xp < 100 ? 3 : 4 });
    }
    return { semana, colunas, ativos, xpTotal };
  }, [dias, hoje]);
  return (
    <article className="card spot rhythm-panel reveal">
      <div className="panel-head">
        <div><h3>Ritmo e constância</h3><p>{ativos} dia{ativos === 1 ? '' : 's'} de estudo · {xpTotal} XP nas últimas {SEMANAS} semanas</p></div>
        <span className="pill pill-green">Constância</span>
      </div>
      <div className="rhythm-grid">
        <div>
          <div className="mini-title">Esta semana</div>
          <div className="week">
            {semana.map(({ n, dia }) => (
              <div key={dia} className={'day' + (dia === hoje ? ' today' : '') + (dia > hoje ? ' future' : '') + (dias[dia] ? ' active' : '')}>
                <span className="day-name">{n}</span><b>{+dia.slice(8)}</b><span className="day-dot"><Icone nome="check" /></span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="mini-title">Últimas {SEMANAS} semanas</div>
          <div className="heatmap">
            {colunas.map((c) => <i key={c.dia} className={'hm' + (c.futuro ? ' lf' : ' l' + c.nivel) + (c.dia === hoje ? ' today' : '')} style={{ '--w': c.w }} title={c.futuro ? '' : `${c.xp} XP · ${c.dia.split('-').reverse().join('/')}`} />)}
          </div>
          <div className="heat-legend"><span>menos</span>{[0, 1, 2, 3, 4].map((n) => <i key={n} className={'hm l' + n} />)}<span>mais</span></div>
        </div>
      </div>
    </article>
  );
}

export default function Painel({ p, hoje, r, abrirLicao, abrirRevisao, abrirDesafio, irPara, abrirFase }) {
  usePalco('dashboard', dadosDaCena(r));
  const proxima = ORDEM.find((id) => !p.licoes[id]?.feita);
  const feitas = ORDEM.filter((id) => p.licoes[id]?.feita).length;
  const revisar = paraRevisar(p, hoje);
  const desafio = desafioDoDia(DESAFIOS, hoje);
  const missao = missaoDoDia({ p, hoje, proxima, revisar });
  const feitosHoje = missao.filter((m) => m.feito).length;
  const estagio = ESTAGIOS.slice().reverse().find((e) => r.progresso >= e[0]);
  const fase = r.fases[r.ativa];
  const proximaFase = r.fases.find((f) => !f.completa);
  const pct = Math.round(r.progresso * 100);

  const areaAgora = fase.area || { Python: 'python', 'C#': 'csharp' }[fase.skill];
  const areas = AREAS.map((a) => ({ ...a, ...nivelAtual(p.carreira, a.id) }));
  const foco = [...areas.filter((a) => a.id === areaAgora), ...areas.filter((a) => a.id !== areaAgora).sort((a, b) => a.nivel - b.nivel)].slice(0, 4);

  return (
    <>
      <Cabeca id="h-painel" olho="Jornada de estudo" antes="O próximo nível começa com o" enfase="próximo passo." lede="Pequenos avanços, constância e autonomia técnica, um dia de cada vez.">
        {proxima && <button className="btn btn-primary magnetic" onClick={() => abrirLicao(proxima)}><Icone nome="play" />{feitas ? 'Continuar' : 'Começar'} a jornada</button>}
      </Cabeca>

      <div className="bento">
        <article className="card hero-card glow-border reveal">
          <div className="hero-copy">
            <div className="eyebrow">Status atual</div>
            <h2>{estagio[1]}</h2>
            <p className="hero-desc">{estagio[2]}</p>
            <button className="hero-phase" onClick={() => abrirFase(r.ativa)}>
              <span className="hero-phase-art"><img src={arteFase(fase)} srcSet={`${arteFase(fase)} 160w, ${arteFase(fase, false)} 320w`} sizes="80px" alt="" width="160" height="160" decoding="async" /></span>
              <span className="hero-phase-text"><small>Fase {fase.num} · {fase.feitos}/{fase.total} {fase.parte ? 'lições' : 'tópicos'}</small><b>{fase.titulo}</b></span>
              <Icone nome="arrowUR" />
            </button>
            <div className="hero-meta">
              <div><span className="meta-label">Fase atual</span><strong>{fase.num} / {r.fases.length}</strong></div>
              <div><span className="meta-label">Nível</span><strong>Lv {r.nivel.nivel}</strong></div>
              <div><span className="meta-label">Para o próximo</span><strong>{r.nivel.precisa - r.nivel.dentro} XP</strong></div>
            </div>
            <Barra razao={r.nivel.razao} />
            <div className="hero-actions">
              {proxima
                ? <button className="btn btn-primary" onClick={() => abrirLicao(proxima)}>{p.licoes[proxima] ? 'Continuar' : 'Começar'}: {LICOES[proxima].titulo}<Icone nome="arrowUR" /></button>
                : <button className="btn btn-primary" onClick={() => irPara('trilha')}>Explorar a trilha<Icone nome="arrowUR" /></button>}
              <button className="btn btn-ghost" onClick={() => abrirDesafio(desafio)}><Icone nome="zap" />Desafio do dia</button>
            </div>
          </div>
          <div className="stage stage-core" data-stage="dashboard">
            <div className="stage-fallback"><div className="orb" style={{ '--progress': pct + '%' }}><div className="orb-content"><strong>{pct}%</strong><span>progresso</span></div></div></div>
            <div className="stage-hud">
              <div className="hud-pct"><Conta como="strong" valor={pct} sufixo="%" /><span>da trilha concluída</span></div>
              <div className="hud-legend"><span><i className="lg lg-done" />Concluída</span><span><i className="lg lg-cur" />Atual</span><span><i className="lg lg-part" />Em andamento</span><span><i className="lg lg-lock" />Próximas</span></div>
              <div className="hud-hint"><Icone nome="move" />Arraste para girar · toque numa fase</div>
            </div>
          </div>
        </article>

        <article className="card spot stat reveal" style={{ '--accent': '#deaaf9' }}>
          <span className="stat-glow" />
          <div className="stat-top"><span className="stat-label">Lições concluídas</span><span className="stat-ic"><Icone nome="check" /></span></div>
          <div className="stat-num"><Conta valor={feitas} /><small>/{TOTAL_ITENS}</small></div>
          <div className="stat-note">lições com nota 70 ou mais</div>
        </article>
        <article className="card spot stat reveal" style={{ '--accent': '#a35ce0' }}>
          <span className="stat-glow" />
          <div className="stat-top"><span className="stat-label">XP acumulado</span><span className="stat-ic"><Icone nome="sparkle" /></span></div>
          <div className="stat-num"><Conta valor={p.xp} /><small>XP</small></div>
          <div className="stat-note">{p.dias[hoje] || 0} XP hoje</div>
        </article>
        <article className="card spot stat reveal" style={{ '--accent': '#ffc46b' }}>
          <span className="stat-glow" />
          <div className="stat-top"><span className="stat-label">Sequência</span><span className="stat-ic stat-ic-flame"><Icone nome="flame" /></span></div>
          <div className="stat-num"><Conta valor={p.sequencia} /><small>dias</small></div>
          <div className="stat-note">recorde: {p.melhorSequencia || 0} seguidos</div>
        </article>
        <article className="card spot stat reveal" style={{ '--accent': '#ff6fb5' }}>
          <span className="stat-glow" />
          <div className="stat-top"><span className="stat-label">Próximo marco</span><span className="stat-ic"><Icone nome="flag" /></span></div>
          <div className="stat-num stat-num-text">{proximaFase ? proximaFase.titulo.split(' · ')[0] : 'Concluído'}</div>
          <div className="stat-note">{proximaFase ? `Fase ${proximaFase.num} · ${proximaFase.feitos}/${proximaFase.total}` : 'todas as fases concluídas'}</div>
        </article>

        <article className="card spot today-panel reveal">
          <div className="panel-head">
            <div><h3>Missão de hoje</h3><p>{new Date(hoje + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p></div>
            <button className="btn btn-ghost btn-sm" onClick={() => irPara('missao')}><Icone nome="timer" />Missão e Pomodoro</button>
          </div>
          <div className="today-card">
            <div className="today-top"><span className="tag">{fase.skill} · Fase {fase.num}</span><span className="xp-chip">+10 XP por acerto</span></div>
            <h3>{proxima ? LICOES[proxima].titulo : 'Revisar e treinar'}</h3>
            <p>{proxima ? `${LICOES[proxima].nomeParte} · ${LICOES[proxima].nivel} · ${LICOES[proxima].exercicios.length} exercícios` : 'Todas as lições feitas: agora é fixar.'}</p>
            <div className="task-list">
              {missao.map((m) => (
                <div key={m.id} className={'check-row' + (m.feito ? ' done' : '')}>
                  <input type="checkbox" className="sr-only" checked={!!m.feito} readOnly tabIndex={-1} aria-label={m.texto} />
                  <span className="cb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                  <span className="check-text">{m.texto}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="quest-grid">
            <div className="quest" style={{ '--q': '#ffc46b' }}>
              <div className="quest-head"><span className="quest-ic"><Icone nome="zap" /></span><h3>Desafio · {desafio.linguagem === 'python' ? 'Python' : 'C#'}</h3></div>
              <p>{desafio.texto}</p>
              <button className="btn btn-ghost btn-sm" onClick={() => abrirDesafio(desafio)}>Abrir no Treino<Icone nome="arrowR" /></button>
            </div>
            <div className="quest" style={{ '--q': '#a35ce0' }}>
              <div className="quest-head"><span className="quest-ic"><Icone nome="reset" /></span><h3>Revisão</h3>{revisar.length > 0 && <span className="xp-chip">{revisar.length}</span>}</div>
              <p>{revisar.length ? `${revisar.length} exercício${revisar.length > 1 ? 's' : ''} errado${revisar.length > 1 ? 's' : ''} volta${revisar.length > 1 ? 'm' : ''} hoje, para fixar.` : 'Nada para revisar hoje.'}</p>
              {revisar.length > 0 && <button className="btn btn-ghost btn-sm" onClick={abrirRevisao}>Revisar agora<Icone nome="arrowR" /></button>}
            </div>
          </div>
          <div className="today-foot">
            <Barra razao={feitosHoje / missao.length} />
            <span>{feitosHoje}/{missao.length} concluídos</span>
            {proxima && <button className="btn btn-ghost btn-sm" onClick={() => abrirLicao(proxima)}>Abrir lição<Icone nome="arrowR" /></button>}
          </div>
        </article>

        <article className="card spot focus-panel reveal">
          <div className="panel-head">
            <div><h3>Foco atual</h3><p>Áreas que mais pedem atenção agora</p></div>
            <button className="btn btn-ghost btn-sm" onClick={() => irPara('skills')}>Ver skills</button>
          </div>
          <div className="focus-list">
            {foco.map((a) => (
              <div key={a.id} className="focus-row" style={{ '--accent': a.cor }}>
                <span className="focus-ic"><Icone nome={ICONE_AREA[a.id]} /></span>
                <div><strong>{a.nome}{a.id === areaAgora && <span className="now">agora</span>}</strong><small>{NIVEIS[a.nivel]} · {a.onde}</small></div>
                <div><div className="focus-pct">{Math.round((a.nivel / 3) * 100)}%</div><Barra razao={a.nivel / 3} fina /></div>
              </div>
            ))}
          </div>
        </article>

        <Ritmo dias={p.dias} hoje={hoje} />
      </div>
    </>
  );
}
