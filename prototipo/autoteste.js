(async () => {
  const log = [];
  const out = document.createElement('pre');
  out.id = 'autoteste';
  document.body.appendChild(out);
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const clicar = async (sel) => { const b = document.querySelector(sel); if (!b) throw new Error('não achou ' + sel); b.click(); await espera(50); };
  const ok = (cond, nome) => log.push((cond ? 'OK   ' : 'FALHA') + ' ' + nome);
  window.onerror = (m) => log.push('ERRO JS ' + m);
  try {
    localStorage.clear();
    P.xp = 0; P.revisar = []; P.feitas = {};
    const exs = LICOES.condicionais.exercicios;

    await clicar('[data-licao="condicionais"]');
    ok(document.querySelector('.analogia'), 'passo Ideia');
    await clicar('[data-passo="1"]');
    ok(document.querySelectorAll('.quadro').length === 2, 'passo Lado a lado com Python e C#');
    await clicar('[data-passo="2"]');

    await clicar(`[data-op="${exs[0].certa}"]`);
    ok(document.querySelector('.retorno.ok'), 'prever a saída: certa');
    await clicar('[data-proximo]');

    document.querySelector('[data-lacuna="0"]').focus();
    await clicar('[data-tecla=">="]');
    ok(document.querySelector('[data-lacuna="0"]').value === '>=', 'tecla >= preenche a lacuna');
    document.querySelector('[data-lacuna="0"]').value = '≥';
    ok(normalizar('if x ≥ 6 and y ≠ 2') === 'if x >= 6 and y != 2', 'símbolos ≥ e ≠ viram >= e !=');
    document.querySelector('[data-lacuna="0"]').value = '>';
    await clicar('[data-conferir]');
    ok(document.querySelector('.retorno.mal'), 'lacuna: errada detectada');
    await clicar('[data-proximo]');

    await clicar(`[data-linha="${exs[2].certa}"]`);
    ok(document.querySelector('.retorno.ok'), 'localizar o erro: certa');
    await clicar('[data-proximo]');

    for (let k = 0; k < exs[3].linhas.length; k++) await clicar(`[data-peca="${k}"]`);
    await clicar('[data-conferir]');
    ok(document.querySelector('.retorno.ok'), 'ordenar: certa');
    await clicar('[data-proximo]');

    await clicar('[data-op="2"]');
    ok(document.querySelector('.retorno.mal'), 'traduzir: errada detectada');
    await clicar('[data-proximo]');

    await clicar('[data-dica]');
    ok(document.querySelectorAll('.dica').length === 1, 'dica 1 aparece');
    const ta = document.getElementById('ed-ex');
    ta.value = 'def situacao(nota):\n    if nota >= 6:\n        return "aprovada"\n    elif nota >= 4:\n        return "recuperação"\n    return "reprovada"\nprint(situacao(7))';
    ta.dispatchEvent(new Event('input'));
    await clicar('[data-testar]');
    for (let i = 0; i < 600 && !document.querySelector('.retorno'); i++) await espera(100);
    ok(document.querySelectorAll('.teste.ok').length === 5, 'código: 5/5 testes passam');
    ok(document.getElementById('ed-ex-saida').textContent.includes('aprovada'), 'código: saída do print aparece');
    await clicar('[data-proximo]');

    ok(document.querySelector('.grande').textContent === '67%', 'resultado 4 de 6 = 67%');
    ok(!P.feitas.condicionais, 'abaixo de 70% não conclui');
    ok(P.revisar.length === 2, 'dois erros foram para a revisão');
    ok(P.xp === 40, 'XP 40 (4 acertos)');

    await clicar('[data-licao="condicionais"]');
    ok(L.revisao === false && L.passo === 0, 'refazer sem concluir recomeça do início');
    P.feitas.condicionais = 80; salvar();
    await clicar('[data-ir="trilha"]');
    await clicar('[data-licao="condicionais"]');
    ok(L.revisao && L.ordem.length === 2 && L.passo === 2, 'revisão abre só os 2 errados, direto na prática');

    await clicar('[data-ir="treino"]');
    document.getElementById('ed-treino').value = 'for i in range(3):\n    print(i)';
    await clicar('[data-rodar="ed-treino"]');
    for (let i = 0; i < 100 && !document.getElementById('ed-treino-saida').textContent.includes('2'); i++) await espera(100);
    ok(document.getElementById('ed-treino-saida').textContent.trim() === '0\n1\n2', 'treino roda o código');

    await clicar('[data-ir="dicas"]');
    ok(document.querySelectorAll('.tabela-dicas div').length >= 9 && document.body.textContent.includes('maior ou igual'), 'aba Dicas com os símbolos');
    ok(document.documentElement.scrollWidth <= window.innerWidth, 'Dicas sem rolagem lateral');
    await clicar('[data-ir="progresso"]');
    ok(document.querySelector('[data-exportar]') && document.querySelector('[data-importar]'), 'exportar e importar presentes');
    ok(document.documentElement.scrollWidth <= window.innerWidth, 'sem rolagem lateral');
  } catch (e) { log.push('FALHA ' + e.message); }
  out.textContent = log.join('\n');
})();
