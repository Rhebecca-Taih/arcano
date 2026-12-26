import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mesclarFlash } from '../src/cos/flashPonte.js';
import { mesclar, novoProgresso, validar } from '../src/progresso.js';

test('flashcards: por carta vale a que tem mais revisões', () => {
  const a = { c: { 'b:core:the': [2, 20000, 3, 2500, 4, 0, 0], 'b:core:be': [1, 0, 0, 2500, 1, 0, 0] }, log: { '2026-12-03': 10 }, total: 5, cfg: { 'b:core': { n: 20 } } };
  const b = { c: { 'b:core:the': [2, 20005, 6, 2500, 5, 0, 0], 'b:erros:x': [1, 0, 0, 2500, 1, 0, 0] }, log: { '2026-12-03': 4, '2026-12-04': 7 }, total: 8 };
  const m = mesclarFlash(a, b);
  assert.equal(m.c['b:core:the'][4], 5);
  assert.ok(m.c['b:core:be'] && m.c['b:erros:x']);
  assert.deepEqual(m.log, { '2026-12-03': 10, '2026-12-04': 7 });
  assert.equal(m.total, 8);
  assert.equal(m.cfg['b:core'].n, 20);
});

test('flashcards: lado vazio não apaga o outro', () => {
  const a = { c: { k: [2, 1, 1, 2500, 3, 0, 0] }, total: 3 };
  assert.deepEqual(mesclarFlash(a, {}), a);
  assert.deepEqual(mesclarFlash(undefined, a), a);
});

test('progresso: flash entra no progresso novo, na validação e na mescla', () => {
  assert.deepEqual(novoProgresso().flash, {});
  const v = validar({ ...novoProgresso(), flash: { total: 2, c: {} } });
  assert.equal(v.flash.total, 2);
  const antigo = validar({ ...novoProgresso(), flash: undefined });
  assert.deepEqual(antigo.flash, {});
  const m = mesclar({ ...novoProgresso(), flash: { total: 1, c: {} } }, { ...novoProgresso(), flash: { total: 9, c: {} } });
  assert.equal(m.flash.total, 9);
});
