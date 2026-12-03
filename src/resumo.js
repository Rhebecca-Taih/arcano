import { paraRevisar, somarDias } from './progresso.js';

export function sequenciaAtual(p, hoje) {
  return p.ultimoDia === hoje || p.ultimoDia === somarDias(hoje, -1) ? p.sequencia : 0;
}

export function montarResumo(p, hoje, { TRILHA, LICOES, ORDEM }) {
  const partes = TRILHA.map((t) => ({
    nome: t.nome,
    niveis: t.niveis.map((nv) => {
      const ids = nv.itens.map(([id]) => id).filter(Boolean);
      return { nome: nv.nome, feitas: ids.filter((id) => p.licoes[id]?.feita).length, total: ids.length };
    }),
  }));
  const proximas = ORDEM.filter((id) => !p.licoes[id]?.feita).slice(0, 3)
    .map((id) => ({ titulo: LICOES[id].titulo, parte: LICOES[id].nomeParte, nivel: LICOES[id].nivel }));
  return {
    hoje,
    xp: p.xp,
    xpHoje: p.dias[hoje] || 0,
    sequencia: sequenciaAtual(p, hoje),
    melhorSequencia: Math.max(p.melhorSequencia || 0, p.sequencia || 0),
    revisoesHoje: paraRevisar(p, hoje).length,
    partes,
    proximas,
  };
}
