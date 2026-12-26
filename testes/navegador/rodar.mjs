import { createServer } from 'node:http';
import { readFile, stat, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, extname, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const dist = join(aqui, '..', '..', 'dist');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.dat': 'application/octet-stream', '.dll': 'application/octet-stream', '.pdb': 'application/octet-stream' };
const LIMITE_MS = 240000;
const MODO_PROFESSOR = process.argv.includes('--professor');
const MODO_NOTA = process.argv.includes('--nota');
const CELULAR = process.argv.includes('--celular');
const ROTEIRO = MODO_PROFESSOR ? 'autoteste-professor.js' : MODO_NOTA ? 'autoteste-nota.js' : 'autoteste.js';
const UA_CELULAR = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';

let terminar;
const resultado = new Promise((r) => { terminar = r; });
const progresso = [];

const servidor = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'POST') {
    let corpo = '';
    for await (const parte of req) corpo += parte;
    res.writeHead(204).end();
    if (url.pathname === '/progresso') { progresso.push(corpo); process.stdout.write('.'); }
    else terminar(corpo);
    return;
  }
  if (url.pathname.startsWith('/__conteudo/')) {
    res.writeHead(200, { 'content-type': TIPOS['.js'] }).end(await readFile(join(aqui, '..', '..', 'src', 'conteudo', url.pathname.slice(12).replace(/[^a-z0-9.-]/gi, ''))));
    return;
  }
  if (url.pathname.startsWith('/__dados/')) {
    res.writeHead(200, { 'content-type': 'application/octet-stream' }).end(await readFile(join(aqui, 'dados', url.pathname.slice(9).replace(/[^a-z0-9.-]/gi, ''))));
    return;
  }
  if (url.pathname === '/__autoteste.js') {
    res.writeHead(200, { 'content-type': TIPOS['.js'] }).end(await readFile(join(aqui, ROTEIRO)));
    return;
  }
  let arquivo = join(dist, decodeURIComponent(url.pathname));
  if (!existsSync(arquivo) || (await stat(arquivo)).isDirectory()) arquivo = existsSync(join(arquivo, 'index.html')) ? join(arquivo, 'index.html') : join(dist, 'index.html');
  let conteudo = await readFile(arquivo);
  if (arquivo === join(dist, 'index.html')) conteudo = Buffer.from(conteudo.toString().replace('</body>', '<script src="/__autoteste.js"></script></body>'));
  res.writeHead(200, { 'content-type': TIPOS[extname(arquivo)] || 'application/octet-stream' }).end(conteudo);
});

servidor.listen(MODO_PROFESSOR ? 4173 : 0, '127.0.0.1', async () => {
  const { port } = servidor.address();
  const edge = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'].find(existsSync);
  const perfil = await mkdtemp(join(tmpdir(), 'arcano-teste-'));
  const navegador = spawn(edge, ['--headless=new', '--disable-gpu', `--user-data-dir=${perfil}`, '--window-size=390,844', '--remote-debugging-port=0', ...(CELULAR ? [`--user-agent=${UA_CELULAR}`] : []), `http://127.0.0.1:${port}/`], { stdio: 'ignore' });
  const relogio = setTimeout(() => terminar(`FALHA tempo esgotado (${LIMITE_MS / 1000}s)\nÚltimos passos:\n${progresso.slice(-5).join('\n')}`), LIMITE_MS);
  const texto = await resultado;
  clearTimeout(relogio);
  navegador.kill();
  servidor.close();
  console.log('\n' + texto);
  process.exit(/FALHA|ERRO/.test(texto) ? 1 : 0);
});
