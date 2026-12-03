import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NOTA, acharVault, montarNota, validarResumo } from '../ponte/nota.mjs';
import { montarResumo, sequenciaAtual } from '../src/resumo.js';
import { LICOES, ORDEM, TRILHA } from '../src/conteudo/trilha.js';
import { concluirLicao, novoProgresso } from '../src/progresso.js';

const RESUMO = {
  hoje: '2026-11-21', xp: 340, xpHoje: 40, sequencia: 3, melhorSequencia: 5, revisoesHoje: 2,
  partes: [
    { nome: 'Lógica', niveis: [{ nome: 'Básico', feitas: 7, total: 7 }, { nome: 'Intermediário', feitas: 2, total: 7 }, { nome: 'Avançado', feitas: 0, total: 6 }] },
    { nome: 'Python', niveis: [{ nome: 'Básico', feitas: 3, total: 5 }, { nome: 'Intermediário', feitas: 0, total: 5 }, { nome: 'Avançado', feitas: 0, total: 5 }] },
    { nome: 'C#', niveis: [{ nome: 'Básico', feitas: 1, total: 5 }, { nome: 'Intermediário', feitas: 0, total: 5 }, { nome: 'Avançado', feitas: 0, total: 5 }] },
  ],
  proximas: [
    { titulo: 'Dicionários', parte: 'Python', nivel: 'Básico' },
    { titulo: 'Classes', parte: 'C#', nivel: 'Básico' },
    { titulo: 'Recursão', parte: 'Lógica', nivel: 'Intermediário' },
  ],
};

test('a nota vai para estudos/programacao/arcano-progresso.md', () => {
  assert.equal(NOTA.replace(/\\/g, '/'), 'estudos/programacao/arcano-progresso.md');
});

test('a nota tem frontmatter de registro e todos os números do resumo', () => {
  const nota = montarNota(validarResumo(RESUMO), new Date(2026, 10, 21, 22, 5));
  assert.match(nota, /^---\ntipo: registro\n/);
  assert.match(nota, /\natualizado: 2026-11-21\n/);
  assert.match(nota, /Última atualização: 2026-11-21 às 22:05/);
  for (const linha of ['XP total: 340', 'XP de hoje: 40', 'Dias seguidos: 3', 'Maior sequência: 5', 'Revisões para hoje: 2']) assert.ok(nota.includes(linha), linha);
  assert.ok(nota.includes('| Parte | Básico | Intermediário | Avançado | Total |'));
  assert.ok(nota.includes('| Lógica | 7/7 | 2/7 | 0/6 | 9/20 |'));
  assert.ok(nota.includes('| Python | 3/5 | 0/5 | 0/5 | 3/15 |'));
  assert.ok(nota.includes('| C# | 1/5 | 0/5 | 0/5 | 1/15 |'));
  assert.ok(nota.includes('1. Dicionários (Python, Básico)\n2. Classes (C#, Básico)\n3. Recursão (Lógica, Intermediário)'));
  assert.ok(nota.includes('[[estudos|Estudos]]'));
});

test('trilha completa aparece como completa', () => {
  const nota = montarNota(validarResumo({ ...RESUMO, proximas: [] }));
  assert.match(nota, /## ⋆˚✮ Próximas lições\nTrilha completa/);
});

test('resumo inválido é recusado e texto perigoso é limpo', () => {
  assert.equal(validarResumo(null), null);
  assert.equal(validarResumo({ ...RESUMO, hoje: 'ontem' }), null);
  assert.equal(validarResumo({ ...RESUMO, xp: -1 }), null);
  assert.equal(validarResumo({ ...RESUMO, xp: 1.5 }), null);
  assert.equal(validarResumo({ ...RESUMO, proximas: [...RESUMO.proximas, RESUMO.proximas[0]] }), null);
  assert.equal(validarResumo({ ...RESUMO, partes: [{ nome: 'X', niveis: [{ nome: 'B', feitas: 3, total: 2 }] }] }), null);
  const limpo = validarResumo({ ...RESUMO, proximas: [{ titulo: 'a\n---\n| [[x]] <b>', parte: 'Python', nivel: 'Básico' }] });
  assert.ok(!/[\n|[\]<>]/.test(limpo.proximas[0].titulo));
});

test('o vault é achado subindo as pastas até a que tem Oraculo/Oraculo.md', () => {
  const raiz = mkdtempSync(join(tmpdir(), 'arcano-vault-'));
  const antes = process.env.ORACULO_VAULT;
  delete process.env.ORACULO_VAULT;
  try {
    mkdirSync(join(raiz, 'Oraculo'));
    writeFileSync(join(raiz, 'Oraculo', 'Oraculo.md'), '');
    const ponte = join(raiz, 'Codigos', 'arcano', 'ponte');
    mkdirSync(ponte, { recursive: true });
    assert.equal(acharVault(ponte), join(raiz, 'Oraculo'));
    process.env.ORACULO_VAULT = join(raiz, 'Codigos');
    assert.equal(acharVault(ponte), null, 'variável apontando para pasta sem Oraculo.md não pode cair no vault de verdade');
    process.env.ORACULO_VAULT = join(raiz, 'Oraculo');
    assert.equal(acharVault(ponte), join(raiz, 'Oraculo'));
    delete process.env.ORACULO_VAULT;
  } finally {
    if (antes !== undefined) process.env.ORACULO_VAULT = antes;
    rmSync(raiz, { recursive: true, force: true });
  }
});

test('o resumo do app passa na validação da ponte', () => {
  const hoje = '2026-11-21';
  let p = novoProgresso();
  p = concluirLicao(p, ORDEM[0], 100, hoje);
  const r = montarResumo(p, hoje, { TRILHA, LICOES, ORDEM });
  const v = validarResumo(r);
  assert.ok(v, 'resumo recusado pela ponte');
  assert.deepEqual(v.partes.map((pt) => pt.nome), TRILHA.map((t) => t.nome));
  assert.equal(v.partes.reduce((s, pt) => s + pt.niveis.reduce((m, n) => m + n.feitas, 0), 0), 1);
  assert.equal(v.proximas.length, 3);
  assert.equal(v.proximas[0].titulo, LICOES[ORDEM[1]].titulo);
  assert.equal(v.sequencia, sequenciaAtual(p, hoje));
});

test('sequência parada há mais de um dia conta como zero', () => {
  assert.equal(sequenciaAtual({ ultimoDia: '2026-11-21', sequencia: 4 }, '2026-11-21'), 4);
  assert.equal(sequenciaAtual({ ultimoDia: '2026-11-20', sequencia: 4 }, '2026-11-21'), 4);
  assert.equal(sequenciaAtual({ ultimoDia: '2026-11-18', sequencia: 4 }, '2026-11-21'), 0);
});
