import http from 'node:http';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORIGENS, PAPEL, PORTA, montarPrompt } from './prompts.mjs';
import { NOTA, acharVault, montarNota, validarResumo } from './nota.mjs';

const PASTA = join(tmpdir(), 'arcano-ponte');
const LIMITE_CORPO = 30000;
const LIMITE_TEMPO = 120000;
const PORTA_USADA = Number(process.env.ARCANO_PONTE_PORTA) || PORTA;
mkdirSync(PASTA, { recursive: true });

// O comando de IA que responde como professor vem do .env (ARCANO_PONTE_COMANDO): caminho completo ou nome no PATH.
try { process.loadEnvFile?.(join(dirname(fileURLToPath(import.meta.url)), '..', '.env')); } catch {}

function acharComando() {
  const comando = process.env.ARCANO_PONTE_COMANDO?.trim();
  if (!comando || existsSync(comando)) return comando || null;
  try {
    return execFileSync(process.platform === 'win32' ? 'where' : 'which', [comando], { encoding: 'utf8' }).split(/\r?\n/)[0].trim() || null;
  } catch {
    return null;
  }
}

const COMANDO = acharComando();
const VAULT = acharVault();
let fila = Promise.resolve();

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// PROFESSOR
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

function perguntar(prompt) {
  const tarefa = fila.then(() => new Promise((resolver, rejeitar) => {
    const proc = spawn(COMANDO, ['-p', '--tools', '', '--strict-mcp-config', '--no-session-persistence', '--system-prompt', PAPEL], { cwd: PASTA, windowsHide: true });
    let saida = '';
    let erro = '';
    const relogio = setTimeout(() => { proc.kill(); rejeitar(new Error('o professor demorou mais de 2 minutos')); }, LIMITE_TEMPO);
    proc.stdout.setEncoding('utf8');
    proc.stderr.setEncoding('utf8');
    proc.stdout.on('data', (c) => { saida += c; });
    proc.stderr.on('data', (c) => { erro += c; });
    proc.on('error', (e) => { clearTimeout(relogio); rejeitar(e); });
    proc.on('close', (codigo) => {
      clearTimeout(relogio);
      if (codigo === 0 && saida.trim()) resolver(saida.trim());
      else rejeitar(new Error(erro.trim().slice(0, 300) || `o comando terminou com o código ${codigo}`));
    });
    proc.stdin.end(prompt, 'utf8');
  }));
  fila = tarefa.catch(() => {});
  return tarefa;
}

// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆
// SERVIDOR
// ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆ ⋆⭒˚.⋆

const cabecalhos = (origem) => ({
  'Access-Control-Allow-Origin': origem,
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Private-Network': 'true',
  'Content-Type': 'application/json; charset=utf-8',
  Vary: 'Origin',
});

const servidor = http.createServer(async (req, res) => {
  const origem = req.headers.origin;
  if (!ORIGENS.includes(origem)) {
    res.writeHead(403).end();
    return;
  }
  const h = cabecalhos(origem);
  if (req.method === 'OPTIONS') {
    res.writeHead(204, h).end();
    return;
  }
  if (req.method === 'GET' && req.url === '/saude') {
    res.writeHead(200, h).end(JSON.stringify({ ok: !!COMANDO }));
    return;
  }
  if (req.method === 'POST' && req.url === '/pedir') {
    req.setEncoding('utf8');
    let corpo = '';
    for await (const parte of req) {
      corpo += parte;
      if (corpo.length > LIMITE_CORPO) {
        res.writeHead(413, h).end(JSON.stringify({ erro: 'pedido grande demais' }));
        return;
      }
    }
    try {
      const { acao, dados } = JSON.parse(corpo);
      const inicio = Date.now();
      const texto = await perguntar(montarPrompt(acao, dados));
      console.log(`${new Date().toLocaleTimeString('pt-BR')}  ${acao}  ${((Date.now() - inicio) / 1000).toFixed(1)} s`);
      res.writeHead(200, h).end(JSON.stringify({ texto }));
    } catch (e) {
      console.log(`${new Date().toLocaleTimeString('pt-BR')}  falha: ${e.message}`);
      res.writeHead(500, h).end(JSON.stringify({ erro: String(e.message).slice(0, 300) }));
    }
    return;
  }
  if (req.method === 'POST' && req.url === '/progresso') {
    req.setEncoding('utf8');
    let corpo = '';
    for await (const parte of req) {
      corpo += parte;
      if (corpo.length > LIMITE_CORPO) {
        res.writeHead(413, h).end(JSON.stringify({ erro: 'resumo grande demais' }));
        return;
      }
    }
    if (!VAULT) {
      res.writeHead(503, h).end(JSON.stringify({ erro: 'vault não encontrado' }));
      return;
    }
    let resumo = null;
    try { resumo = validarResumo(JSON.parse(corpo)); } catch {}
    if (!resumo) {
      res.writeHead(400, h).end(JSON.stringify({ erro: 'resumo inválido' }));
      return;
    }
    try {
      const destino = join(VAULT, NOTA);
      mkdirSync(dirname(destino), { recursive: true });
      const provisorio = `${destino}.tmp`;
      writeFileSync(provisorio, montarNota(resumo), 'utf8');
      renameSync(provisorio, destino);
      res.writeHead(200, h).end(JSON.stringify({ ok: true }));
    } catch (e) {
      console.log(`${new Date().toLocaleTimeString('pt-BR')}  falha ao gravar o progresso: ${e.message}`);
      res.writeHead(500, h).end(JSON.stringify({ erro: 'não consegui gravar a nota' }));
    }
    return;
  }
  res.writeHead(404, h).end();
});

servidor.on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `A porta ${PORTA_USADA} já está em uso: a ponte provavelmente já está ligada.` : e.message);
  process.exit(1);
});

servidor.listen(PORTA_USADA, '127.0.0.1', () => {
  console.log(COMANDO ? `Ponte do Arcano ligada em http://127.0.0.1:${PORTA_USADA} (professor: ${COMANDO})` : 'comando do professor não encontrado: confira ARCANO_PONTE_COMANDO no .env. A nota de progresso funciona sem ele.');
  console.log('Deixe esta janela aberta enquanto estuda. Para desligar: Ctrl+C.');
});
