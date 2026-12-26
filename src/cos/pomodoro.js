// Pomodoro da Missão do dia (o timer do Career-OS). Fica fora dos componentes para continuar contando
// ao trocar de tela, e guarda o horário de término no navegador para sobreviver a um recarregar.
export const MODOS = { foco: { min: 25, rotulo: 'Foco profundo', aba: 'Foco · 25' }, curta: { min: 5, rotulo: 'Pausa curta', aba: 'Pausa · 5' }, longa: { min: 15, rotulo: 'Pausa longa', aba: 'Longa · 15' } };
const CHAVE = 'arcano-pomodoro';

const novo = (modo) => ({ modo, total: MODOS[modo].min * 60, resta: MODOS[modo].min * 60, fimEm: 0, rodando: false });
let estado = novo('foco');
let intervalo = 0;
let aoTerminar = null;
const ouvintes = new Set();

const avisar = () => { ouvintes.forEach((f) => f(estado)); atualizarTitulo(); };
const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* sem armazenamento */ } };
const doisDigitos = (n) => String(n).padStart(2, '0');
export const formatar = (s) => `${doisDigitos(Math.floor(s / 60))}:${doisDigitos(s % 60)}`;

let tituloBase = null;
function atualizarTitulo() {
  if (typeof document === 'undefined') return;
  if (tituloBase == null) tituloBase = document.title;
  document.title = estado.rodando ? `${formatar(estado.resta)} · ${MODOS[estado.modo].rotulo} · Arcano` : tituloBase;
}

function tique() {
  const resta = Math.max(0, Math.ceil((estado.fimEm - Date.now()) / 1000));
  if (resta !== estado.resta) { estado = { ...estado, resta }; avisar(); }
  if (resta <= 0) terminar();
}

function terminar() {
  clearInterval(intervalo);
  const era = estado.modo;
  estado = novo(era === 'foco' ? 'curta' : 'foco');
  guardar();
  avisar();
  aoTerminar?.(era);
}

export function alternar() {
  if (estado.rodando) {
    clearInterval(intervalo);
    estado = { ...estado, rodando: false, fimEm: 0 };
  } else {
    const resta = estado.resta > 0 ? estado.resta : estado.total;
    estado = { ...estado, resta, rodando: true, fimEm: Date.now() + resta * 1000 };
    clearInterval(intervalo);
    intervalo = setInterval(tique, 250);
  }
  guardar();
  avisar();
}

export function definirModo(modo) {
  clearInterval(intervalo);
  estado = novo(modo);
  guardar();
  avisar();
}

export const reiniciar = () => definirModo(estado.modo);
export const lerPomodoro = () => estado;
export function ouvirPomodoro(f) { ouvintes.add(f); return () => ouvintes.delete(f); }
export function quandoTerminar(f) { aoTerminar = f; }

// Retoma um timer que estava rodando antes de recarregar a página.
export function retomarPomodoro() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
    if (!salvo || !MODOS[salvo.modo]) return;
    estado = { ...novo(salvo.modo), ...salvo };
    if (estado.rodando) {
      if (estado.fimEm <= Date.now()) { terminar(); return; }
      clearInterval(intervalo);
      intervalo = setInterval(tique, 250);
      tique();
    }
    avisar();
  } catch { /* ignora dado estragado */ }
}
