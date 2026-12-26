// Missão do dia: a tela "Daily" do Career-OS (de CauaHm) com os dados do Arcano.
// Card da missão (plano do dia da semana, próximo item da trilha, revisões, flashcards, tarefas, desafio e extra)
// e Pomodoro com notas da sessão.
import { useEffect, useRef, useState } from 'react';
import { PLANOS_DIA } from '../conteudo/missao.js';
import { DESAFIOS } from '../conteudo/dicas.js';
import { LICOES } from '../conteudo/trilha.js';
import { MINUTOS_FOCO, XP_DESAFIO_DIA, XP_EXTRA_DIA, XP_TAREFA_DIA, desafioDoDia, paraRevisar, topicosParaRevisar } from '../progresso.js';
import { FASES, arteFase } from '../cos/roteiro.js';
import { carregarScript } from '../cos/flashPonte.js';
import { Anel, Barra, Cabeca, Icone } from '../cos/Casca.jsx';
import { MODOS, alternar, definirModo, formatar, lerPomodoro, ouvirPomodoro, reiniciar } from '../cos/pomodoro.js';

const CHECK = <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const minutos = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`);

function Marca({ feito, texto, xp, aoMudar }) {
  return (
    <label className={'check-row' + (feito ? ' done' : '')}>
      <input type="checkbox" className="sr-only" checked={!!feito} onChange={(e) => aoMudar(e.currentTarget)} />
      <span className="cb" aria-hidden="true">{CHECK}</span>
      <span className="check-text">{texto}</span>
      {xp ? <span className="xp-chip">+{xp} XP</span> : null}
    </label>
  );
}

// Próximo item não concluído, começando pela fase atual.
export function proximoItem(p, r) {
  const ordem = [r.ativa, ...r.fases.map((_, i) => i).filter((i) => i !== r.ativa)];
  for (const i of ordem) {
    const k = FASES[i].itens.findIndex((it) => (it.id ? !p.licoes[it.id]?.feita : !p.estudos?.[it.topico]));
    if (k >= 0) return { fase: i, k };
  }
  return null;
}

function ResumoFlash({ p, aoIr }) {
  const [s, setS] = useState(null);
  useEffect(() => {
    let vivo = true;
    carregarScript('/cos/js/flash.js').then(() => window.CareerFlash?.summary()).then((x) => vivo && x && setS(x)).catch(() => {});
    return () => { vivo = false; };
  }, [p.flash]);
  return (
    <button type="button" className="flash-slot" onClick={() => aoIr('flash')}>
      <span className="flash-slot-ic"><Icone nome="layers" /></span>
      <span className="flash-slot-text">
        <small>Flashcards de hoje</small>
        <b>{!s ? 'Inglês e mensagens de erro' : !s.any ? 'Comece seu baralho de inglês' : s.due + s.neu ? `${s.due} para revisar · ${s.neu} novas` : 'Tudo em dia'}</b>
        {s?.today ? <em>{s.today} feitas hoje</em> : null}
      </span>
      <span className="btn btn-ghost btn-sm"><Icone nome="play" />Estudar</span>
    </button>
  );
}

function Pomodoro({ p, hoje, nota, aoNota }) {
  const [t, setT] = useState(lerPomodoro);
  useEffect(() => ouvirPomodoro(setT), []);
  const [texto, setTexto] = useState(nota || '');
  const [salvo, setSalvo] = useState(true);
  const espera = useRef(0);
  useEffect(() => { setTexto(nota || ''); }, [hoje]); // eslint-disable-line react-hooks/exhaustive-deps
  const escrever = (v) => {
    setTexto(v); setSalvo(false);
    clearTimeout(espera.current);
    espera.current = setTimeout(() => { aoNota(v); setSalvo(true); }, 600);
  };
  useEffect(() => () => clearTimeout(espera.current), []);
  const sessoes = p.pomodoros?.[hoje] || 0;
  const total = Object.values(p.foco || {}).reduce((a, b) => a + b, 0);
  const modos = Object.keys(MODOS);
  const rotulo = t.rodando ? 'Pausar' : t.resta < t.total ? 'Continuar' : 'Iniciar';
  return (
    <aside className={'card focus-card reveal' + (t.rodando ? ' running' : '')} id="focusCard">
      <div className="focus-head">
        <div><div className="eyebrow">Modo foco</div><h3>Pomodoro</h3></div>
        <span className="pomo-count">{sessoes} {sessoes === 1 ? 'sessão' : 'sessões'} hoje{total ? ` · ${minutos(total)} no total` : ''}</span>
      </div>
      <div className="mode-tabs" role="tablist" aria-label="Modo do timer">
        <span className="mode-pill" aria-hidden="true" style={{ transform: `translateX(${modos.indexOf(t.modo) * 100}%)` }} />
        {modos.map((m) => <button key={m} type="button" role="tab" className={t.modo === m ? 'active' : ''} aria-selected={t.modo === m} onClick={() => definirModo(m)}>{MODOS[m].aba}</button>)}
      </div>
      <div className="timer-ring">
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <defs><linearGradient id="timerGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#deaaf9" /><stop offset=".6" stopColor="#a35ce0" /><stop offset="1" stopColor="#ff6fb5" /></linearGradient></defs>
          <circle className="ring-ticks" cx="110" cy="110" r="104" />
          <circle className="ring-track" cx="110" cy="110" r="92" />
          <Anel className="ring-fill" cx="110" cy="110" r={92} razao={1 - t.resta / t.total} stroke="url(#timerGrad)" />
        </svg>
        <div className="timer-center">
          <div className="timer" role="timer" aria-live="off">{formatar(t.resta)}</div>
          <small>{t.rodando ? MODOS[t.modo].rotulo : t.resta < t.total ? 'Pausado' : t.modo === 'foco' ? 'Pronto para focar' : 'Hora de respirar'}</small>
        </div>
      </div>
      <div className="timer-actions">
        <button type="button" className="btn btn-primary btn-lg" onClick={alternar}><Icone nome={t.rodando ? 'pause' : 'play'} /><span>{rotulo}</span></button>
        <button type="button" className="icon-btn icon-btn-lg" onClick={reiniciar} aria-label="Reiniciar timer" title="Reiniciar"><Icone nome="reset" /></button>
      </div>
      <div className="notes-block">
        <label htmlFor="notas" className="notes-label"><Icone nome="pen" />Notas da sessão</label>
        <textarea id="notas" value={texto} onChange={(e) => escrever(e.target.value)} placeholder="O que aprendi? Onde travei? O que quero revisar?" />
        <div className="notes-foot"><small>{salvo ? 'Salvo junto com o progresso' : 'Salvando…'}</small><small>cada foco de {MINUTOS_FOCO} min conta para a fase atual</small></div>
      </div>
    </aside>
  );
}

export default function Missao({ p, hoje, r, aoMarcar, aoNota, abrirEstudo, abrirRevisao, revisarTopico, abrirDesafio, aoIr }) {
  const data = new Date(hoje + 'T12:00:00');
  const plano = PLANOS_DIA[data.getDay()];
  const fase = r.fases[r.ativa];
  const dia = p.diario?.[hoje] || { t: [], desafio: false, extra: false };
  const feitas = plano.tarefas.filter((_, i) => dia.t?.[i]).length;
  const prox = proximoItem(p, r);
  const itemProx = prox && FASES[prox.fase].itens[prox.k];
  const revTopicos = topicosParaRevisar(p, hoje);
  const revExercicios = paraRevisar(p, hoje).length;
  const desafio = desafioDoDia(DESAFIOS, hoje);
  const semana = data.toLocaleDateString('pt-BR', { weekday: 'long' });
  const nomeTopico = (topico) => { const [f, k] = topico.split(':'); const F = FASES.find((x) => x.id === f); return { F, i: FASES.indexOf(F), k: +k, nome: F?.itens[+k]?.nome }; };

  return (
    <>
      <Cabeca id="h-missao" olho="Rotina diária" antes="Missão do" enfase="dia." lede="Uma sessão de cada vez. Não precisa acelerar.">
        <span className="status-chip"><Icone nome="cloud" />Salvo automaticamente</span>
      </Cabeca>

      <div className="daily-grid">
        <article className="card mission-card glow-border reveal">
          <div className="mission-top">
            <div className="date-big">
              <span className="date-num">{String(data.getDate()).padStart(2, '0')}</span>
              <span className="date-meta"><b>{semana.charAt(0).toUpperCase() + semana.slice(1)}</b><small>{data.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</small></span>
            </div>
            <div className="mission-art" aria-hidden="true"><img src={arteFase(fase, false)} alt="" width="320" height="320" decoding="async" /></div>
          </div>
          <span className="tag tag-cyan mission-tag">Fase {fase.num} · {fase.titulo}</span>
          <div className="eyebrow">Plano de hoje</div>
          <h2 className="mission-title">{plano.tema}</h2>
          <p className="mission-desc">{plano.instrucao}</p>

          <div className="study-slot">
            {itemProx ? (
              <div className="next-topic">
                <span className="nt-art"><img src={arteFase(FASES[prox.fase])} alt="" width="72" height="72" /></span>
                <div className="nt-text"><small>{itemProx.id ? 'Próxima lição' : 'Próximo tópico'} · Fase {FASES[prox.fase].num}</small><b>{itemProx.id ? LICOES[itemProx.id]?.titulo || itemProx.nome : itemProx.nome}</b></div>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => abrirEstudo(prox.fase, prox.k)}><Icone nome="bookOpen" />Estudar</button>
              </div>
            ) : (
              <div className="next-topic done"><Icone nome="flag" /><div><small>Trilha</small><b>Todos os itens concluídos!</b></div></div>
            )}
          </div>

          {(revTopicos.length > 0 || revExercicios > 0) && (
            <div className="reviews">
              <div className="mini-title"><Icone nome="rotate" />Revisões de hoje · {revTopicos.length + (revExercicios ? 1 : 0)}</div>
              {revExercicios > 0 && (
                <div className="review-row"><span className="rv-stage">exercícios</span><span className="rv-title">{revExercicios} exercício{revExercicios > 1 ? 's' : ''} para fixar</span><button type="button" className="btn btn-ghost btn-sm" onClick={abrirRevisao}><Icone nome="play" />Revisar</button></div>
              )}
              {revTopicos.slice(0, 5).map(({ topico, etapa }) => {
                const t = nomeTopico(topico);
                return (
                  <div key={topico} className="review-row">
                    <span className="rv-stage">{['1 dia', '7 dias', '30 dias'][etapa]}</span>
                    <button type="button" className="rv-title" onClick={() => abrirEstudo(t.i, t.k)}>{t.nome}</button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={(e) => revisarTopico(topico, e.currentTarget)}><Icone nome="check" />Revisei</button>
                  </div>
                );
              })}
              {revTopicos.length > 5 && <small className="wg-muted">+{revTopicos.length - 5} para os próximos dias</small>}
            </div>
          )}

          <div className="study-slot"><ResumoFlash p={p} aoIr={aoIr} /></div>

          <div className="task-list task-list-lg">
            {plano.tarefas.map((t, i) => <Marca key={t} feito={dia.t?.[i]} texto={t} xp={XP_TAREFA_DIA} aoMudar={(el) => aoMarcar(i, el)} />)}
          </div>
          <div className="mission-progress"><Barra razao={feitas / plano.tarefas.length} /><span>{feitas}/{plano.tarefas.length} tarefas</span></div>

          <div className="quest-grid">
            <div className="quest" style={{ '--q': '#ffc46b' }}>
              <div className="quest-head"><span className="quest-ic"><Icone nome="zap" /></span><h3>Desafio</h3><span className="xp-chip">+{XP_DESAFIO_DIA} XP</span></div>
              <p>{plano.desafio}</p>
              <Marca feito={dia.desafio} texto="Desafio concluído" aoMudar={(el) => aoMarcar('desafio', el)} />
            </div>
            <div className="quest" style={{ '--q': '#a35ce0' }}>
              <div className="quest-head"><span className="quest-ic"><Icone nome="sparkle" /></span><h3>Extra</h3><span className="xp-chip">+{XP_EXTRA_DIA} XP</span></div>
              <p>{plano.extra}</p>
              <Marca feito={dia.extra} texto="Extra concluído" aoMudar={(el) => aoMarcar('extra', el)} />
            </div>
          </div>

          <div className="quest code-quest" style={{ '--q': '#6dffb0' }}>
            <div className="quest-head"><span className="quest-ic"><Icone nome="code" /></span><h3>Desafio de código · {desafio.linguagem === 'python' ? 'Python' : 'C#'}</h3></div>
            <p>{desafio.texto}</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => abrirDesafio(desafio)}>Abrir no Treino<Icone nome="arrowR" /></button>
          </div>
        </article>

        <Pomodoro p={p} hoje={hoje} nota={p.notas?.[hoje]} aoNota={aoNota} />
      </div>
    </>
  );
}
