import { execSync } from 'node:child_process';
import { cpSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const projeto = join(raiz, 'csharp');
const publicado = join(projeto, 'publicado');
const destino = join(raiz, 'public', 'csharp');

execSync(`dotnet publish -c Release -o "${publicado}" --nologo`, { cwd: projeto, stdio: 'inherit' });
rmSync(destino, { recursive: true, force: true });
cpSync(join(publicado, 'wwwroot'), destino, {
  recursive: true,
  filter: (origem) => !origem.endsWith('.br') && !origem.endsWith('.gz'),
});

let total = 0;
const somar = (pasta) => readdirSync(pasta).forEach((nome) => {
  const caminho = join(pasta, nome);
  const info = statSync(caminho);
  if (info.isDirectory()) somar(caminho); else total += info.size;
});
somar(destino);
console.log(`C# pronto em public/csharp (${(total / 1e6).toFixed(1)} MB sem compressão)`);
