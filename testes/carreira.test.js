import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../src/progresso.js';
import * as C from '../src/carreira.js';
import { CHECKUP } from '../src/conteudo/checkup.js';

const HOJE = '2026-12-02';

test('progresso antigo, sem a parte de carreira, abre igual e ganha a carreira vazia', () => {
  const antigo = { versao: 1, xp: 120, licoes: { a: { melhor: 90, feita: true, ultimaVez: '2026-11-20' } }, revisao: {}, dias: { '2026-11-20': 120 } };
  const p = P.validar(antigo);
  assert.equal(p.xp, 120);
  assert.deepEqual(p.licoes, antigo.licoes);
  assert.deepEqual(p.carreira, { checkups: [], conquistas: {} });
});

test('exportar e importar mantém os check-ups e as conquistas', () => {
  let p = P.novoProgresso();
  p = { ...p, carreira: C.registrarCheckup(p.carreira, [{ area: 'git', acertou: true }, { area: 'git', acertou: true }], HOJE) };
  const volta = P.importar(P.exportar(p, new Date(HOJE + 'T12:00:00')));
  assert.equal(volta.carreira.checkups.length, 1);
  assert.equal(volta.carreira.checkups[0].areas.git.nivel, 2);
});

test('sem check-up, o nível vem da autoavaliação; depois, do check-up mais recente', () => {
  const vazio = { checkups: [], conquistas: {} };
  assert.deepEqual(C.nivelAtual(vazio, 'react'), { nivel: 0, origem: 'autoavaliacao', dia: C.AUTOAVALIACAO.dia });
  const um = C.registrarCheckup(vazio, [{ area: 'react', acertou: true }, { area: 'react', acertou: false }], HOJE);
  assert.equal(C.nivelAtual(um, 'react').nivel, 1);
  assert.equal(C.nivelAtual(um, 'react').origem, 'checkup');
  assert.equal(C.nivelAtual(um, 'python').origem, 'autoavaliacao');
});

test('nota do check-up: tudo certo = faz consultando; metade = já viu; nada = nunca usou; quem já faz sozinha e acerta tudo continua', () => {
  assert.equal(C.nivelPelaNota(2, 2, 1), 2);
  assert.equal(C.nivelPelaNota(1, 2, 1), 1);
  assert.equal(C.nivelPelaNota(0, 2, 2), 0);
  assert.equal(C.nivelPelaNota(2, 2, 3), 3);
});

test('o banco tem pelo menos 2 questões por área, todas com 4 opções, resposta e explicação', () => {
  for (const a of C.AREAS) assert.ok(CHECKUP.filter((q) => q.area === a.id).length >= 2, a.id);
  for (const q of CHECKUP) {
    assert.equal(q.opcoes.length, 4, q.pergunta);
    assert.ok(q.certa >= 0 && q.certa < 4, q.pergunta);
    assert.ok(q.explicacao.length > 20, q.pergunta);
  }
});

test('o sorteio traz 2 de cada área, sem repetir, e é igual para a mesma semente', () => {
  const s = C.sortearCheckup(CHECKUP, 'x');
  assert.equal(s.length, C.AREAS.length * 2);
  assert.equal(new Set(s).size, s.length);
  for (const a of C.AREAS) assert.equal(s.filter((q) => q.area === a.id).length, 2);
  assert.deepEqual(C.sortearCheckup(CHECKUP, 'x'), s);
});

test('heatmap: 26 colunas de 7 dias, terminando na semana de hoje, sem dias futuros pintados', () => {
  const h = C.heatmap({ [HOJE]: 100, '2026-11-30': 10 }, HOJE);
  assert.equal(h.length, 26);
  assert.ok(h.every((c) => c.length === 7));
  const todos = h.flat();
  assert.equal(todos.find((d) => d.dia === HOJE).nivel, 3);
  assert.equal(todos.find((d) => d.dia === '2026-11-30').nivel, 1);
  assert.ok(todos.filter((d) => d.dia > HOJE).every((d) => d.nivel === -1));
});

test('conquistas: desbloqueia uma vez só, com a data, e sobe de nível conta a partir da autoavaliação', () => {
  let p = P.novoProgresso();
  p = P.concluirLicao(p, 'l1', 90, HOJE);
  const r1 = C.novasConquistas(p, HOJE);
  assert.deepEqual(r1.novas.map((c) => c.id), ['primeira-licao']);
  assert.equal(r1.p.carreira.conquistas['primeira-licao'], HOJE);
  assert.equal(C.novasConquistas(r1.p, HOJE).novas.length, 0);
  const comCheckup = { ...r1.p, carreira: C.registrarCheckup(r1.p.carreira, [{ area: 'react', acertou: true }, { area: 'react', acertou: true }], HOJE) };
  const ids = C.novasConquistas(comCheckup, HOJE).novas.map((c) => c.id);
  assert.ok(ids.includes('primeiro-checkup') && ids.includes('subiu-nivel'));
});

test('juntar dois aparelhos: check-ups somados sem repetir e conquista com a data mais antiga', () => {
  let a = P.novoProgresso(); let b = P.novoProgresso();
  const ck = C.registrarCheckup(a.carreira, [{ area: 'sql', acertou: true }], '2026-12-01');
  a = { ...a, carreira: { ...ck, conquistas: { 'primeiro-checkup': '2026-12-01' } } };
  b = { ...b, carreira: { checkups: [...ck.checkups, { dia: '2026-12-02', areas: { git: { acertos: 1, total: 1, nivel: 2 } } }], conquistas: { 'primeiro-checkup': '2026-12-02' } } };
  const m = P.mesclar(a, b);
  assert.equal(m.carreira.checkups.length, 2);
  assert.equal(m.carreira.conquistas['primeiro-checkup'], '2026-12-01');
});

test('missão do dia marca a lição feita hoje, revisões zeradas e 50 de XP', () => {
  let p = P.novoProgresso();
  const antes = C.missaoDoDia({ p, hoje: HOJE, proxima: 'l1', revisar: ['l1:0'] });
  assert.deepEqual(antes.map((m) => m.feito), [false, false, false]);
  p = P.concluirLicao(P.ganharXp(p, 50, HOJE), 'l1', 60, HOJE);
  const depois = C.missaoDoDia({ p, hoje: HOJE, proxima: 'l1', revisar: [] });
  assert.deepEqual(depois.map((m) => m.feito), [true, true, true]);
});
