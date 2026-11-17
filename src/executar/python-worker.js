const PYODIDE = 'https://cdn.jsdelivr.net/npm/pyodide@0.26.4/';
let py = null;
const carregando = (async () => {
  importScripts(PYODIDE + 'pyodide.js');
  py = await loadPyodide({ indexURL: PYODIDE });
  postMessage({ carregado: true });
})().catch((e) => postMessage({ falhaCarga: String(e && e.message || e) }));

onmessage = async ({ data }) => {
  const { id, codigo, testes, entrada } = data;
  await carregando;
  if (!py) return;
  postMessage({ id, inicio: true });
  let saida = '';
  py.setStdout({ batched: (t) => { saida += t + '\n'; } });
  py.setStderr({ batched: (t) => { saida += t + '\n'; } });
  const linhas = entrada ? entrada.replace(/\r/g, '').split('\n') : [];
  let k = 0;
  py.setStdin({ stdin: () => (k < linhas.length ? linhas[k++] : undefined) });
  const ns = py.globals.get('dict')();
  const r = { id, saida: '', erro: null, testes: [] };
  try {
    await py.runPythonAsync(codigo, { globals: ns });
    for (const [expr, esperado] of testes || []) {
      try {
        py.runPython(`__resultado__ = (${expr})`, { globals: ns });
        const valor = String(py.runPython('__resultado__ if isinstance(__resultado__, str) else repr(__resultado__)', { globals: ns }));
        r.testes.push({ expr, esperado, obtido: valor, ok: valor === esperado });
      } catch (e) {
        r.testes.push({ expr, esperado, obtido: null, erro: String(e.message).trim(), ok: false });
      }
    }
  } catch (e) {
    r.erro = String(e.message).trim();
  }
  ns.destroy();
  r.saida = saida;
  postMessage(r);
};
