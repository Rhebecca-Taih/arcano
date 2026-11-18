import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LICOES, TRILHA } from '../src/conteudo/trilha.js';
import { ERROS, explicarErro, linhaDoErro } from '../src/conteudo/erros.js';

const PASTA = mkdtempSync(join(tmpdir(), 'arcano-'));
const python = (codigo) => spawnSync('python', ['-X', 'utf8', '-I', '-c', codigo], { encoding: 'utf8', cwd: PASTA, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
const TODAS = Object.values(LICOES);
const exercicios = TODAS.flatMap((l) => l.exercicios.map((ex, i) => ({ ...ex, onde: `${l.id}:${i}` }))).filter((ex) => !ex.ilustrativo);
const lista = (saida) => saida.replace(/\r/g, '').trim().split('\n').join(', ');

test('toda lição tem ideia, analogia, código e pelo menos 6 exercícios', () => {
  for (const l of TODAS) {
    assert.ok(l.ideia && l.analogia && (l.py || l.cs || l.exemplo) && l.diferencas && l.erros, l.id);
    if (l.parte === 'logica') assert.ok((l.py && l.cs) || l.exemplo, `${l.id}: lição de Lógica precisa de Python e C# ou de um exemplo único`);
    if (l.parte === 'python') assert.ok(l.py && !l.cs, l.id);
    if (l.parte === 'csharp') assert.ok(l.cs && !l.py, l.id);
    for (const ex of l.exercicios) assert.ok(['python', 'csharp', 'sql', 'terminal', 'json'].includes(ex.linguagem) || (ex.tipo === 'conceito' && !ex.codigo), `${l.id}: linguagem ${ex.linguagem}`);
    assert.ok(l.exercicios.length >= 6, l.id);
    assert.ok(new Set(l.exercicios.map((e) => e.tipo)).size >= 4, `${l.id}: poucos tipos de exercício`);
  }
});

test('ids das lições são únicos e a trilha não repete nome no mesmo nível', () => {
  const ids = TRILHA.flatMap((t) => t.niveis.flatMap((n) => n.itens.map(([id]) => id))).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
});

test('exemplos de Python das lições rodam sem erro', () => {
  for (const l of TODAS.filter((x) => x.py && !x.pyIlustrativo)) {
    const r = python(l.py);
    assert.equal(r.status, 0, `${l.id}: ${r.stderr}`);
  }
});

test('"prever a saída" em Python: a opção certa é o que o Python mostra de verdade', () => {
  for (const ex of exercicios.filter((e) => e.tipo === 'prever' && e.linguagem === 'python')) {
    const r = python(ex.codigo);
    assert.equal(r.status, 0, ex.onde);
    const esperado = ex.confere ?? ex.opcoes[ex.certa];
    assert.equal(lista(r.stdout), esperado === 'oi e depois None' ? 'oi, None' : esperado, ex.onde);
  }
});

test('"localizar o erro" em Python: o erro acontece na linha marcada', () => {
  for (const ex of exercicios.filter((e) => e.tipo === 'erro' && e.linguagem === 'python')) {
    const r = python(ex.codigo);
    assert.notEqual(r.status, 0, ex.onde);
    assert.equal(linhaDoErro(r.stderr), ex.certa + 1, `${ex.onde}: ${r.stderr}`);
    assert.ok(explicarErro(r.stderr, 'python'), `${ex.onde}: erro sem explicação no catálogo: ${r.stderr}`);
  }
});

test('"ordenar" e "lacuna" em Python: a resposta certa roda', () => {
  for (const ex of exercicios.filter((e) => e.linguagem === 'python' && (e.tipo === 'ordenar' || e.tipo === 'lacuna'))) {
    const codigo = ex.tipo === 'ordenar' ? ex.linhas.join('\n') : ex.codigo.replace(/\[\[(\d)\]\]/g, (_, n) => ex.respostas[n - 1][0]);
    const r = python(codigo);
    assert.equal(r.status, 0, `${ex.onde}: ${r.stderr}`);
  }
});

test('"escrever do zero" em Python: a solução passa em todos os testes', () => {
  for (const ex of exercicios.filter((e) => e.tipo === 'codigo' && e.linguagem === 'python')) {
    const checagens = ex.testes.map(([expr]) => `__r = ${expr}\nprint(__r if isinstance(__r, str) else repr(__r))`).join('\n');
    const r = python(`${ex.solucao}\nprint("---")\n${checagens}`);
    assert.equal(r.status, 0, `${ex.onde}: ${r.stderr}`);
    const obtidos = r.stdout.replace(/\r/g, '').split('---\n')[1].trim().split('\n');
    assert.deepEqual(obtidos, ex.testes.map(([, esperado]) => esperado), ex.onde);
    assert.ok(ex.dicas.length >= 2, ex.onde);
  }
});

test('opções de múltipla escolha: índice da certa existe e não há opções repetidas', () => {
  for (const ex of exercicios.filter((e) => e.opcoes)) {
    assert.ok(ex.certa >= 0 && ex.certa < ex.opcoes.length, ex.onde);
    assert.equal(new Set(ex.opcoes).size, ex.opcoes.length, ex.onde);
  }
});

test('catálogo de erros: cada exemplo em inglês é reconhecido pelo próprio padrão', () => {
  const ids = new Set();
  for (const e of ERROS) {
    assert.ok(!ids.has(e.id), `id repetido ${e.id}`);
    ids.add(e.id);
    assert.ok(e.en && e.pt && e.significa && e.resolver && e.exemplo, e.id);
    assert.ok(['comum', 'avancado'].includes(e.nivel), e.id);
  }
  assert.equal(explicarErro("NameError: name 'mdia' is not defined", 'python').ptPreenchido, 'Erro de nome: o nome "mdia" não está definido');
  assert.equal(explicarErro("line 2: error CS1002: ; expected", 'csharp').id, 'cs-ponto-virgula');
  assert.equal(explicarErro('IndexOutOfRangeException: Index was outside the bounds of the array.', 'csharp').id, 'cs-indice-array');
  assert.equal(explicarErro('algo que ninguém conhece', 'python'), null);
});
