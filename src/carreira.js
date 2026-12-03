import { somarDias } from './progresso.js';

export const AREAS = [
  { id: 'python', nome: 'Python', icone: '🐍', cor: '#7cc4ff', onde: 'robôs de vagas e automações' },
  { id: 'git', nome: 'Git', icone: '⎇', cor: '#ff9e7a', onde: 'todos os projetos' },
  { id: 'sql', nome: 'SQL', icone: '⛁', cor: '#ffc66d', onde: 'Supabase e banco de dados' },
  { id: 'apis', nome: 'APIs', icone: '⇄', cor: '#5ee09a', onde: 'requests, JSON e GitHub Actions' },
  { id: 'js', nome: 'JavaScript', icone: 'JS', cor: '#f7df6e', onde: 'apps web' },
  { id: 'react', nome: 'React', icone: '⚛', cor: '#7fe3f0', onde: 'telas dos apps' },
  { id: 'csharp', nome: 'C#', icone: '#', cor: '#deaaf9', onde: 'widget, Arcano e leitura de hardware' },
  { id: 'selenium', nome: 'Selenium', icone: '⌖', cor: '#ff7a93', onde: 'robôs de navegador' },
];

export const NIVEIS = ['Nunca usei', 'Já vi', 'Faço consultando', 'Faço sozinha'];

export const AUTOAVALIACAO = { dia: '2026-12-02', niveis: { python: 1, git: 1, sql: 1, apis: 0, js: 1, react: 0, csharp: 1, selenium: 2 } };

export function novaCarreira() {
  return { checkups: [], conquistas: {} };
}

export function nivelAtual(carreira, area) {
  const ultimo = (carreira?.checkups || []).filter((c) => c.areas?.[area]).slice(-1)[0];
  if (ultimo) return { nivel: ultimo.areas[area].nivel, origem: 'checkup', dia: ultimo.dia };
  return { nivel: AUTOAVALIACAO.niveis[area] ?? 0, origem: 'autoavaliacao', dia: AUTOAVALIACAO.dia };
}

export function nivelPelaNota(acertos, total, anterior) {
  if (!total) return anterior;
  const taxa = acertos / total;
  const pelaNota = taxa >= 1 ? 2 : taxa >= 0.5 ? 1 : 0;
  return anterior >= 3 && taxa >= 1 ? 3 : pelaNota;
}

export function sortearCheckup(banco, semente, porArea = 2) {
  let s = [...String(semente)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const aleatorio = () => { s = (s * 1103515245 + 12345) >>> 0; return s / 4294967296; };
  return AREAS.flatMap((a) => {
    const daArea = banco.filter((q) => q.area === a.id).map((q) => [aleatorio(), q]).sort((x, y) => x[0] - y[0]).map(([, q]) => q);
    return daArea.slice(0, porArea);
  });
}

export function registrarCheckup(carreira, respostas, dia) {
  const porArea = {};
  for (const { area, acertou } of respostas) {
    const x = (porArea[area] = porArea[area] || { acertos: 0, total: 0 });
    x.total += 1;
    if (acertou) x.acertos += 1;
  }
  const areas = {};
  for (const [area, { acertos, total }] of Object.entries(porArea)) {
    const anterior = nivelAtual(carreira, area).nivel;
    areas[area] = { acertos, total, nivel: nivelPelaNota(acertos, total, anterior) };
  }
  return { ...carreira, checkups: [...(carreira.checkups || []), { dia, areas }] };
}

export function heatmap(dias, hoje, semanas = 26) {
  const fim = new Date(hoje + 'T12:00:00');
  const ultimoSabado = somarDias(hoje, 6 - fim.getDay());
  const inicio = somarDias(ultimoSabado, -(semanas * 7 - 1));
  const colunas = [];
  for (let k = 0; k < semanas; k++) {
    const coluna = [];
    for (let d = 0; d < 7; d++) {
      const dia = somarDias(inicio, k * 7 + d);
      const xp = dia > hoje ? null : dias[dia] || 0;
      coluna.push({ dia, xp, nivel: xp == null ? -1 : xp === 0 ? 0 : xp < 30 ? 1 : xp < 80 ? 2 : xp < 150 ? 3 : 4 });
    }
    colunas.push(coluna);
  }
  return colunas;
}

export const diasEstudados = (dias) => Object.values(dias || {}).filter((x) => x > 0).length;

export const CONQUISTAS = [
  { id: 'primeira-licao', icone: '✦', nome: 'Primeiro passo', desc: 'Concluir a primeira lição', teste: (p) => Object.values(p.licoes).some((l) => l.feita) },
  { id: 'cinco-licoes', icone: '☾', nome: 'Pegando o ritmo', desc: 'Concluir 5 lições', teste: (p) => Object.values(p.licoes).filter((l) => l.feita).length >= 5 },
  { id: 'vinte-licoes', icone: '✧', nome: 'Trilha longa', desc: 'Concluir 20 lições', teste: (p) => Object.values(p.licoes).filter((l) => l.feita).length >= 20 },
  { id: 'sequencia-7', icone: '🔥', nome: 'Uma semana', desc: '7 dias seguidos estudando', teste: (p) => (p.melhorSequencia || 0) >= 7 },
  { id: 'sequencia-30', icone: '☄', nome: 'Um mês', desc: '30 dias seguidos estudando', teste: (p) => (p.melhorSequencia || 0) >= 30 },
  { id: 'xp-500', icone: '⋆', nome: '500 XP', desc: 'Juntar 500 de XP', teste: (p) => p.xp >= 500 },
  { id: 'dominou-10', icone: '♛', nome: 'Memória firme', desc: 'Dominar 10 exercícios que você tinha errado', teste: (p) => Object.keys(p.dominadas || {}).length >= 10 },
  { id: 'primeiro-checkup', icone: '◈', nome: 'Raio-x', desc: 'Fazer o primeiro check-up técnico', teste: (p) => (p.carreira?.checkups || []).length >= 1 },
  { id: 'subiu-nivel', icone: '⇡', nome: 'Subiu de nível', desc: 'Uma área subir de nível no check-up', teste: (p) => subiuAlgumNivel(p.carreira) },
];

function subiuAlgumNivel(carreira) {
  const lista = carreira?.checkups || [];
  return lista.some((c, i) => Object.entries(c.areas || {}).some(([area, r]) => {
    const antes = lista.slice(0, i).filter((x) => x.areas?.[area]).slice(-1)[0];
    const base = antes ? antes.areas[area].nivel : AUTOAVALIACAO.niveis[area] ?? 0;
    return r.nivel > base;
  }));
}

export function novasConquistas(p, hoje) {
  const ja = p.carreira?.conquistas || {};
  const novas = CONQUISTAS.filter((c) => !ja[c.id] && c.teste(p));
  if (!novas.length) return { p, novas: [] };
  const conquistas = { ...ja };
  for (const c of novas) conquistas[c.id] = hoje;
  return { p: { ...p, carreira: { ...(p.carreira || novaCarreira()), conquistas } }, novas };
}

export function mesclarCarreira(a, b) {
  const x = a || novaCarreira();
  const y = b || novaCarreira();
  const chave = (c) => c.dia + JSON.stringify(c.areas);
  const vistos = new Set();
  const checkups = [...(x.checkups || []), ...(y.checkups || [])]
    .filter((c) => { const k = chave(c); if (vistos.has(k)) return false; vistos.add(k); return true; })
    .sort((m, n) => (m.dia < n.dia ? -1 : m.dia > n.dia ? 1 : 0));
  const conquistas = { ...(x.conquistas || {}) };
  for (const [id, dia] of Object.entries(y.conquistas || {})) conquistas[id] = !conquistas[id] || dia < conquistas[id] ? dia : conquistas[id];
  return { checkups, conquistas };
}

export function missaoDoDia({ p, hoje, proxima, revisar }) {
  return [
    { id: 'licao', feito: !!proxima && p.licoes[proxima]?.ultimaVez === hoje, texto: proxima ? 'Fazer a próxima lição da trilha' : 'Revisar uma lição já feita' },
    { id: 'revisao', feito: revisar.length === 0, texto: revisar.length ? `Revisar ${revisar.length} exercício${revisar.length > 1 ? 's' : ''} que voltaram hoje` : 'Nenhuma revisão vencendo hoje' },
    { id: 'xp', feito: (p.dias[hoje] || 0) >= 50, texto: 'Juntar 50 de XP hoje' },
  ];
}
