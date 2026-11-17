import { LOGICA_BASICO } from './logica.js';

export const LICOES = Object.fromEntries(LOGICA_BASICO.map((l) => [l.id, { ...l, parte: 'logica', nivel: 'Básico' }]));

export const TRILHA = [
  {
    id: 'logica', nome: 'Lógica', desc: 'A ideia primeiro; depois Python e C# lado a lado.',
    niveis: [
      { nome: 'Básico', itens: LOGICA_BASICO.map((l) => [l.id, l.titulo]) },
      { nome: 'Intermediário', itens: [[null, 'Dicionários'], [null, 'Escopo de variáveis'], [null, 'Recursão'], [null, 'Busca e ordenação'], [null, 'Orientação a objetos'], [null, 'Exceções'], [null, 'Arquivos']] },
      { nome: 'Avançado', itens: [[null, 'Complexidade (Big O)'], [null, 'Árvores e grafos'], [null, 'Assíncrono'], [null, 'APIs e JSON'], [null, 'SQL'], [null, 'Git']] },
    ],
  },
  {
    id: 'python', nome: 'Python', desc: 'Só Python, do print ao projeto.',
    niveis: [
      { nome: 'Básico', itens: [[null, 'print e input'], [null, 'f-strings'], [null, 'Listas, tuplas e sets'], [null, 'Dicionários'], [null, 'import']] },
      { nome: 'Intermediário', itens: [[null, 'List comprehension'], [null, 'Arquivos, JSON e CSV'], [null, 'Classes'], [null, 'Datas'], [null, 'Regex']] },
      { nome: 'Avançado', itens: [[null, 'Generators e decorators'], [null, 'asyncio'], [null, 'Testes'], [null, 'Consumir APIs'], [null, 'Automação']] },
    ],
  },
  {
    id: 'csharp', nome: 'C#', desc: 'Só C#, do console à Web API.',
    niveis: [
      { nome: 'Básico', itens: [[null, 'Estrutura de um projeto'], [null, 'Tipos e Console'], [null, 'if e switch'], [null, 'Arrays e List'], [null, 'Strings']] },
      { nome: 'Intermediário', itens: [[null, 'Classes e propriedades'], [null, 'Herança e interfaces'], [null, 'LINQ'], [null, 'Exceções'], [null, 'Generics']] },
      { nome: 'Avançado', itens: [[null, 'async/await'], [null, 'Entity Framework'], [null, 'Web API'], [null, 'Injeção de dependência'], [null, 'SOLID']] },
    ],
  },
];

export const ORDEM = LOGICA_BASICO.map((l) => l.id);
export const TOTAL_ITENS = TRILHA.reduce((n, t) => n + t.niveis.reduce((m, nv) => m + nv.itens.length, 0), 0);
