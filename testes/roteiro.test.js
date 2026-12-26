import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FASES, calcularRoteiro, dadosDaCena, nivelPorXp } from '../src/cos/roteiro.js';
import { ORDEM, TOTAL_ITENS } from '../src/conteudo/trilha.js';
import { novoProgresso } from '../src/progresso.js';

test('15 fases, a órbita do Career Core', () => {
  assert.equal(FASES.length, 15);
  assert.deepEqual(FASES.map((f) => f.num), ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15']);
});

test('toda lição da trilha está em exatamente uma fase', () => {
  const ids = FASES.flatMap((f) => f.itens.filter((i) => i.id).map((i) => i.id));
  assert.equal(ids.length, TOTAL_ITENS);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ORDEM) assert.ok(ids.includes(id), id);
});

test('progresso vazio: fase 01 atual, nada concluído', () => {
  const r = calcularRoteiro(novoProgresso());
  assert.equal(r.ativa, 0);
  assert.equal(r.feitos, 0);
  assert.equal(r.progresso, 0);
  assert.equal(r.nivel.nivel, 1);
});

test('lições feitas avançam a fase atual', () => {
  const p = novoProgresso();
  for (const it of FASES[0].itens) p.licoes[it.id] = { feita: true, melhor: 100 };
  const r = calcularRoteiro(p);
  assert.equal(r.fases[0].completa, true);
  assert.equal(r.ativa, 1);
  assert.equal(r.completas, 1);
  const cena = dadosDaCena(r);
  assert.equal(cena.phases.length, 15);
  assert.equal(cena.phases[0].complete, true);
  assert.equal(cena.phases[1].current, true);
  assert.ok(cena.phases[0].art.endsWith('.webp'));
});

test('lição tentada sem nota mínima não conta', () => {
  const p = novoProgresso();
  p.licoes[FASES[0].itens[0].id] = { feita: false, melhor: 50 };
  assert.equal(calcularRoteiro(p).feitos, 0);
});

test('tópicos de estudo marcados contam nas fases de estudo', () => {
  const p = { ...novoProgresso(), estudos: { 'git:0': '2026-12-02', 'git:1': '2026-12-02' } };
  const git = calcularRoteiro(p).fases.find((f) => f.id === 'git');
  assert.equal(git.feitos, 2);
});

test('nível por XP: 120 para o nível 2, curva crescente', () => {
  assert.equal(nivelPorXp(0).nivel, 1);
  assert.equal(nivelPorXp(119).nivel, 1);
  assert.equal(nivelPorXp(120).nivel, 2);
  assert.equal(nivelPorXp(120).precisa, 142);
});

test('marcar tópico de estudo dá 20 XP e desmarcar devolve', async () => {
  const { alternarEstudo, mesclar } = await import('../src/progresso.js');
  const p0 = novoProgresso();
  const p1 = alternarEstudo(p0, 'git:0', '2026-12-02');
  assert.equal(p1.estudos['git:0'], '2026-12-02');
  assert.equal(p1.xp, 20);
  assert.equal(p1.dias['2026-12-02'], 20);
  const p2 = alternarEstudo(p1, 'git:0', '2026-12-03');
  assert.equal(p2.estudos['git:0'], undefined);
  assert.equal(p2.xp, 0);
  assert.equal(p2.dias['2026-12-02'], 0);
  assert.deepEqual(mesclar(p1, { ...p0, estudos: { 'sql:1': '2026-12-01' } }).estudos, { 'git:0': '2026-12-02', 'sql:1': '2026-12-01' });
});
