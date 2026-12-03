// Progresso no Oráculo: finge a ponte (sem tocar na de verdade) e confere o resumo que o app manda.
// Rodado duas vezes: no PC (manda o resumo) e com cara de celular (não procura a ponte).
(() => {
  const PONTE = 'http://127.0.0.1:47321';
  const CELULAR = /Android|iPhone/i.test(navigator.userAgent);
  const pedidos = [];
  const fetchOriginal = window.fetch.bind(window);
  window.fetch = (url, opcoes = {}) => {
    const alvo = String(url);
    if (!alvo.startsWith(PONTE)) return fetchOriginal(url, opcoes);
    pedidos.push({ rota: alvo.slice(PONTE.length), metodo: opcoes.method || 'GET', corpo: opcoes.body });
    return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } }));
  };

  (async () => {
    const log = [];
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    const enviar = (rota, texto) => fetchOriginal(rota, { method: 'POST', body: texto }).catch(() => {});
    const ok = (cond, nome) => { const l = (cond ? 'OK    ' : 'FALHA ') + nome; log.push(l); enviar('/progresso', l); };
    window.addEventListener('error', (e) => log.push('ERRO JS ' + e.message));
    window.addEventListener('unhandledrejection', (e) => log.push('ERRO JS ' + (e.reason && e.reason.message || e.reason)));
    async function ate(cond, ms = 20000) {
      const fim = Date.now() + ms;
      while (Date.now() < fim) { const v = cond(); if (v) return v; await espera(80); }
      return null;
    }
    async function clicar(texto, ms = 8000) {
      const b = await ate(() => [...document.querySelectorAll('button')].find((x) => !x.disabled && x.textContent.trim().includes(texto)), ms);
      if (!b) throw new Error(`botão não encontrado: ${texto}`);
      b.click();
      await espera(120);
    }
    const resumos = () => pedidos.filter((x) => x.rota === '/progresso' && x.metodo === 'POST').map((x) => JSON.parse(x.corpo));

    try {
      await ate(() => document.querySelector('.hero'));
      await espera(500);
      ok(resumos().length === 0, 'sem mudança de progresso, nada é mandado');

      await clicar('Começar');
      await clicar('Ver no código');
      await clicar('Praticar');
      for (const linha of ['preco = 50', 'desconto = preco * 0.1', 'final = preco - desconto', 'print(final)']) {
        const b = [...document.querySelectorAll('.cod-linha')].find((x) => x.textContent === linha && !x.disabled);
        b.click(); await espera(60);
      }
      await clicar('Conferir');
      ok(!!document.querySelector('.retorno.ok'), 'resposta certa registrada');

      if (CELULAR) {
        await espera(4000);
        ok(pedidos.length === 0, 'celular: o app nem procura a ponte');
        ok(resumos().length === 0, 'celular: nenhum resumo mandado');
      } else {
        ok(pedidos.some((x) => x.rota === '/saude'), 'PC: o app procura a ponte');
        ok(resumos().length === 0, 'PC: espera o atraso curto antes de mandar');
        const r = (await ate(() => resumos()[0], 10000)) || null;
        ok(!!r, 'PC: o resumo é mandado depois do atraso');
        if (r) {
          const hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          ok(r.hoje === hoje, 'resumo: dia de hoje');
          ok(r.xp >= 10 && r.xpHoje === r.xp, 'resumo: XP total e de hoje');
          ok(r.sequencia === 1 && r.melhorSequencia >= 1, 'resumo: dias seguidos');
          ok(Number.isInteger(r.revisoesHoje), 'resumo: revisões de hoje');
          ok(r.partes.map((pt) => pt.nome).join(',') === 'Lógica,Python,C#', 'resumo: as 3 partes');
          ok(r.partes.every((pt) => pt.niveis.length === 3 && pt.niveis.every((n) => n.total > 0)), 'resumo: 3 níveis com total');
          ok(r.proximas.length === 3 && r.proximas[0].titulo.startsWith('Algoritmo'), 'resumo: 3 próximas lições, a primeira ainda é Algoritmo');
          log.push('RESUMO ' + JSON.stringify(r).slice(0, 300));
        }
        await espera(3000);
        ok(resumos().length === 1, 'PC: um resumo por mudança (sem repetir)');
      }
    } catch (e) {
      log.push('FALHA ' + e.message);
    }
    enviar('/resultado', log.join('\n'));
  })();
})();
