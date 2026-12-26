import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FASES } from '../src/cos/roteiro.js';
import { ORDEM } from '../src/conteudo/trilha.js';
import { ESTUDO_LICOES, MATERIAL } from '../src/conteudo/estudo/index.js';
import { md } from '../src/cos/md.js';
import { alternarEstudo, mesclar, novoProgresso, revisarTopico, topicosParaRevisar, validar } from '../src/progresso.js';

const widgets = readFileSync(new URL('../public/cos/js/widgets.js', import.meta.url), 'utf8');
const TIPOS = new Set([...widgets.matchAll(/W\.(\w+) = /g)].map((m) => m[1]));
const quizOk = (q, onde) => {
  assert.ok(q && q.q && Array.isArray(q.o) && q.o.length >= 2, onde + ': quiz');
  assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length, onde + ': resposta fora das opções');
  assert.ok(q.e, onde + ': explicação do quiz');
};
const vizOk = (v, onde) => (Array.isArray(v) ? v : v ? [v] : []).forEach((x) => assert.ok(TIPOS.has(x.type), `${onde}: visual "${x.type}" não existe`));

test('toda fase de estudo do Arcano tem material para cada tópico', () => {
  for (const f of FASES.filter((x) => MATERIAL[x.id])) {
    assert.equal(MATERIAL[f.id].length, f.itens.length, f.id);
    MATERIAL[f.id].forEach((t, k) => {
      const onde = `${f.id}:${k} (${f.itens[k].nome})`;
      assert.ok(t.d && t.why, onde + ': texto');
      assert.ok(t.key?.length >= 3, onde + ': pontos-chave');
      assert.ok(t.ex?.length >= 1, onde + ': exemplos');
      t.ex.forEach((e) => assert.ok(e.code && e.lang, onde + ': exemplo sem código'));
      quizOk(t.q, onde);
      vizOk(t.viz, onde);
      assert.ok(!/<p>\|/.test(md(t.d)), onde + ': tabela não virou tabela');
    });
  }
});

test('Git usa as 10 lições do Career-OS, na mesma ordem dos tópicos', () => {
  const git = FASES.find((f) => f.id === 'git');
  const fonte = readFileSync(new URL('../public/cos/lessons/git.js', import.meta.url), 'utf8');
  assert.equal(git.itens.length, (fonte.match(/^ {2}\/\* \d+ — /gm) || []).length);
});

test('ordem combinada: Python → Git → SQL → APIs → JavaScript → React', () => {
  const pos = (id) => FASES.findIndex((f) => f.id === id);
  const ordem = ['python-basico', 'git', 'sql', 'apis', 'javascript', 'react'].map(pos);
  assert.ok(ordem.every((x) => x >= 0));
  assert.deepEqual([...ordem].sort((a, b) => a - b), ordem);
});

test('as 50 lições têm dia a dia, pontos-chave e teste rápido', () => {
  assert.equal(ORDEM.length, 50);
  for (const id of ORDEM) {
    const e = ESTUDO_LICOES[id];
    assert.ok(e, id);
    assert.ok(e.why && e.key?.length >= 3, id);
    quizOk(e.q, id);
    vizOk(e.viz, id);
  }
  assert.deepEqual(Object.keys(ESTUDO_LICOES).filter((id) => !ORDEM.includes(id)), []);
});

test('revisão espaçada dos tópicos: 1, 7 e 30 dias', () => {
  let p = alternarEstudo(novoProgresso(), 'sql:0', '2026-12-01');
  assert.deepEqual(p.revEstudo['sql:0'], { etapa: 0, data: '2026-12-02' });
  assert.deepEqual(topicosParaRevisar(p, '2026-12-01'), []);
  assert.deepEqual(topicosParaRevisar(p, '2026-12-02'), [{ topico: 'sql:0', etapa: 0 }]);
  p = revisarTopico(p, 'sql:0', '2026-12-02');
  assert.deepEqual(p.revEstudo['sql:0'], { etapa: 1, data: '2026-12-09' });
  p = revisarTopico(p, 'sql:0', '2026-12-09');
  assert.equal(p.revEstudo['sql:0'].data, '2027-01-08');
  p = revisarTopico(p, 'sql:0', '2027-01-08');
  assert.equal(p.revEstudo['sql:0'], undefined);
  assert.equal(p.xp, 20 + 15);
  const desmarcado = alternarEstudo(alternarEstudo(novoProgresso(), 'git:1', '2026-12-01'), 'git:1', '2026-12-01');
  assert.equal(desmarcado.revEstudo['git:1'], undefined);
});

test('revisões de tópicos entram na validação e na mescla', () => {
  assert.deepEqual(validar({ ...novoProgresso(), revEstudo: undefined }).revEstudo, {});
  const a = { ...novoProgresso(), revEstudo: { 'sql:0': { etapa: 0, data: '2026-12-02' } } };
  const b = { ...novoProgresso(), revEstudo: { 'sql:0': { etapa: 1, data: '2026-12-09' }, 'git:0': { etapa: 0, data: '2026-12-03' } } };
  assert.deepEqual(mesclar(a, b).revEstudo, b.revEstudo);
});
