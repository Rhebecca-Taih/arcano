import { programaSql, rodarJs } from './extras.js';

const LIMITE_PYTHON_MS = 8000;
const SIMBOLOS = [[/≥/g, '>='], [/≤/g, '<='], [/≠/g, '!='], [/[“”]/g, '"'], [/[‘’]/g, "'"]];
export const normalizar = (texto) => SIMBOLOS.reduce((s, [r, v]) => s.replace(r, v), texto);

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// PYTHON
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

let trabalhador = null;
let pythonPronto = false;
let falhaPython = null;
const pendentesPy = new Map();
const ouvintes = new Set();
let contador = 0;

export const estadoPython = () => (pythonPronto ? 'pronto' : falhaPython ? 'falha' : trabalhador ? 'carregando' : 'parado');
export function aoMudarEstado(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); }
const avisarEstado = () => ouvintes.forEach((fn) => fn());

function criarTrabalhador() {
  trabalhador = new Worker(new URL('./python-worker.js', import.meta.url));
  pythonPronto = false;
  falhaPython = null;
  trabalhador.onmessage = ({ data }) => {
    if (data.carregado) { pythonPronto = true; avisarEstado(); return; }
    if (data.falhaCarga) {
      falhaPython = data.falhaCarga;
      pendentesPy.forEach((p) => p.resolver({ erro: 'O Python não carregou. Confira a internet (só a primeira vez precisa dela).', saida: '', testes: [] }));
      pendentesPy.clear();
      trabalhador.terminate();
      trabalhador = null;
      avisarEstado();
      return;
    }
    const pedido = pendentesPy.get(data.id);
    if (!pedido) return;
    if (data.inicio) {
      pedido.relogio = setTimeout(() => {
        trabalhador.terminate();
        trabalhador = null;
        pendentesPy.delete(data.id);
        pedido.resolver({ erro: 'Execution timed out: the code took too long (infinite loop?)', saida: '', testes: [] });
        pendentesPy.forEach((p) => p.resolver({ erro: 'Interrompido.', saida: '', testes: [] }));
        pendentesPy.clear();
        criarTrabalhador();
      }, LIMITE_PYTHON_MS);
      return;
    }
    clearTimeout(pedido.relogio);
    pendentesPy.delete(data.id);
    pedido.resolver(data);
  };
  avisarEstado();
}

export function prepararPython() { if (!trabalhador) criarTrabalhador(); }

export function rodarPython(codigo, { testes, entrada } = {}) {
  prepararPython();
  const id = ++contador;
  return new Promise((resolver) => {
    pendentesPy.set(id, { resolver });
    trabalhador.postMessage({ id, codigo: normalizar(codigo), testes, entrada });
  });
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// C#
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

let moldura = null;
let csharpPronto = false;
let falhaCsharp = null;
const pendentesCs = new Map();

export const estadoCsharp = () => (csharpPronto ? 'pronto' : falhaCsharp ? 'falha' : moldura ? 'carregando' : 'parado');

window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data || e.data.arcano !== 'csharp') return;
  if (e.data.pronto) { csharpPronto = true; avisarEstado(); return; }
  if (e.data.falhaCarga) {
    falhaCsharp = e.data.falhaCarga;
    pendentesCs.forEach((r) => r({ compilou: false, erros: ['O C# não carregou. Confira a internet (só a primeira vez precisa dela).'], saida: '' }));
    pendentesCs.clear();
    avisarEstado();
    return;
  }
  const resolver = pendentesCs.get(e.data.id);
  if (!resolver) return;
  pendentesCs.delete(e.data.id);
  resolver(e.data.falha ? { compilou: false, erros: [e.data.falha], saida: '' } : e.data.resultado);
});

export function prepararCsharp() {
  if (moldura) return;
  moldura = document.createElement('iframe');
  moldura.src = '/csharp/index.html';
  moldura.title = 'C#';
  moldura.setAttribute('aria-hidden', 'true');
  moldura.tabIndex = -1;
  moldura.style.cssText = 'position:fixed;width:1px;height:1px;border:0;opacity:0;pointer-events:none;left:-10px;top:-10px';
  document.body.appendChild(moldura);
  avisarEstado();
  const id = ++contador;
  pendentesCs.set(id, () => {});
  moldura.addEventListener('load', () => moldura.contentWindow.postMessage({ arcano: 'csharp-pedido', id, acao: 'aquecer' }, location.origin));
}

export function rodarCsharp(codigo, { entrada } = {}) {
  prepararCsharp();
  const id = ++contador;
  return new Promise((resolver) => {
    pendentesCs.set(id, resolver);
    const enviar = () => moldura.contentWindow.postMessage({ arcano: 'csharp-pedido', id, codigo: normalizar(codigo), entrada }, location.origin);
    if (moldura.contentWindow && moldura.contentDocument?.readyState === 'complete') enviar();
    else moldura.addEventListener('load', enviar, { once: true });
  });
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// RESULTADO ÚNICO
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

const limparPython = (erro) => {
  if (!erro) return null;
  const linhas = erro.split('\n').filter((l) => l.trim());
  const ultima = linhas[linhas.length - 1];
  const onde = [...erro.matchAll(/File "<exec>", line (\d+)/g)].pop();
  return onde ? `line ${onde[1]}: ${ultima}` : ultima;
};

const comparar = (a, b) => a.replace(/\r/g, '').trimEnd() === b.replace(/\r/g, '').trimEnd();

export async function rodar(linguagem, codigo, opcoes = {}) {
  if (linguagem === 'sql') {
    const r = await rodarPython(programaSql(normalizar(codigo)));
    const erro = limparPython(r.erro)?.replace(/^line \d+: /, '').replace(/^sqlite3\.\w+Error: /, 'Erro no SQL: ') || null;
    return { linguagem, saida: r.saida || '', erro, testes: [], passou: !r.erro };
  }
  if (linguagem === 'js' || linguagem === 'javascript') {
    const r = await rodarJs(normalizar(codigo));
    return { linguagem: 'js', saida: r.saida, erro: r.erro, testes: [], passou: !r.erro };
  }
  if (linguagem === 'python') {
    const r = await rodarPython(codigo, opcoes);
    const testes = (r.testes || []).map((t) => ({ ...t, erro: limparPython(t.erro) }));
    return { linguagem, saida: r.saida || '', erro: limparPython(r.erro), testes, passou: !r.erro && testes.length > 0 && testes.every((t) => t.ok) };
  }
  const r = await rodarCsharp(codigo, opcoes);
  const erro = !r.compilou ? (r.erros || []).join('\n') : r.excecao || null;
  const passou = opcoes.saida !== undefined && r.compilou && !r.excecao && comparar(r.saida || '', opcoes.saida);
  return { linguagem, saida: r.saida || '', erro, testes: [], passou, msCompilar: r.msCompilar };
}
