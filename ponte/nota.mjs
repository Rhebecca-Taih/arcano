import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const NOTA = join('estudos', 'programacao', 'arcano-progresso.md');

export function acharVault(inicio = dirname(fileURLToPath(import.meta.url))) {
  const fixo = process.env.ORACULO_VAULT;
  if (fixo) return existsSync(join(fixo, 'Oraculo.md')) ? resolve(fixo) : null;
  let dir = resolve(inicio);
  while (true) {
    const candidato = join(dir, 'Oraculo');
    if (existsSync(join(candidato, 'Oraculo.md'))) return candidato;
    const acima = dirname(dir);
    if (acima === dir) return null;
    dir = acima;
  }
}

const inteiro = (x) => (Number.isInteger(x) && x >= 0 && x < 1e7 ? x : null);
const texto = (x, max = 80) => (typeof x === 'string' ? x.replace(/[\r\n|[\]`<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : null);

export function validarResumo(r) {
  if (!r || typeof r !== 'object' || !/^\d{4}-\d{2}-\d{2}$/.test(r.hoje)) return null;
  const numeros = ['xp', 'xpHoje', 'sequencia', 'melhorSequencia', 'revisoesHoje'].map((k) => [k, inteiro(r[k])]);
  if (numeros.some(([, v]) => v === null)) return null;
  if (!Array.isArray(r.partes) || r.partes.length > 10 || !Array.isArray(r.proximas) || r.proximas.length > 3) return null;
  const partes = r.partes.map((pt) => ({
    nome: texto(pt?.nome, 30),
    niveis: Array.isArray(pt?.niveis) && pt.niveis.length <= 5
      ? pt.niveis.map((n) => ({ nome: texto(n?.nome, 30), feitas: inteiro(n?.feitas), total: inteiro(n?.total) }))
      : null,
  }));
  if (partes.some((pt) => !pt.nome || !pt.niveis || pt.niveis.some((n) => !n.nome || n.feitas === null || n.total === null || n.feitas > n.total))) return null;
  const proximas = r.proximas.map((l) => ({ titulo: texto(l?.titulo), parte: texto(l?.parte, 30), nivel: texto(l?.nivel, 30) }));
  if (proximas.some((l) => !l.titulo || !l.parte || !l.nivel)) return null;
  return { hoje: r.hoje, ...Object.fromEntries(numeros), partes, proximas };
}

const dataHora = (d) => {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString();
  return [local.slice(0, 10), local.slice(11, 16)];
};

export function montarNota(r, agora = new Date()) {
  const [dia, hora] = dataHora(agora);
  const linhasPartes = r.partes.map((pt) => {
    const feitas = pt.niveis.reduce((s, n) => s + n.feitas, 0);
    const total = pt.niveis.reduce((s, n) => s + n.total, 0);
    return `| ${pt.nome} | ${pt.niveis.map((n) => `${n.feitas}/${n.total}`).join(' | ')} | ${feitas}/${total} |`;
  });
  const niveis = r.partes[0]?.niveis.map((n) => n.nome) || [];
  const proximas = r.proximas.length
    ? r.proximas.map((l, i) => `${i + 1}. ${l.titulo} (${l.parte}, ${l.nivel})`).join('\n')
    : 'Trilha completa ⋆˚✮';
  return `---
tipo: registro
status: ativo
atualizado: ${dia}
tags: [arcano, estudos, programacao]
---

# ⋆˚✮ Progresso no Arcano

> ↩ [[estudos|Estudos]] · projeto: [[arcano]]
> Nota gerada pela ponte do Arcano a cada mudança de progresso no PC. Não editar à mão: a próxima atualização sobrescreve.
> Última atualização: ${dia} às ${hora}

## ⋆˚✮ Resumo
- XP total: ${r.xp}
- XP de hoje: ${r.xpHoje}
- Dias seguidos: ${r.sequencia}
- Maior sequência: ${r.melhorSequencia}
- Revisões para hoje: ${r.revisoesHoje}

## ⋆˚✮ Lições feitas
| Parte | ${niveis.join(' | ')} | Total |
|---|${niveis.map(() => '---|').join('')}---|
${linhasPartes.join('\n')}

## ⋆˚✮ Próximas lições
${proximas}
`;
}
