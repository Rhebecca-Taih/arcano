(async () => {
  const log = [];
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const enviar = (rota, texto) => fetch(rota, { method: 'POST', body: texto }).catch(() => {});
  const ok = (cond, nome) => { const l = (cond ? 'OK    ' : 'FALHA ') + nome; log.push(l); enviar('/progresso', l); };
  window.addEventListener('error', (e) => log.push('ERRO JS ' + e.message));
  window.addEventListener('unhandledrejection', (e) => log.push('ERRO JS ' + (e.reason && e.reason.message || e.reason)));

  async function ate(cond, ms = 20000) {
    const fim = Date.now() + ms;
    while (Date.now() < fim) { const v = cond(); if (v) return v; await espera(80); }
    return null;
  }
  const botoes = () => [...document.querySelectorAll('button')];
  async function clicar(texto, ms = 8000) {
    const b = await ate(() => botoes().find((x) => !x.disabled && x.textContent.trim().includes(texto)), ms);
    if (!b) throw new Error(`botão não encontrado: ${texto}`);
    b.click();
    await espera(120);
  }
  async function clicarExato(seletor, texto) {
    const b = await ate(() => [...document.querySelectorAll(seletor)].find((x) => !x.disabled && x.textContent.trim().replace(/^[A-D]/, '') === texto));
    if (!b) throw new Error(`opção não encontrada: ${texto}`);
    b.click();
    await espera(120);
  }
  function escrever(el, valor) {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, valor);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  const semRolagemLateral = () => document.documentElement.scrollWidth <= window.innerWidth;
  const texto = () => document.body.textContent;

  try {
    await ate(() => document.querySelector('.hero-card'));
    ok(texto().includes('Algoritmo: pensar passo a passo'), 'início sugere a primeira lição');
    ok(semRolagemLateral(), 'início sem rolagem lateral (390 px)');

    await clicar('Começar');
    await ate(() => document.querySelector('.learn-main'));
    ok(!!document.querySelector('.learn-main .analogia') && texto().includes('No seu dia a dia') && texto().includes('Pontos-chave'), 'estudo: ideia, analogia, dia a dia e pontos-chave');
    ok(document.querySelectorAll('.duo-ex .code-card.roda').length === 2 && texto().includes('Erros comuns'), 'estudo: Python e C# lado a lado, rodáveis, com erros comuns');
    ok(await ate(() => document.querySelector('.wg-host .wg-top')), 'estudo: visual interativo do Career-OS montado');
    ok(document.querySelectorAll('.topic-list li').length === 7, 'estudo: lista lateral com as lições da fase');
    document.querySelector('.duo-ex .code-run').click();
    ok(await ate(() => document.querySelector('.ex-saida')?.textContent.includes('7.0'), 60000), 'estudo: exemplo Python roda e mostra 7.0');
    const opQuiz = await ate(() => document.querySelectorAll('.lq .quiz-opt')[1]);
    opQuiz.click(); await espera(100);
    ok(!!document.querySelector('.lq .quiz-opt.correct') && !!document.querySelector('.lq-fb.ok'), 'estudo: teste rápido responde');
    ok(semRolagemLateral(), 'estudo sem rolagem lateral');
    await clicar('Praticar');

    for (const linha of ['preco = 50', 'desconto = preco * 0.1', 'final = preco - desconto', 'print(final)']) {
      const b = [...document.querySelectorAll('.cod-linha')].find((x) => x.textContent === linha && !x.disabled);
      b.click(); await espera(60);
    }
    await clicar('Conferir');
    ok(!!document.querySelector('.retorno.ok'), 'ordenar: ordem certa aceita');
    await clicar('Próximo');

    await clicarExato('.op', '7.0');
    ok(!!document.querySelector('.retorno.ok'), 'prever (Python): 7.0');
    await clicar('Próximo');
    await clicarExato('.op', '7.0');
    ok(!!document.querySelector('.retorno.mal') && !!document.querySelector('.op.ok'), 'prever (C#): erro marcado e certa destacada');
    await clicar('Próximo');

    document.querySelectorAll('.cod-linha')[2].click(); await espera(100);
    ok(!!document.querySelector('.retorno.mal'), 'localizar o erro: linha errada detectada');
    await clicar('Próximo');

    escrever(document.querySelector('textarea[data-codigo]'), 'def media(a, b):\n    return (a + b) / 2\n\nprint(media(8, 6))');
    await clicar('Testar');
    await ate(() => document.querySelector('.retorno'), 60000);
    ok(document.querySelectorAll('.teste.ok').length === 3, 'código Python: 3 de 3 testes passam');
    ok(document.querySelector('.console').textContent.includes('7.0'), 'código Python: saída do print aparece');
    await clicar('Próximo');

    escrever(document.querySelector('textarea[data-codigo]'), 'int numero = 7\nConsole.WriteLine(numero * 3);');
    await clicar('Rodar');
    const cartaoCs = await ate(() => document.querySelector('.erro-card'), 90000);
    ok(cartaoCs && /CS100[23]/.test(cartaoCs.textContent) && cartaoCs.textContent.includes('Tradução'), 'código C#: erro em inglês com tradução');
    escrever(document.querySelector('textarea[data-codigo]'), 'int numero = 7;\nConsole.WriteLine(numero * 3);');
    await clicar('Testar');
    await ate(() => document.querySelector('.retorno'), 60000);
    ok(!!document.querySelector('.retorno.ok'), 'código C#: saída 21 confere');
    await clicar('Ver resultado');
    ok(texto().includes('67%'), 'resultado: 4 de 6 = 67%');
    await clicar('Concluir');
    ok(await ate(() => document.querySelector('.learn-main')), 'depois da prática, volta para a página de estudo');
    document.querySelector('.voltar').click(); await espera(150);

    await ate(() => document.querySelector('.hero-card'));
    ok(document.querySelector('.hero-card').textContent.includes('Algoritmo') && document.querySelector('.hero-card').textContent.includes('Continuar'), 'abaixo de 70% a lição não conclui e continua sugerida');
    ok(/1\s*\n?\s*dias seguidos/.test(texto()) || document.querySelector('.chama-cos').textContent.includes('1'), 'sequência começa em 1');

    await clicar('Trilha');
    await clicar('Condicionais');
    await ate(() => document.querySelector('.learn-main'));
    await clicar('Praticar');
    await clicarExato('.op', 'ainda não');
    await clicar('Próximo');
    document.querySelector('input.lacuna').focus();
    const tecla = [...document.querySelectorAll('.teclas button')].find((b) => b.textContent === '>=');
    tecla.click(); await espera(100);
    ok(document.querySelector('input.lacuna').value === '>=', 'lacuna: tecla >= preenche');
    await clicar('Conferir');
    ok(!!document.querySelector('.retorno.ok'), 'lacuna: resposta certa');
    document.querySelector('.voltar').click(); await espera(150);
    ok(!!document.querySelector('.learn-main'), 'voltar da prática leva ao estudo da lição');
    document.querySelector('.voltar').click(); await espera(150);

    // Fases de estudo: SQL roda no banco de exemplo, JavaScript roda isolado, tópico marca e agenda revisão
    await clicar('Trilha');
    (await ate(() => document.querySelector('[aria-label="Abrir material: SELECT, WHERE e ORDER BY"]'))).click();
    await ate(() => document.querySelector('.learn-main .code-run'));
    ok(texto().includes('Tópico 2 de 10') && !!document.querySelector('.md-tabela, .learn-sec ul'), 'tópico SQL abre com o material');
    document.querySelector('.learn-main .code-run').click();
    ok(await ate(() => document.querySelector('.ex-saida')?.textContent.includes('Show'), 60000), 'SQL: consulta roda no banco de exemplo do Planejador');
    document.querySelector('.learn-foot input[type=checkbox]').click(); await espera(200);
    ok(document.querySelector('.learn-foot .check-row.done') && texto().includes('Próxima revisão'), 'tópico marcado com XP e revisão agendada');
    await clicar('Próximo →');
    ok(await ate(() => texto().includes('Tópico 3 de 10')), 'navegação entre tópicos');
    document.querySelector('.voltar').click(); await espera(150);
    await clicar('Trilha');
    (await ate(() => document.querySelector('[aria-label="Abrir material: Arrays: map, filter, find e reduce"]'))).click();
    await ate(() => document.querySelector('.learn-main .code-run'));
    document.querySelector('.learn-main .code-run').click();
    ok(await ate(() => document.querySelector('.ex-saida')?.textContent.includes('Estágio em Python'), 20000), 'JavaScript: exemplo roda isolado e mostra o console');
    document.querySelector('.voltar').click(); await espera(150);
    await clicar('Trilha');
    (await ate(() => document.querySelector('[aria-label="Abrir material: Modelo mental do Git: commits, branches e HEAD"]'))).click();
    ok(await ate(() => texto().includes('working directory') && document.querySelector('.wg-host .wg-top')), 'Git: lição do Career-OS carrega com o visual');
    document.querySelector('.voltar').click(); await espera(150);

    // Missão do dia: plano do dia, tarefa marca e desmarca com XP, Pomodoro inicia e pausa
    await clicar('Missão do dia');
    ok(await ate(() => document.querySelector('.mission-card .mission-title') && document.querySelector('#focusCard')), 'Missão: plano do dia e Pomodoro aparecem');
    const tarefa = () => document.querySelector('.mission-card .check-row input');
    tarefa().click(); await espera(200);
    ok(document.querySelector('.mission-card .check-row.done') && texto().includes('1/3'), 'Missão: tarefa marcada conta no progresso do dia');
    tarefa().click(); await espera(200);
    ok(!document.querySelector('.mission-card .check-row.done'), 'Missão: tarefa desmarca');
    const timer = () => document.querySelector('.timer').textContent;
    document.querySelector('.timer-actions .btn-primary').click();
    ok(await ate(() => timer() !== '25:00', 4000) && document.title.includes('Foco'), 'Pomodoro: conta e mostra o tempo no título da aba');
    document.querySelector('.timer-actions .btn-primary').click(); await espera(1300);
    const parado = timer(); await espera(1300);
    ok(timer() === parado && !document.title.includes('Foco'), 'Pomodoro: pausa para de contar');
    document.querySelector('[aria-label="Reiniciar timer"]').click(); await espera(150);
    ok(timer() === '25:00', 'Pomodoro: reiniciar volta a 25:00');
    ok(semRolagemLateral(), 'Missão sem rolagem lateral');

    await clicar('Treino');
    escrever(document.querySelector('textarea[data-codigo]'), 'n = input()\nprint(int(n) * 2)');
    await clicar('+ entrada');
    escrever(document.querySelector('.entrada textarea'), '21');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.console').textContent.trim() === '42', 30000), 'treino Python: input() recebe a entrada');

    escrever(document.querySelector('textarea[data-codigo]'), 'import asyncio\n\nasync def dobro(n):\n    await asyncio.sleep(0.01)\n    return n * 2\n\nasync def main():\n    print(await asyncio.gather(dobro(1), dobro(2)))\n\nasyncio.run(main())');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.console')?.textContent.trim() === '[2, 4]', 30000), 'treino Python: asyncio.run funciona no navegador');

    escrever(document.querySelector('textarea[data-codigo]'), 'import sqlite3\nbanco = sqlite3.connect(":memory:")\nbanco.execute("CREATE TABLE t (n INTEGER)")\nbanco.executemany("INSERT INTO t VALUES (?)", [(3,), (4,)])\nprint(banco.execute("SELECT SUM(n) FROM t").fetchone()[0])');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.console')?.textContent.trim() === '7', 60000), 'treino Python: sqlite3 carrega e roda no navegador');

    escrever(document.querySelector('textarea[data-codigo]'), 'while True:\n    pass');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.erro-card')?.textContent.includes('Tempo esgotado'), 20000), 'treino Python: laço infinito é interrompido e explicado');
    escrever(document.querySelector('textarea[data-codigo]'), 'print("de volta")');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.console').textContent.includes('de volta'), 60000), 'treino Python: volta a funcionar depois do laço infinito');

    escrever(document.querySelector('textarea[data-codigo]'), 'print(nome_que_nao_existe)');
    await clicar('Rodar');
    const cartaoPy = await ate(() => document.querySelector('.erro-card'), 20000);
    ok(cartaoPy && cartaoPy.textContent.includes("NameError: name 'nome_que_nao_existe' is not defined") && cartaoPy.textContent.includes('o nome "nome_que_nao_existe" não está definido'), 'erro Python: inglês original + tradução com o nome');
    await clicar('Ver este erro nas Dicas');
    ok(await ate(() => document.querySelector('.erro-card.realce')?.textContent.includes('NameError')), 'link leva ao erro realçado na aba Dicas');
    ok(semRolagemLateral(), 'Dicas sem rolagem lateral');

    await clicar('Treino');
    await clicar('C#');
    escrever(document.querySelector('textarea[data-codigo]'), 'var s = Console.ReadLine();\nConsole.WriteLine(s + "!");');
    await clicar('+ entrada');
    escrever(document.querySelector('.entrada textarea'), 'oi');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.console').textContent.trim() === 'oi!', 60000), 'treino C#: Console.ReadLine recebe a entrada');
    escrever(document.querySelector('textarea[data-codigo]'), 'int n = 0;\nwhile (true) { n++; }');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.erro-card')?.textContent.includes('Tempo esgotado'), 30000), 'treino C#: laço infinito é interrompido e explicado');
    escrever(document.querySelector('textarea[data-codigo]'), 'int[] v = new int[2];\nConsole.WriteLine(v[5]);');
    await clicar('Rodar');
    ok(await ate(() => document.querySelector('.erro-card')?.textContent.includes('Index was outside the bounds of the array'), 30000), 'erro C# em execução: mensagem inglesa real + tradução');

    await clicar('Progresso');
    ok(texto().includes('Exportar') && texto().includes('Importar') && texto().includes('Últimos 14 dias'), 'progresso: exportar, importar e últimos dias');
    ok(semRolagemLateral(), 'progresso sem rolagem lateral');
    ok(texto().includes('Sincronizar entre aparelhos') && !!document.querySelector('input[type="email"]') && !!document.querySelector('input[type="password"]'), 'progresso: entrada para sincronizar com a conta do planejador');
    const salvo = JSON.parse(localStorage.getItem('arcano-progresso'));
    ok(salvo && salvo.xp >= 40 && Object.keys(salvo.revisao).length >= 2 && salvo.licoes.algoritmo, 'progresso gravado no aparelho (XP, revisão, lição)');

    await clicar('Flashcards');
    await ate(() => document.querySelector('.fc-deck'), 20000);
    ok(texto().includes('Inglês essencial') && texto().includes('Inglês das mensagens de erro') && texto().includes('Importar do Anki'), 'flashcards: baralhos prontos e importação do Anki');
    ok(semRolagemLateral(), 'flashcards sem rolagem lateral');
    [...document.querySelectorAll('[data-action="fc-study"]')].find((b) => b.dataset.deck === 'b:erros').click();
    ok(await ate(() => document.querySelector('#fcCard')?.shadowRoot?.textContent.includes('Error'), 15000), 'flashcards: carta do baralho de erros aparece');
    await espera(200);
    document.querySelector('[data-action="fc-show"]').click();
    const bom = await ate(() => document.querySelector('[data-action="fc-grade"][data-g="3"]'));
    ok(!!bom && document.querySelector('#fcCard').shadowRoot.textContent.includes('Erro'), 'flashcards: resposta mostra a tradução');
    const xpAntes = JSON.parse(localStorage.getItem('arcano-progresso')).xp;
    bom.click();
    await espera(500);
    const fl = JSON.parse(localStorage.getItem('arcano-progresso'));
    ok(fl.flash && fl.flash.total === 1 && Object.keys(fl.flash.c).some((k) => k.startsWith('b:erros:')) && fl.xp === xpAntes + 2, 'flashcards: avaliar grava a carta no progresso e dá XP');
    document.querySelector('[data-action="fc-exit"]').click();
    ok(!!(await ate(() => document.querySelector('.fc-deck'))), 'flashcards: sair volta aos baralhos');
    document.querySelector('[data-action="fc-settings"]').click();
    ok(!!(await ate(() => !document.getElementById('modal').hidden && document.getElementById('fcNew'))), 'flashcards: opções do baralho abrem');
    document.querySelector('#modal [data-action="close-modal"]').click();
    await espera(400);
    const apkg = new File([await (await fetch('/__dados/teste.apkg')).blob()], 'teste.apkg');
    const dt = new DataTransfer();
    dt.items.add(apkg);
    document.querySelector('.fc-drop').dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
    ok(!!(await ate(() => [...document.querySelectorAll('.fc-deck')].find((d) => d.textContent.includes('Teste Arcano Anki') && d.textContent.includes('4 novas')), 40000)), 'flashcards: importa um .apkg real do Anki (4 cartas)');
    [...document.querySelectorAll('.fc-deck')].find((d) => d.textContent.includes('Teste Arcano Anki')).querySelector('[data-action="fc-study"]').click();
    ok(!!(await ate(() => /loop|variable|function|deploy/.test(document.querySelector('#fcCard')?.shadowRoot?.textContent || ''), 15000)), 'flashcards: carta do Anki aparece com o modelo do baralho');
    await espera(200);
    document.querySelector('[data-action="fc-show"]').click();
    ok(!!(await ate(() => /laço|variável|função|publicar/.test(document.querySelector('#fcCard')?.shadowRoot?.textContent || ''))), 'flashcards: verso da carta do Anki');
    document.querySelector('[data-action="fc-exit"]').click();
    await espera(300);

    const { LICOES } = await import('/__conteudo/trilha.js');
    const moldura = document.querySelector('iframe[title="C#"]');
    let n = 9000;
    const csharp = (codigo) => new Promise((resolver) => {
      const id = ++n;
      const ouvir = (e) => { if (e.data?.arcano === 'csharp' && e.data.id === id) { window.removeEventListener('message', ouvir); resolver(e.data.resultado || { erros: [e.data.falha] }); } };
      window.addEventListener('message', ouvir);
      moldura.contentWindow.postMessage({ arcano: 'csharp-pedido', id, codigo, entrada: '' }, location.origin);
    });
    const linhas = (s) => s.replace(/\r/g, '').trim().split('\n').join(', ');
    for (const l of Object.values(LICOES)) {
      if (l.cs && !l.csIlustrativo) {
        const r = await csharp(l.cs);
        ok(r.compilou && !r.excecao, `conteúdo C#: exemplo de ${l.id} compila e roda`);
      }
      for (const [i, ex] of l.exercicios.entries()) {
        if (ex.linguagem !== 'csharp' || ex.ilustrativo) continue;
        if (ex.tipo === 'codigo') {
          const s = await csharp(ex.solucao);
          ok(s.compilou && linhas(s.saida) === linhas(ex.saida), `conteúdo C#: solução de ${l.id}:${i} dá "${linhas(ex.saida)}"`);
        } else if (ex.tipo === 'prever') {
          const s = await csharp(ex.codigo);
          ok(s.compilou && linhas(s.saida) === (ex.confere ?? ex.opcoes[ex.certa]), `conteúdo C#: prever ${l.id}:${i} mostra "${ex.confere ?? ex.opcoes[ex.certa]}"`);
        } else if (ex.tipo === 'erro') {
          const s = await csharp(ex.codigo);
          const linha = (s.erros?.[0] || '').match(/line (\d+)/);
          ok(!s.compilou && linha && +linha[1] === ex.certa + 1, `conteúdo C#: localizar o erro ${l.id}:${i} na linha ${ex.certa + 1}`);
        } else if (ex.tipo === 'lacuna') {
          const preenchido = ex.codigo.replace(/\[\[(\d)\]\]/g, (_, k) => ex.respostas[k - 1][0]);
          const s = await csharp(ex.compila ? ex.compila.replace('{{codigo}}', preenchido) : preenchido + '\nConsole.WriteLine("ok");');
          ok(s.compilou, `conteúdo C#: lacuna ${l.id}:${i} com a resposta compila`);
        } else if (ex.tipo === 'ordenar') {
          const s = await csharp(ex.linhas.join('\n'));
          ok(s.compilou && (!ex.saida || linhas(s.saida) === linhas(ex.saida)), `conteúdo C#: ordenar ${l.id}:${i} compila`);
        }
      }
      for (const [i, ex] of l.exercicios.entries()) {
        if (ex.tipo !== 'traduzir' || ex.alvo !== 'csharp' || ex.ilustrativo) continue;
        const s = await csharp(ex.compila ?? ex.opcoes[ex.certa]);
        ok(s.compilou, `conteúdo C#: tradução certa ${l.id}:${i} compila`);
      }
    }
  } catch (e) {
    log.push('FALHA ' + e.message);
  }
  enviar('/resultado', log.join('\n'));
})();
