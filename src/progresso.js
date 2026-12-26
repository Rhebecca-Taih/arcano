import { mesclarCarreira } from './carreira.js';
import { mesclarFlash } from './cos/flashPonte.js';

export const VERSAO = 1;
export const CHAVE = 'arcano-progresso';
export const NOTA_MINIMA = 70;
const INTERVALOS = [1, 2, 4, 8, 16];
const DIA = 864e5;

export const diaDe = (data) => new Date(data.getTime() - data.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export const somarDias = (dia, n) => diaDe(new Date(new Date(dia + 'T12:00:00').getTime() + n * DIA));

export function novoProgresso() {
  return { versao: VERSAO, atualizadoEm: 0, xp: 0, sequencia: 0, melhorSequencia: 0, ultimoDia: null, licoes: {}, revisao: {}, dominadas: {}, dias: {}, estudos: {}, revEstudo: {}, diario: {}, notas: {}, pomodoros: {}, foco: {}, flash: {}, carreira: { checkups: [], conquistas: {} }, treino: { python: 'nome = "Arcano"\nprint(f"Olá, {nome} ⋆˚✮")\n', csharp: 'string nome = "Arcano";\nConsole.WriteLine($"Olá, {nome} ⋆˚✮");\n' } };
}

export function validar(dados) {
  if (!dados || typeof dados !== 'object' || dados.versao !== VERSAO) return null;
  if (typeof dados.xp !== 'number' || typeof dados.licoes !== 'object' || typeof dados.revisao !== 'object') return null;
  const base = novoProgresso();
  const carreira = dados.carreira && typeof dados.carreira === 'object' ? { checkups: Array.isArray(dados.carreira.checkups) ? dados.carreira.checkups : [], conquistas: { ...(dados.carreira.conquistas || {}) } } : base.carreira;
  return { ...base, ...dados, treino: { ...base.treino, ...(dados.treino || {}) }, dias: { ...(dados.dias || {}) }, dominadas: { ...(dados.dominadas || {}) }, estudos: { ...(dados.estudos || {}) }, revEstudo: { ...(dados.revEstudo || {}) }, diario: { ...(dados.diario || {}) }, notas: { ...(dados.notas || {}) }, pomodoros: { ...(dados.pomodoros || {}) }, foco: { ...(dados.foco || {}) }, flash: dados.flash && typeof dados.flash === 'object' ? dados.flash : {}, carreira };
}

export function marcarDia(p, hoje) {
  if (p.ultimoDia === hoje) return p;
  const sequencia = p.ultimoDia === somarDias(hoje, -1) ? p.sequencia + 1 : 1;
  return { ...p, sequencia, melhorSequencia: Math.max(p.melhorSequencia || 0, sequencia), ultimoDia: hoje };
}

export function ganharXp(p, n, hoje) {
  const q = marcarDia(p, hoje);
  return { ...q, xp: q.xp + n, dias: { ...q.dias, [hoje]: (q.dias[hoje] || 0) + n } };
}

export function registrarResposta(p, chave, acertou, hoje) {
  const atual = p.revisao[chave];
  const revisao = { ...p.revisao };
  const dominadas = { ...(p.dominadas || {}) };
  if (!acertou) {
    revisao[chave] = { nivel: 0, proxima: somarDias(hoje, 1), erros: (atual?.erros || 0) + 1, desde: hoje };
  } else if (atual) {
    const nivel = atual.nivel + 1;
    if (nivel >= INTERVALOS.length) { delete revisao[chave]; dominadas[chave] = hoje; }
    else revisao[chave] = { ...atual, nivel, proxima: somarDias(hoje, INTERVALOS[nivel]), desde: hoje };
  }
  const comXp = acertou ? ganharXp(p, 10, hoje) : marcarDia(p, hoje);
  return { ...comXp, revisao, dominadas };
}

export function concluirLicao(p, id, nota, hoje) {
  const anterior = p.licoes[id];
  const aprovada = nota >= NOTA_MINIMA;
  const licoes = { ...p.licoes, [id]: { melhor: Math.max(nota, anterior?.melhor || 0), feita: aprovada || !!anterior?.feita, ultimaVez: hoje } };
  const bonus = aprovada && !anterior?.feita ? 30 : 0;
  return { ...(bonus ? ganharXp(p, bonus, hoje) : p), licoes };
}

const maiorTexto = (a, b) => (!a ? b : !b ? a : a > b ? a : b);

export function mesclar(a, b) {
  const dias = { ...a.dias };
  for (const [d, xp] of Object.entries(b.dias)) dias[d] = Math.max(dias[d] || 0, xp);

  const licoes = { ...a.licoes };
  for (const [id, l] of Object.entries(b.licoes)) {
    const x = licoes[id];
    licoes[id] = !x ? l : { melhor: Math.max(x.melhor, l.melhor), feita: x.feita || l.feita, ultimaVez: maiorTexto(x.ultimaVez, l.ultimaVez) };
  }

  const dominadas = { ...a.dominadas };
  for (const [k, d] of Object.entries(b.dominadas)) dominadas[k] = maiorTexto(dominadas[k], d);

  const revisao = {};
  for (const k of new Set([...Object.keys(a.revisao), ...Object.keys(b.revisao)])) {
    const [x, y] = [a.revisao[k], b.revisao[k]];
    const escolhido = !x ? y : !y ? x : y.erros !== x.erros ? (y.erros > x.erros ? y : x) : y.nivel > x.nivel ? y : x;
    if (dominadas[k] && dominadas[k] >= (escolhido.desde || '')) continue;
    revisao[k] = escolhido;
  }

  const ultimoDia = maiorTexto(a.ultimoDia, b.ultimoDia);
  const sequencia = a.ultimoDia === b.ultimoDia ? Math.max(a.sequencia, b.sequencia) : ultimoDia === a.ultimoDia ? a.sequencia : b.sequencia;
  const somaDias = Object.values(dias).reduce((s, x) => s + x, 0);
  const maisNovo = (b.atualizadoEm || 0) > (a.atualizadoEm || 0) ? b : a;

  return {
    ...maisNovo,
    atualizadoEm: Math.max(a.atualizadoEm || 0, b.atualizadoEm || 0),
    xp: Math.max(a.xp, b.xp, somaDias),
    sequencia,
    melhorSequencia: Math.max(a.melhorSequencia || 0, b.melhorSequencia || 0, sequencia),
    ultimoDia,
    licoes,
    revisao,
    dominadas,
    dias,
    estudos: { ...(a.estudos || {}), ...(b.estudos || {}) },
    revEstudo: mesclarRevEstudo(a.revEstudo, b.revEstudo),
    diario: mesclarDiario(a.diario, b.diario),
    notas: mesclarNotas(a.notas, b.notas),
    pomodoros: maximoPorChave(a.pomodoros, b.pomodoros),
    foco: maximoPorChave(a.foco, b.foco),
    flash: mesclarFlash(a.flash, b.flash),
    carreira: mesclarCarreira(a.carreira, b.carreira),
  };
}

// Tópico das fases de estudo (Git, SQL, React...): marcar rende 20 XP; desmarcar devolve.
export const XP_TOPICO = 20;
export const XP_CARTA = 2; // cada carta revisada nos flashcards
export function alternarEstudo(p, topico, hoje) {
  const estudos = { ...(p.estudos || {}) };
  const revEstudo = { ...(p.revEstudo || {}) };
  if (estudos[topico]) {
    const dia = estudos[topico];
    delete estudos[topico];
    delete revEstudo[topico];
    return { ...p, estudos, revEstudo, xp: Math.max(0, p.xp - XP_TOPICO), dias: { ...p.dias, [dia]: Math.max(0, (p.dias[dia] || 0) - XP_TOPICO) } };
  }
  estudos[topico] = hoje;
  revEstudo[topico] = { etapa: 0, data: somarDias(hoje, INTERVALOS_TOPICO[0]) };
  return { ...ganharXp(p, XP_TOPICO, hoje), estudos, revEstudo };
}

// Revisão espaçada dos tópicos estudados, como no Career-OS: 1, 7 e 30 dias depois.
export const INTERVALOS_TOPICO = [1, 7, 30];
export const XP_REVISAO_TOPICO = 5;
export const topicosParaRevisar = (p, hoje) => Object.entries(p.revEstudo || {})
  .filter(([k, r]) => r && r.data <= hoje && p.estudos?.[k])
  .map(([topico, r]) => ({ topico, etapa: r.etapa }));
export function revisarTopico(p, topico, hoje) {
  const r = p.revEstudo?.[topico];
  if (!r) return p;
  const revEstudo = { ...p.revEstudo };
  const etapa = r.etapa + 1;
  if (etapa >= INTERVALOS_TOPICO.length) delete revEstudo[topico];
  else revEstudo[topico] = { etapa, data: somarDias(hoje, INTERVALOS_TOPICO[etapa]) };
  return { ...ganharXp(p, XP_REVISAO_TOPICO, hoje), revEstudo };
}
function mesclarRevEstudo(a = {}, b = {}) {
  const r = { ...a };
  for (const [k, v] of Object.entries(b || {})) {
    const x = r[k];
    r[k] = !x || v.etapa > x.etapa || (v.etapa === x.etapa && v.data > x.data) ? v : x;
  }
  return r;
}

export const paraRevisar = (p, hoje) => Object.entries(p.revisao).filter(([, r]) => r.proxima <= hoje).map(([chave]) => chave);

export function desafioDoDia(lista, hoje) {
  const n = [...hoje].reduce((s, c) => s + c.charCodeAt(0), 0);
  return lista[n % lista.length];
}

export function ler(armazenamento) {
  try { return validar(JSON.parse(armazenamento.getItem(CHAVE) || 'null')) || novoProgresso(); } catch { return novoProgresso(); }
}

export function gravar(armazenamento, p) {
  try { armazenamento.setItem(CHAVE, JSON.stringify(p)); } catch {}
}

export const exportar = (p, agora) => JSON.stringify({ app: 'arcano', exportadoEm: agora.toISOString(), ...p }, null, 2);

export function importar(texto) {
  let dados;
  try { dados = JSON.parse(texto); } catch { return null; }
  if (dados?.app !== 'arcano') return null;
  const { app, exportadoEm, ...resto } = dados;
  return validar(resto);
}

// ⋆⭒˚.⋆ Missão do dia (como a "Daily" do Career-OS): tarefas do dia, desafio, extra, Pomodoro e notas.
export const XP_DESAFIO_DIA = 50;
export const XP_EXTRA_DIA = 30;
export const XP_TAREFA_DIA = 5;
export const XP_POMODORO = 10;
export const MINUTOS_FOCO = 25;
const diaVazio = () => ({ t: [], desafio: false, extra: false });

// qual: número da tarefa, 'desafio' ou 'extra'. Desmarcar devolve o XP.
export function alternarMissao(p, hoje, qual) {
  const atual = { ...diaVazio(), ...(p.diario?.[hoje] || {}) };
  const t = [...(atual.t || [])];
  let marcado, xp;
  if (typeof qual === 'number') { marcado = !t[qual]; t[qual] = marcado; xp = XP_TAREFA_DIA; }
  else { marcado = !atual[qual]; xp = qual === 'desafio' ? XP_DESAFIO_DIA : XP_EXTRA_DIA; }
  const dia = { ...atual, t, ...(typeof qual === 'number' ? {} : { [qual]: marcado }) };
  const base = { ...p, diario: { ...(p.diario || {}), [hoje]: dia } };
  if (marcado) return ganharXp(base, xp, hoje);
  return { ...base, xp: Math.max(0, p.xp - xp), dias: { ...p.dias, [hoje]: Math.max(0, (p.dias[hoje] || 0) - xp) } };
}

export function concluirPomodoro(p, hoje, faseId) {
  const pomodoros = { ...(p.pomodoros || {}), [hoje]: (p.pomodoros?.[hoje] || 0) + 1 };
  const foco = { ...(p.foco || {}), [faseId]: (p.foco?.[faseId] || 0) + MINUTOS_FOCO };
  return { ...ganharXp(p, XP_POMODORO, hoje), pomodoros, foco };
}

export const salvarNota = (p, hoje, texto) => ({ ...p, notas: { ...(p.notas || {}), [hoje]: texto } });

function maximoPorChave(a = {}, b = {}) {
  const r = { ...a };
  for (const [k, v] of Object.entries(b || {})) r[k] = Math.max(r[k] || 0, v);
  return r;
}
function mesclarDiario(a = {}, b = {}) {
  const r = { ...a };
  for (const [d, y] of Object.entries(b || {})) {
    const x = r[d];
    if (!x) { r[d] = y; continue; }
    const n = Math.max(x.t?.length || 0, y.t?.length || 0);
    r[d] = { t: Array.from({ length: n }, (_, i) => !!(x.t?.[i] || y.t?.[i])), desafio: !!(x.desafio || y.desafio), extra: !!(x.extra || y.extra) };
  }
  return r;
}
function mesclarNotas(a = {}, b = {}) {
  const r = { ...a };
  for (const [d, t] of Object.entries(b || {})) r[d] = (t || '').length >= (r[d] || '').length ? t : r[d];
  return r;
}
