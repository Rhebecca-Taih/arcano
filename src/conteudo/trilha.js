import { LOGICA_BASICO } from './logica.js';
import { LOGICA_INTERMEDIARIO, LOGICA_AVANCADO } from './logica-2.js';
import { PYTHON_BASICO, PYTHON_INTERMEDIARIO, PYTHON_AVANCADO } from './python.js';
import { CSHARP_BASICO, CSHARP_INTERMEDIARIO, CSHARP_AVANCADO } from './csharp.js';

const NIVEIS = ['Básico', 'Intermediário', 'Avançado'];
const PARTES = [
  ['logica', 'Lógica', 'A ideia primeiro; depois Python e C# lado a lado.', [LOGICA_BASICO, LOGICA_INTERMEDIARIO, LOGICA_AVANCADO]],
  ['python', 'Python', 'Só Python, do print ao projeto.', [PYTHON_BASICO, PYTHON_INTERMEDIARIO, PYTHON_AVANCADO]],
  ['csharp', 'C#', 'Só C#, do console à Web API.', [CSHARP_BASICO, CSHARP_INTERMEDIARIO, CSHARP_AVANCADO]],
];
const pronta = (l) => typeof l !== 'string';

export const TRILHA = PARTES.map(([id, nome, desc, niveis]) => ({
  id, nome, desc,
  niveis: niveis.map((lista, k) => ({ nome: NIVEIS[k], itens: lista.map((l) => (pronta(l) ? [l.id, l.titulo] : [null, l])) })),
}));

export const LICOES = Object.fromEntries(PARTES.flatMap(([parte, nomeParte, , niveis]) => niveis.flatMap((lista, k) =>
  lista.filter(pronta).map((l) => [l.id, { ...l, parte, nomeParte, nivel: NIVEIS[k] }]))));

export const ORDEM = NIVEIS.flatMap((_, k) => PARTES.flatMap(([, , , niveis]) => niveis[k].filter(pronta).map((l) => l.id)));
export const TOTAL_ITENS = TRILHA.reduce((n, t) => n + t.niveis.reduce((m, nv) => m + nv.itens.length, 0), 0);
