// A ponte de verdade aceita esta origem: o resumo do perfil de teste não pode sobrescrever a nota real do Oráculo.
const fetchOriginal = window.fetch.bind(window);
window.fetch = (url, opcoes) => (String(url).endsWith(':47321/progresso')
  ? Promise.resolve(new Response('{"ok":true}', { status: 200, headers: { 'content-type': 'application/json' } }))
  : fetchOriginal(url, opcoes));

(async () => {
  const log = [];
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const enviar = (rota, texto) => fetch(rota, { method: 'POST', body: texto }).catch(() => {});
  const ok = (cond, nome) => { const l = (cond ? 'OK    ' : 'FALHA ') + nome; log.push(l); enviar('/progresso', l); };
  window.addEventListener('error', (e) => log.push('ERRO JS ' + e.message));
  window.addEventListener('unhandledrejection', (e) => log.push('ERRO JS ' + (e.reason && e.reason.message || e.reason)));
  async function ate(cond, ms = 20000) {
    const fim = Date.now() + ms;
    while (Date.now() < fim) { const v = cond(); if (v) return v; await espera(100); }
    return null;
  }
  const botao = (texto) => [...document.querySelectorAll('button')].find((x) => !x.disabled && x.textContent.trim().includes(texto));
  async function clicar(texto, ms = 10000) {
    const b = await ate(() => botao(texto), ms);
    if (!b) throw new Error(`botão não encontrado: ${texto}`);
    b.click();
    await espera(150);
  }
  const semRolagemLateral = () => document.documentElement.scrollWidth <= window.innerWidth + 1;

  try {
    await clicar('Trilha');
    await clicar('Algoritmo');
    ok(await ate(() => botao('Explicar de outro jeito'), 10000), 'ponte ligada: a lição mostra "Explicar de outro jeito"');
    ok(!!botao('Perguntar ao professor') || !!document.querySelector('.pergunta-professor'), 'a lição mostra o campo de pergunta');
    await clicar('Explicar de outro jeito');
    ok(await ate(() => document.querySelector('.professor [role="status"]')), 'mostra que o professor está pensando');
    const r1 = await ate(() => document.querySelector('.resposta-professor'), 120000);
    ok(r1 && r1.textContent.length > 80, 'a explicação do professor aparece na lição');
    ok(semRolagemLateral(), 'resposta sem rolagem lateral');
    if (r1) log.push('RESPOSTA ' + r1.textContent.replace(/\s+/g, ' ').slice(0, 400));

    document.querySelector('.voltar').click();
    await espera(200);
    await clicar('Treino');
    await clicar('Revisar meu código');
    const r2 = await ate(() => document.querySelector('.resposta-professor'), 120000);
    ok(r2 && r2.textContent.length > 40, 'Treino: a revisão do código aparece');
    ok(!!botao('Desafio extra'), 'Treino: botão de desafio extra');
  } catch (e) {
    log.push('FALHA ' + e.message);
  }
  enviar('/resultado', log.join('\n'));
})();
