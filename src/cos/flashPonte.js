// Ponte entre o flash.js do Career-OS (de CauaHm) e o Arcano: expõe o window.CareerApp que ele espera.
// O progresso das cartas fica em p.flash, sincronizado com o resto do Arcano.
import { ICONES } from './icones.js';

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = (nome, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome] || ''}</svg>`;
const pad = (n) => String(n).padStart(2, '0');
const iso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function toast(titulo, msg = '', o = {}) {
  const caixa = document.getElementById('toasts');
  if (!caixa) return;
  const el = document.createElement('div');
  el.className = 'toast';
  const dur = o.duration || 3200;
  el.style.setProperty('--dur', dur + 'ms');
  if (o.color) el.style.setProperty('--t', o.color);
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="toast-ic">${svg(o.icon || 'check')}</span><div><b>${esc(titulo)}</b>${msg ? `<span>${esc(msg)}</span>` : ''}</div>`;
  caixa.appendChild(el);
  while (caixa.children.length > 3) caixa.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, dur);
}

let focoAnterior = null;
function abrirModal(html) {
  const md = document.getElementById('modal');
  document.getElementById('modalContent').innerHTML = html;
  focoAnterior = document.activeElement;
  md.hidden = false;
  requestAnimationFrame(() => md.classList.add('show'));
  setTimeout(() => md.querySelector('.modal-panel .btn')?.focus(), 60);
}
function fecharModal() {
  const md = document.getElementById('modal');
  if (!md || md.hidden) return;
  md.classList.remove('show');
  setTimeout(() => { md.hidden = true; }, 350);
  focoAnterior?.focus?.();
}

function hidratar(raiz = document) {
  raiz.querySelectorAll('i[data-icon]').forEach((el) => {
    const t = document.createElement('template');
    t.innerHTML = svg(el.dataset.icon, el.className);
    el.replaceWith(t.content.firstChild);
  });
}

const clonar = (x) => JSON.parse(JSON.stringify(x || {}));

// Liga a ponte. `salvar(flash, revisoesNovas)` grava no progresso do Arcano.
export function ligarFlash({ lerFlash, salvar, telaAtual, irParaFlash }) {
  const caixa = { flash: clonar(lerFlash()) };
  let totalAntes = caixa.flash.total || 0;
  const persistir = () => {
    const total = caixa.flash.total || 0;
    salvar(clonar(caixa.flash), Math.max(0, total - totalAntes));
    totalAntes = total;
  };
  window.CareerApp = {
    state: () => caixa,
    persist: persistir,
    flushSync: persistir,
    refresh: () => {},
    logActivity: () => {},
    syncCode: () => null, // a nuvem de baralhos do Career-OS depende do servidor dele; aqui as cartas ficam no aparelho
    toast, openModal: abrirModal, closeModal: fecharModal,
    hydrate: hidratar, svg, iso,
    current: telaAtual,
    go: irParaFlash,
  };
  // Cliques em [data-action] dos flashcards (o Career-OS faz isso no app.js).
  const clique = (e) => {
    const alvo = e.target.closest?.('[data-action]');
    if (!alvo) return;
    const acao = alvo.dataset.action;
    if (acao === 'close-modal') { e.preventDefault(); fecharModal(); return; }
    const f = window.CareerFlash?.actions?.[acao];
    if (f && (alvo.closest('#flashRoot') || alvo.closest('#modal'))) { e.preventDefault(); f(alvo, e); }
  };
  const tecla = (e) => { if (e.key === 'Escape') fecharModal(); };
  document.addEventListener('click', clique);
  document.addEventListener('keydown', tecla);
  return {
    // Progresso que chegou de fora (nuvem, importação): atualiza a caixa sem perder a sessão aberta.
    receber(flash) {
      const novo = clonar(flash);
      if (JSON.stringify(novo) === JSON.stringify(caixa.flash)) return;
      caixa.flash = novo;
      totalAntes = novo.total || 0;
    },
    desligar() { document.removeEventListener('click', clique); document.removeEventListener('keydown', tecla); },
  };
}

const scripts = {};
export function carregarScript(src) {
  if (!scripts[src]) scripts[src] = new Promise((ok, falha) => {
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = () => ok();
    s.onerror = () => { delete scripts[src]; falha(new Error('Falha ao carregar ' + src)); };
    document.head.appendChild(s);
  });
  return scripts[src];
}

// Mescla do progresso das cartas entre aparelhos: por carta, vale a que tem mais revisões.
export function mesclarFlash(a = {}, b = {}) {
  if (!a || !Object.keys(a).length) return clonar(b);
  if (!b || !Object.keys(b).length) return clonar(a);
  const c = { ...(a.c || {}) };
  for (const [k, v] of Object.entries(b.c || {})) {
    const x = c[k];
    c[k] = !x ? v : (v[4] || 0) > (x[4] || 0) ? v : x;
  }
  const log = { ...(a.log || {}) };
  for (const [d, n] of Object.entries(b.log || {})) log[d] = Math.max(log[d] || 0, n);
  const nd = (a.nd?.day || 0) >= (b.nd?.day || 0) ? a.nd : b.nd;
  return { ...a, ...b, c, log, cfg: { ...(a.cfg || {}), ...(b.cfg || {}) }, total: Math.max(a.total || 0, b.total || 0), ...(nd ? { nd } : {}) };
}
