import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../src/progresso.js';

const HOJE = '2026-11-16';

test('sequência cresce em dias seguidos e volta a 1 depois de um dia sem estudar', () => {
  let p = P.novoProgresso();
  p = P.marcarDia(p, '2026-11-14');
  p = P.marcarDia(p, '2026-11-15');
  assert.equal(p.sequencia, 2);
  p = P.marcarDia(p, '2026-11-15');
  assert.equal(p.sequencia, 2);
  p = P.marcarDia(p, '2026-11-17');
  assert.equal(p.sequencia, 1);
  assert.equal(p.melhorSequencia, 2);
});

test('erro entra na revisão para amanhã; acertos espaçam até sair', () => {
  let p = P.registrarResposta(P.novoProgresso(), 'lacos:2', false, HOJE);
  assert.deepEqual(p.revisao['lacos:2'], { nivel: 0, proxima: '2026-11-17', erros: 1, desde: HOJE });
  assert.deepEqual(P.paraRevisar(p, HOJE), []);
  assert.deepEqual(P.paraRevisar(p, '2026-11-17'), ['lacos:2']);
  p = P.registrarResposta(p, 'lacos:2', true, '2026-11-17');
  assert.equal(p.revisao['lacos:2'].proxima, '2026-11-19');
  for (let i = 0; i < 4; i++) p = P.registrarResposta(p, 'lacos:2', true, '2026-12-01');
  assert.equal(p.revisao['lacos:2'], undefined);
});

test('acerto dá 10 XP e registra no dia; erro não dá XP', () => {
  let p = P.registrarResposta(P.novoProgresso(), 'a:0', true, HOJE);
  p = P.registrarResposta(p, 'a:1', false, HOJE);
  assert.equal(p.xp, 10);
  assert.equal(p.dias[HOJE], 10);
});

test('lição conclui com 70% e o bônus de 30 XP vem só na primeira vez', () => {
  let p = P.concluirLicao(P.novoProgresso(), 'funcoes', 50, HOJE);
  assert.equal(p.licoes.funcoes.feita, false);
  assert.equal(p.xp, 0);
  p = P.concluirLicao(p, 'funcoes', 80, HOJE);
  assert.equal(p.licoes.funcoes.feita, true);
  assert.equal(p.xp, 30);
  p = P.concluirLicao(p, 'funcoes', 60, HOJE);
  assert.equal(p.licoes.funcoes.feita, true);
  assert.equal(p.licoes.funcoes.melhor, 80);
  assert.equal(p.xp, 30);
});

test('exportar e importar devolvem o mesmo progresso; arquivo estranho é recusado', () => {
  let p = P.registrarResposta(P.novoProgresso(), 'x:1', false, HOJE);
  p = P.concluirLicao(p, 'algoritmo', 100, HOJE);
  const volta = P.importar(P.exportar(p, new Date('2026-11-16T10:00:00Z')));
  assert.deepEqual(volta, p);
  assert.equal(P.importar('{"versao":1}'), null);
  assert.equal(P.importar('não é json'), null);
});

test('armazenamento quebrado ou vazio não derruba o app', () => {
  const quebrado = { getItem() { throw new Error('bloqueado'); }, setItem() { throw new Error('bloqueado'); } };
  assert.deepEqual(P.ler(quebrado), P.novoProgresso());
  assert.doesNotThrow(() => P.gravar(quebrado, P.novoProgresso()));
  assert.deepEqual(P.ler({ getItem: () => '{"lixo":true}' }), P.novoProgresso());
});

test('mesclar: progresso de dois aparelhos se junta sem perder nada', () => {
  let pc = P.novoProgresso();
  pc = P.registrarResposta(pc, 'lacos:1', false, '2026-11-15');
  pc = P.concluirLicao(pc, 'algoritmo', 80, '2026-11-15');
  pc = { ...pc, atualizadoEm: 100, treino: { ...pc.treino, python: 'print("pc")' } };
  let cel = P.novoProgresso();
  cel = P.registrarResposta(cel, 'funcoes:2', false, '2026-11-16');
  cel = P.concluirLicao(cel, 'algoritmo', 60, '2026-11-16');
  cel = P.registrarResposta(cel, 'variaveis:0', true, '2026-11-16');
  cel = { ...cel, atualizadoEm: 200, treino: { ...cel.treino, python: 'print("celular")' } };

  const junto = P.mesclar(pc, cel);
  assert.deepEqual(Object.keys(junto.revisao).sort(), ['funcoes:2', 'lacos:1']);
  assert.deepEqual(junto.licoes.algoritmo, { melhor: 80, feita: true, ultimaVez: '2026-11-16' });
  assert.equal(junto.xp, 40);
  assert.equal(junto.ultimoDia, '2026-11-16');
  assert.equal(junto.treino.python, 'print("celular")');
  assert.deepEqual(P.mesclar(cel, pc), { ...junto, treino: junto.treino });
  assert.deepEqual(P.mesclar(junto, junto), junto);
});

test('mesclar: exercício dominado num aparelho não volta pela revisão antiga do outro', () => {
  let a = P.registrarResposta(P.novoProgresso(), 'x:0', false, '2026-11-01');
  const b = a;
  for (const dia of ['2026-11-02', '2026-11-04', '2026-11-08', '2026-11-16', '2026-12-02']) a = P.registrarResposta(a, 'x:0', true, dia);
  assert.equal(a.revisao['x:0'], undefined);
  assert.equal(P.mesclar(a, b).revisao['x:0'], undefined);
  const errouDepois = P.registrarResposta(b, 'x:0', false, '2026-12-05');
  assert.ok(P.mesclar(a, errouDepois).revisao['x:0'], 'erro mais novo que o domínio volta para a revisão');
});

test('desafio do dia é o mesmo o dia todo', () => {
  const lista = ['a', 'b', 'c'];
  assert.equal(P.desafioDoDia(lista, HOJE), P.desafioDoDia(lista, HOJE));
});
