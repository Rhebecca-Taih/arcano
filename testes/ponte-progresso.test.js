import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PONTE = fileURLToPath(new URL('../ponte/ponte.mjs', import.meta.url));
const PORTA = 47390 + Math.floor(Math.random() * 100);
const BASE = `http://127.0.0.1:${PORTA}`;
const ORIGEM = 'http://localhost:4173';

const RESUMO = {
  hoje: '2026-11-21', xp: 120, xpHoje: 20, sequencia: 2, melhorSequencia: 2, revisoesHoje: 1,
  partes: [{ nome: 'Python', niveis: [{ nome: 'Básico', feitas: 1, total: 5 }] }],
  proximas: [{ titulo: 'Listas', parte: 'Python', nivel: 'Básico' }],
};

async function esperarPonte() {
  for (let i = 0; i < 50; i++) {
    try { await fetch(`${BASE}/saude`, { headers: { origin: ORIGEM } }); return; } catch { await new Promise((r) => setTimeout(r, 100)); }
  }
  throw new Error('a ponte não ligou');
}

test('POST /progresso grava a nota no vault e recusa o que não deve', async () => {
  const vault = mkdtempSync(join(tmpdir(), 'arcano-vault-'));
  writeFileSync(join(vault, 'Oraculo.md'), '');
  const proc = spawn(process.execPath, [PONTE], { env: { ...process.env, ORACULO_VAULT: vault, ARCANO_PONTE_PORTA: String(PORTA) }, stdio: 'ignore', windowsHide: true });
  try {
    await esperarPonte();
    const post = (corpo, origem = ORIGEM) => fetch(`${BASE}/progresso`, { method: 'POST', headers: { origin: origem, 'content-type': 'application/json' }, body: corpo });

    assert.equal((await post(JSON.stringify(RESUMO), 'https://outro-site.com')).status, 403);
    assert.equal((await post('{"hoje":"x"}')).status, 400);
    assert.equal((await post('não é json')).status, 400);
    assert.ok(!existsSync(join(vault, 'estudos')), 'gravou algo com pedido recusado');

    const r = await post(JSON.stringify(RESUMO));
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { ok: true });
    const pasta = join(vault, 'estudos', 'programacao');
    const nota = readFileSync(join(pasta, 'arcano-progresso.md'), 'utf8');
    assert.match(nota, /^---\ntipo: registro\n/);
    assert.ok(nota.includes('XP total: 120'));
    assert.ok(nota.includes('| Python | 1/5 | 1/5 |'));
    assert.deepEqual(readdirSync(pasta), ['arcano-progresso.md'], 'sobrou arquivo provisório');
  } finally {
    proc.kill();
    rmSync(vault, { recursive: true, force: true });
  }
});

test('sem vault encontrado, a ponte responde 503 e não grava', async () => {
  const vazio = mkdtempSync(join(tmpdir(), 'arcano-sem-vault-'));
  const base = `http://127.0.0.1:${PORTA + 200}`;
  const proc = spawn(process.execPath, [PONTE], { env: { ...process.env, ORACULO_VAULT: vazio, ARCANO_PONTE_PORTA: String(PORTA + 200) }, stdio: 'ignore', windowsHide: true });
  try {
    for (let i = 0; i < 50; i++) {
      try { await fetch(`${base}/saude`, { headers: { origin: ORIGEM } }); break; } catch { await new Promise((r) => setTimeout(r, 100)); }
    }
    const r = await fetch(`${base}/progresso`, { method: 'POST', headers: { origin: ORIGEM, 'content-type': 'application/json' }, body: JSON.stringify(RESUMO) });
    assert.equal(r.status, 503);
    assert.deepEqual(readdirSync(vazio), []);
  } finally {
    proc.kill();
    rmSync(vazio, { recursive: true, force: true });
  }
});
