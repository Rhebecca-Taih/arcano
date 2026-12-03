import { mesclarCarreira } from './carreira.js';

export const VERSAO = 1;
export const CHAVE = 'arcano-progresso';
export const NOTA_MINIMA = 70;
const INTERVALOS = [1, 2, 4, 8, 16];
const DIA = 864e5;

export const diaDe = (data) => new Date(data.getTime() - data.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export const somarDias = (dia, n) => diaDe(new Date(new Date(dia + 'T12:00:00').getTime() + n * DIA));

export function novoProgresso() {
  return { versao: VERSAO, atualizadoEm: 0, xp: 0, sequencia: 0, melhorSequencia: 0, ultimoDia: null, licoes: {}, revisao: {}, dominadas: {}, dias: {}, carreira: { checkups: [], conquistas: {} }, treino: { python: 'nome = "Arcano"\nprint(f"Olá, {nome} ⋆˚✮")\n', csharp: 'string nome = "Arcano";\nConsole.WriteLine($"Olá, {nome} ⋆˚✮");\n' } };
}

export function validar(dados) {
  if (!dados || typeof dados !== 'object' || dados.versao !== VERSAO) return null;
  if (typeof dados.xp !== 'number' || typeof dados.licoes !== 'object' || typeof dados.revisao !== 'object') return null;
  const base = novoProgresso();
  const carreira = dados.carreira && typeof dados.carreira === 'object' ? { checkups: Array.isArray(dados.carreira.checkups) ? dados.carreira.checkups : [], conquistas: { ...(dados.carreira.conquistas || {}) } } : base.carreira;
  return { ...base, ...dados, treino: { ...base.treino, ...(dados.treino || {}) }, dias: { ...(dados.dias || {}) }, dominadas: { ...(dados.dominadas || {}) }, carreira };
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
    carreira: mesclarCarreira(a.carreira, b.carreira),
  };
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
