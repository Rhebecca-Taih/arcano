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
    await ate(() => document.querySelector('.hero'));
    ok(texto().includes('Algoritmo: pensar passo a passo'), 'início sugere a primeira lição');
    ok(semRolagemLateral(), 'início sem rolagem lateral (390 px)');

    await clicar('Começar');
    ok(!!document.querySelector('.analogia'), 'lição: passo Ideia com analogia');
    await clicar('Ver no código');
    ok(document.querySelectorAll('.quadro').length === 2 && texto().includes('Erros comuns'), 'lição: Python e C# lado a lado, com erros comuns');
    ok(semRolagemLateral(), 'lado a lado sem rolagem lateral');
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

    await ate(() => document.querySelector('.hero'));
    ok(document.querySelector('.hero').textContent.includes('Algoritmo') && document.querySelector('.hero').textContent.includes('Continuar'), 'abaixo de 70% a lição não conclui e continua sugerida');
    ok(/1\s*\n?\s*dias seguidos/.test(texto()) || document.querySelector('.chama').textContent.includes('1'), 'sequência começa em 1');

    await clicar('Trilha');
    await clicar('Condicionais');
    await clicar('Ver no código');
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
