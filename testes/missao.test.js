import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLANOS_DIA } from '../src/conteudo/missao.js';
import { MODOS, formatar } from '../src/cos/pomodoro.js';
import { alternarMissao, concluirPomodoro, mesclar, novoProgresso, salvarNota, validar, XP_DESAFIO_DIA, XP_EXTRA_DIA, XP_POMODORO, XP_TAREFA_DIA, MINUTOS_FOCO } from '../src/progresso.js';

const HOJE = '2026-12-16';

test('cada dia da semana tem plano completo na Missão', () => {
  assert.equal(PLANOS_DIA.length, 7);
  PLANOS_DIA.forEach((d, i) => {
    assert.ok(d.tema && d.instrucao && d.desafio && d.extra, `dia ${i}: campos`);
    assert.equal(d.tarefas.length, 3, `dia ${i}: três tarefas`);
  });
});

test('marcar e desmarcar tarefa, desafio e extra soma e devolve o XP', () => {
  let p = novoProgresso();
  p = alternarMissao(p, HOJE, 0);
  assert.equal(p.xp, XP_TAREFA_DIA);
  assert.deepEqual(p.diario[HOJE].t, [true]);
  p = alternarMissao(p, HOJE, 'desafio');
  p = alternarMissao(p, HOJE, 'extra');
  assert.equal(p.xp, XP_TAREFA_DIA + XP_DESAFIO_DIA + XP_EXTRA_DIA);
  assert.equal(p.dias[HOJE], p.xp);
  assert.equal(p.ultimoDia, HOJE, 'conta para a sequência');
  p = alternarMissao(p, HOJE, 'desafio');
  p = alternarMissao(p, HOJE, 0);
  assert.equal(p.xp, XP_EXTRA_DIA);
  assert.equal(p.dias[HOJE], XP_EXTRA_DIA);
  assert.equal(p.diario[HOJE].desafio, false);
  assert.equal(p.diario[HOJE].t[0], false);
});

test('Pomodoro concluído soma sessão do dia, minutos da fase e XP', () => {
  let p = concluirPomodoro(novoProgresso(), HOJE, 'sql');
  p = concluirPomodoro(p, HOJE, 'sql');
  assert.equal(p.pomodoros[HOJE], 2);
  assert.equal(p.foco.sql, 2 * MINUTOS_FOCO);
  assert.equal(p.xp, 2 * XP_POMODORO);
  assert.equal(MODOS.foco.min, MINUTOS_FOCO);
  assert.equal(formatar(25 * 60), '25:00');
  assert.equal(formatar(65), '01:05');
});

test('Missão, notas e foco sobrevivem a validar e mesclar entre aparelhos', () => {
  const antigo = { ...novoProgresso() };
  for (const k of ['diario', 'notas', 'pomodoros', 'foco']) delete antigo[k];
  const v = validar(antigo);
  for (const k of ['diario', 'notas', 'pomodoros', 'foco']) assert.deepEqual(v[k], {}, k);

  let a = alternarMissao(novoProgresso(), HOJE, 0);
  a = salvarNota(concluirPomodoro(a, HOJE, 'git'), HOJE, 'curta');
  let b = alternarMissao(novoProgresso(), HOJE, 2);
  b = alternarMissao(b, HOJE, 'extra');
  b = salvarNota(concluirPomodoro(concluirPomodoro(b, HOJE, 'git'), HOJE, 'sql'), HOJE, 'nota mais longa');
  const m = mesclar(a, b);
  assert.deepEqual(m.diario[HOJE], { t: [true, false, true], desafio: false, extra: true });
  assert.equal(m.notas[HOJE], 'nota mais longa');
  assert.equal(m.pomodoros[HOJE], 2, 'maior contagem do dia');
  assert.deepEqual(m.foco, { git: MINUTOS_FOCO, sql: MINUTOS_FOCO });
});
