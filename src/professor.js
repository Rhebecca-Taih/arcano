import { createContext, useContext } from 'react';

export const PONTE = 'http://127.0.0.1:47321';

const celular = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.matchMedia?.('(pointer: coarse)').matches;

export async function ponteLigada() {
  if (celular()) return false;
  const controle = new AbortController();
  const relogio = setTimeout(() => controle.abort(), 1500);
  try {
    const r = await fetch(`${PONTE}/saude`, { signal: controle.signal });
    return r.ok && (await r.json()).ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(relogio);
  }
}

export async function pedirAoProfessor(acao, dados) {
  let r;
  try {
    r = await fetch(`${PONTE}/pedir`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ acao, dados }) });
  } catch {
    throw new Error('a ponte não respondeu. Confira se o terminal com "npm run ponte" continua aberto.');
  }
  const corpo = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(corpo.erro || `status ${r.status}`);
  return corpo.texto;
}

// Manda o resumo do progresso para a ponte gravar a nota no Oráculo. Falha em silêncio: é um extra do PC.
export async function enviarProgresso(resumo) {
  try {
    const r = await fetch(`${PONTE}/progresso`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(resumo) });
    return r.ok;
  } catch {
    return false;
  }
}

export const ContextoPonte = createContext(false);
export const usePonte = () => useContext(ContextoPonte);
