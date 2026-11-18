import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ACOES, ORIGENS, PAPEL, limpar, montarPrompt } from '../ponte/prompts.mjs';

test('a ponte só aceita o Arcano publicado e o servidor local', () => {
  assert.ok(ORIGENS.includes('https://arcano.bheccstaih.workers.dev'));
  assert.ok(ORIGENS.every((o) => o.startsWith('https://arcano.') || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o)));
});

test('o papel do professor segue a regra de ensinar sem revelar e mantém o erro em inglês', () => {
  assert.match(PAPEL, /nunca entregue o código da solução/);
  assert.match(PAPEL, /texto original em inglês/);
});

test('cada ação monta um pedido com os dados recebidos', () => {
  const dados = { titulo: 'Recursão', parte: 'Lógica', nivel: 'Intermediário', ideia: '<p>Uma <strong>função</strong> que chama a si mesma.</p>', analogia: 'Bonecas russas', linguagens: 'Python e C#', pergunta: 'Qual é o caso base?', linguagem: 'Python', enunciado: 'Escreva <code>f(n)</code>', codigo: 'def f(n):\n    return f(n)', resultado: 'Erro: RecursionError', lista: '- Recursão · Prever a saída', feitas: 'Algoritmo; Variáveis' };
  for (const acao of ACOES) {
    const texto = montarPrompt(acao, dados);
    assert.ok(texto.length > 50, acao);
    assert.ok(!/<[a-z]+>/i.test(texto), `${acao}: HTML não foi limpo`);
  }
  assert.match(montarPrompt('perguntar', dados), /Qual é o caso base\?/);
  assert.match(montarPrompt('dica-codigo', dados), /def f\(n\):/);
  assert.match(montarPrompt('explicar', dados), /Uma função que chama a si mesma/);
});

test('ação desconhecida é recusada e textos enormes são cortados', () => {
  assert.throws(() => montarPrompt('apagar-tudo', {}), /ação desconhecida/);
  assert.equal(limpar('x'.repeat(10000)).length, 4000);
  assert.equal(limpar('<b>a</b> &lt;= b'), 'a <= b');
});
