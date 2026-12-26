// Fase JavaScript (base antes do React): material de cada tópico, no formato de lição do Career-OS.
// Os exemplos em JavaScript rodam de verdade num Worker isolado.
export default [
  /* 0 — Variáveis e tipos */
  {
    d: `JavaScript é a linguagem que o navegador entende. Comparando com o que você já viu:

- \`const\` — não pode ser reatribuída (use por padrão). \`let\` — pode mudar. \`var\` — antiga, evite.
- Tipos: \`number\` (um só tipo para inteiro e decimal), \`string\`, \`boolean\`, \`null\`, \`undefined\` (não foi definido), \`object\` e \`array\`.
- **Template string** com crase: \`\\\`Olá, \${nome}\\\`\` (é o f-string do Python e o \`$""\` do C#).
- **Compare com \`===\`**: \`==\` converte tipos e dá surpresas (\`"1" == 1\` é \`true\`).
- Sem ponto e vírgula obrigatório, mas a maioria dos projetos usa.`,
    why: `Todo app web, incluindo o Arcano e o Planejador, é JavaScript no navegador. A base é a mesma lógica de Python e C#; o que muda é a escrita e algumas armadilhas, como \`==\` e \`undefined\`.`,
    viz: { type: 'tabs', title: 'A mesma linha em três linguagens', tabs: [
      { label: 'JavaScript', code: 'const nome = "Ana";\nlet idade = 20;\nconsole.log(`${nome} tem ${idade} anos`);', lang: 'js' },
      { label: 'Python', code: 'nome = "Ana"\nidade = 20\nprint(f"{nome} tem {idade} anos")', lang: 'python' },
      { label: 'C#', code: 'const string nome = "Ana";\nint idade = 20;\nConsole.WriteLine($"{nome} tem {idade} anos");', lang: 'csharp' }
    ] },
    ex: [
      { t: 'Tipos e comparações (roda aqui)', lang: 'js', code: `const nome = "Arcano";
let nivel = 3;
nivel = nivel + 1;
console.log(\`\${nome} no nível \${nivel}\`);

console.log(typeof 42, typeof 4.2, typeof "texto", typeof true, typeof undefined);
console.log("1" == 1, "1" === 1);     // por isso use ===
console.log(0.1 + 0.2);               // igual ao Python: ponto flutuante
let semValor;
console.log(semValor);                // undefined`, n: 'Tente `nome = "outro"` e rode: `const` não deixa reatribuir.' }
    ],
    key: ['`const` por padrão, `let` quando muda, nunca `var`.', 'Template string: crase e `${}`.', 'Compare com `===`.', '`undefined` = não definido; `null` = vazio de propósito.'],
    q: { q: 'Qual o resultado de `"5" === 5`?', o: ['true', 'false', 'Erro', 'undefined'], a: 1, e: '`===` compara valor **e** tipo. Texto "5" e número 5 são tipos diferentes.' },
    links: [['MDN: primeiros passos em JavaScript', 'https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/First_steps'], ['javascript.info (em inglês)', 'https://javascript.info/']]
  },
  /* 1 — Funções */
  {
    d: `Duas formas de escrever função:

\`\`\`js
function somar(a, b) { return a + b; }       // declaração
const somar2 = (a, b) => a + b;              // arrow function
\`\`\`

- **Arrow** com uma expressão devolve sozinha (sem \`return\`). Com chaves \`{}\`, precisa de \`return\`.
- **Parâmetro padrão**: \`(nome = "visitante") => ...\`.
- Funções são **valores**: dá para guardar em variável e passar para outra função (o React e o \`map\` vivem disso).
- **Callback** = função passada para ser chamada depois: \`botao.addEventListener("click", () => ...)\`.`,
    why: `Componentes React são funções; \`map\`, \`filter\` e eventos recebem funções. Ler \`onClick={() => setAberto(true)}\` com naturalidade depende só deste tópico.`,
    ex: [
      { t: 'Formas de função (roda aqui)', lang: 'js', code: `function saudacao(nome = "visitante") {
  return \`Olá, \${nome}!\`;
}
const dobro = (n) => n * 2;
const media = (lista) => {
  const soma = lista.reduce((a, b) => a + b, 0);
  return soma / lista.length;
};

console.log(saudacao(), saudacao("Arcano"));
console.log(dobro(21), media([7, 8, 10]));

// função como valor: passar para outra função
const aplicar = (fn, valor) => fn(valor);
console.log(aplicar(dobro, 5));` }
    ],
    key: ['`function f() {}` ou `const f = () => ...`.', 'Arrow sem chaves devolve sozinha.', 'Funções são valores: passam de mão em mão.', 'Callback = função para ser chamada depois.'],
    q: { q: 'O que `const f = (x) => { x * 2 }` devolve em `f(3)`?', o: ['6', 'undefined', 'Erro', '"x * 2"'], a: 1, e: 'Com chaves, a arrow precisa de `return`. Sem ele, devolve `undefined`. Correto: `(x) => x * 2`.' },
    links: [['MDN: funções', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Functions'], ['MDN: arrow functions', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Functions/Arrow_functions']]
  },
  /* 2 — Arrays */
  {
    d: `Os métodos de array que você mais vai usar **não mudam** o array original, devolvem um novo:

| Método | Faz | Python equivalente |
| --- | --- | --- |
| \`map(fn)\` | transforma cada item | \`[fn(x) for x in lista]\` |
| \`filter(fn)\` | mantém os que passam no teste | \`[x for x in lista if teste]\` |
| \`find(fn)\` | primeiro que passa (ou \`undefined\`) | \`next((x for ...), None)\` |
| \`some\` / \`every\` | algum / todos passam? | \`any\` / \`all\` |
| \`reduce(fn, inicial)\` | junta tudo num valor | \`functools.reduce\` / \`sum\` |

Também: \`push\` (adiciona no fim, **muda** o array), \`includes\`, \`length\`, \`slice\`, \`sort\` (muda o array!), \`join\`.`,
    why: `No React, toda lista na tela é um \`map\`: \`vagas.map(v => <Cartao vaga={v} />)\`. E filtrar ("só vagas remotas") é \`filter\`. É o LINQ do C# com outros nomes.`,
    ex: [
      { t: 'Encadeando métodos (roda aqui)', lang: 'js', code: `const vagas = [
  { titulo: "Estágio em Python", cidade: "Remoto", bolsa: 1800 },
  { titulo: "Estágio em Dados", cidade: "São Paulo", bolsa: 2000 },
  { titulo: "Estágio em Front-end", cidade: "Remoto", bolsa: 1500 },
];

const remotas = vagas.filter((v) => v.cidade === "Remoto");
console.log(remotas.map((v) => v.titulo));

const total = vagas.reduce((soma, v) => soma + v.bolsa, 0);
console.log("média:", total / vagas.length);

console.log(vagas.find((v) => v.bolsa > 1900)?.titulo);
console.log(vagas.some((v) => v.cidade === "Rio"), vagas.every((v) => v.bolsa >= 1500));`, n: 'O `?.` evita erro se o `find` não achar nada.' },
      { t: 'O mesmo em C# (LINQ)', lang: 'csharp', fixo: true, code: `var remotas = vagas.Where(v => v.Cidade == "Remoto").Select(v => v.Titulo);
var media = vagas.Average(v => v.Bolsa);
var primeira = vagas.FirstOrDefault(v => v.Bolsa > 1900);` }
    ],
    key: ['map transforma, filter seleciona, find acha um, reduce junta.', 'Eles devolvem array novo; push e sort mudam o original.', 'É o LINQ (Select/Where/First) do C#.', 'No React, lista na tela = map.'],
    q: { q: 'O que `[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => n * 10)` devolve?', o: ['[10, 20, 30, 40]', '[20, 40]', '[2, 4]', '60'], a: 1, e: 'filter mantém os pares [2, 4]; map multiplica por 10: [20, 40].' },
    links: [['MDN: Array', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array'], ['MDN: Array.prototype.map', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/map']]
  },
  /* 3 — Objetos */
  {
    d: `Objeto é o dicionário do JavaScript: \`{ chave: valor }\`, lido com \`obj.chave\` ou \`obj["chave"]\`.

- **Atalho**: \`{ nome, idade }\` = \`{ nome: nome, idade: idade }\`.
- **Desestruturação**: \`const { nome, cidade = "Remoto" } = vaga;\` e \`const [primeiro, segundo] = lista;\`.
- **Spread** \`...\`: copia: \`{ ...vaga, bolsa: 2000 }\` (cópia com um campo trocado) e \`[...lista, novo]\`.
- **Encadeamento opcional** \`?.\` e **padrão** \`??\`: \`vaga.local?.cidade ?? "não informado"\`.
- \`Object.keys\`, \`Object.values\`, \`Object.entries\` (como \`.items()\` do Python).`,
    why: `O React exige **não mudar** o estado direto: em vez de \`vaga.bolsa = 2000\`, cria-se uma cópia \`{ ...vaga, bolsa: 2000 }\`. E props chegam desestruturadas: \`function Cartao({ titulo, cidade })\`.`,
    ex: [
      { t: 'Desestruturar, copiar e ler com segurança (roda aqui)', lang: 'js', code: `const vaga = { titulo: "Estágio em TI", local: { cidade: "Remoto" }, bolsa: 1800 };

const { titulo, bolsa, modelo = "não informado" } = vaga;
console.log(titulo, bolsa, modelo);

const atualizada = { ...vaga, bolsa: 2000 };
console.log(vaga.bolsa, "→", atualizada.bolsa);    // o original não mudou

console.log(vaga.local?.cidade, vaga.empresa?.nome ?? "sem empresa");

for (const [chave, valor] of Object.entries({ python: 3, sql: 1 })) {
  console.log(chave, valor);
}` }
    ],
    key: ['Objeto = dicionário: `obj.chave`.', 'Desestruturação tira campos com padrão.', 'Spread copia: `{ ...obj, campo: novo }`.', '`?.` e `??` evitam erro com campo faltando.'],
    q: { q: 'Qual linha cria uma cópia de `p` com `nivel` = 2, sem alterar `p`?', o: ['`p.nivel = 2`', '`const q = { ...p, nivel: 2 }`', '`const q = p; q.nivel = 2`', '`const q = { p, nivel: 2 }`'], a: 1, e: 'Spread copia os campos para um objeto novo. `const q = p` só cria outro nome para o mesmo objeto.' },
    links: [['MDN: desestruturação', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment'], ['MDN: spread', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Spread_syntax']]
  },
  /* 4 — Módulos */
  {
    d: `Cada arquivo \`.js\` é um **módulo**: o que não é exportado fica privado.

\`\`\`js
// progresso.js
export const XP_TOPICO = 20;                 // export nomeado
export function nivelPorXp(xp) { ... }
export default function Painel() { ... }     // export padrão (um por arquivo)

// App.jsx
import Painel from './Painel.jsx';           // padrão: sem chaves, qualquer nome
import { XP_TOPICO, nivelPorXp } from './progresso.js';   // nomeados: com chaves
import { useState } from 'react';            // de um pacote do npm
\`\`\`

- **npm** instala pacotes (\`npm install react\`) e o \`package.json\` lista o que o projeto usa (como o \`requirements.txt\`).
- \`node_modules/\` nunca vai para o Git.`,
    why: `O código do Arcano tem dezenas de arquivos se importando. Entender import/export é o que permite abrir um projeto React e seguir de onde vem cada função.`,
    ex: [
      { t: 'Arquivo de exemplo', lang: 'js', fixo: true, code: `// moeda.js
export const formatar = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export default function somar(lista) { return lista.reduce((a, b) => a + b, 0); }

// main.js
import somar, { formatar } from "./moeda.js";
console.log(formatar(somar([10, 20.5])));   // R$ 30,50` },
      { t: 'A função funcionando (roda aqui)', lang: 'js', code: `const formatar = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const somar = (lista) => lista.reduce((a, b) => a + b, 0);
console.log(formatar(somar([10, 20.5])));` }
    ],
    key: ['export nomeado: importa com `{ }`.', 'export default: um por arquivo, sem `{ }`.', 'npm + package.json = pip + requirements.txt.', 'node_modules fica fora do Git.'],
    q: { q: 'Como importar `nivelPorXp`, exportado com `export function nivelPorXp`?', o: ["`import nivelPorXp from './roteiro.js'`", "`import { nivelPorXp } from './roteiro.js'`", "`require nivelPorXp`", "`import * nivelPorXp`"], a: 1, e: 'Export nomeado se importa com chaves e o mesmo nome.' },
    links: [['MDN: módulos JavaScript', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules'], ['npm: o que é', 'https://docs.npmjs.com/about-npm']]
  },
  /* 5 — DOM e eventos */
  {
    d: `O **DOM** é a página HTML vista como árvore de objetos que o JavaScript pode ler e mudar.

- **Achar**: \`document.querySelector("#botao")\`, \`document.querySelectorAll(".cartao")\` (seletores CSS, os mesmos do Selenium).
- **Mudar**: \`el.textContent = "Oi"\`, \`el.classList.add("ativo")\`, \`el.style.color = "red"\`.
- **Criar**: \`document.createElement("li")\` e \`lista.append(item)\`.
- **Reagir**: \`el.addEventListener("click", (e) => ...)\`. Eventos comuns: \`click\`, \`input\`, \`submit\` (use \`e.preventDefault()\` para o formulário não recarregar a página), \`keydown\`.

O React existe para você **não** fazer isso à mão: você descreve a tela a partir do estado e ele atualiza o DOM.`,
    why: `Entender o DOM explica o que o React faz por baixo e é a mesma árvore que o Selenium navega nos robôs: \`find_element(By.CSS_SELECTOR, ".vaga")\` é um \`querySelector\`.`,
    viz: { type: 'tabs', title: 'Contador: DOM à mão × React', tabs: [
      { label: 'DOM à mão', html: '<p>Você guarda o número e atualiza o texto você mesma, em cada mudança.</p>', code: `let n = 0;
const botao = document.querySelector("#mais");
const visor = document.querySelector("#visor");
botao.addEventListener("click", () => {
  n++;
  visor.textContent = n;        // esqueceu esta linha? a tela fica errada
});`, lang: 'js' },
      { label: 'React', html: '<p>Você muda o estado; o React redesenha o que depende dele.</p>', code: `function Contador() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`, lang: 'js' }
    ] },
    ex: [
      { t: 'Lista de tarefas com DOM puro', lang: 'js', fixo: true, code: `const form = document.querySelector("form");
const lista = document.querySelector("#tarefas");

form.addEventListener("submit", (e) => {
  e.preventDefault();                       // não recarregar a página
  const texto = form.elements.tarefa.value.trim();
  if (!texto) return;
  const item = document.createElement("li");
  item.textContent = texto;
  item.addEventListener("click", () => item.classList.toggle("feita"));
  lista.append(item);
  form.reset();
});`, n: 'Para testar: abra o console do navegador (F12) em qualquer página e use `document.querySelector`.' }
    ],
    key: ['DOM = página como árvore de objetos.', 'querySelector usa seletores CSS.', 'addEventListener reage a cliques, digitação e envio.', 'submit: `e.preventDefault()`.'],
    q: { q: 'Por que usar `e.preventDefault()` no submit de um formulário?', o: ['Para validar os campos', 'Para impedir que a página recarregue e perca o estado', 'Para enviar mais rápido', 'É obrigatório em todo evento'], a: 1, e: 'O comportamento padrão do formulário é recarregar a página. Em apps JavaScript, quem trata o envio é o código.' },
    links: [['MDN: manipulando documentos', 'https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Client-side_web_APIs/Manipulating_documents'], ['MDN: eventos', 'https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Building_blocks/Events']]
  },
  /* 6 — async e fetch */
  {
    d: `Pedir algo à rede demora. Em vez de travar a tela esperando, o JavaScript devolve uma **Promise**: a promessa de um valor que chega depois.

- \`await\` espera a Promise (só dentro de função \`async\`).
- \`fetch(url)\` devolve uma Promise da resposta; \`await resp.json()\` lê o corpo.
- **Erros**: \`try/catch\` em volta do \`await\`. Lembre: \`fetch\` só falha sozinho em erro de **rede**; 404 e 500 precisam de \`if (!resp.ok)\`.
- **Em paralelo**: \`await Promise.all([fetch(a), fetch(b)])\` dispara os dois juntos.

É a mesma ideia do \`async/await\` do Python (asyncio) e do C# (\`Task\`).`,
    why: `Toda tela que carrega dados (lista de vagas, lançamentos do mês, ranking) é um \`fetch\` com \`await\`. E o "carregando…" que aparece enquanto isso é um estado esperando a Promise.`,
    viz: { type: 'sequence', title: 'Promise.all: dois pedidos ao mesmo tempo', actors: ['Seu código', 'API de vagas', 'API do GitHub'], intro: 'Clique em Reproduzir: os dois pedidos saem antes de qualquer resposta chegar.', steps: [
      { from: 0, to: 1, label: 'fetch(vagas)', note: 'Dispara o primeiro pedido e recebe uma Promise, sem esperar.' },
      { from: 0, to: 2, label: 'fetch(perfil)', note: 'Dispara o segundo logo em seguida.' },
      { from: 0, to: 0, label: 'await Promise.all', note: 'Agora espera as duas Promises. A tela continua respondendo.' },
      { from: 2, to: 0, label: '200 perfil', kind: 'res', note: 'A resposta do GitHub chega primeiro.' },
      { from: 1, to: 0, label: '200 vagas', kind: 'res', note: 'Chegou a última: o await termina com as duas respostas.' }
    ] },
    ex: [
      { t: 'Sequencial × paralelo (roda aqui)', lang: 'js', code: `const esperar = (ms, valor) => new Promise((ok) => setTimeout(() => ok(valor), ms));

let t = Date.now();
const a = await esperar(300, "A");
const b = await esperar(300, "B");
console.log("um depois do outro:", a, b, Date.now() - t, "ms");

t = Date.now();
const [c, d] = await Promise.all([esperar(300, "C"), esperar(300, "D")]);
console.log("em paralelo:", c, d, Date.now() - t, "ms");` },
      { t: 'fetch com tratamento de erro (roda aqui)', lang: 'js', code: `async function buscarUsuario(login) {
  try {
    const resp = await fetch("https://api.github.com/users/" + login);
    if (!resp.ok) throw new Error("status " + resp.status);
    const u = await resp.json();
    return \`\${u.login}: \${u.public_repos} repositórios\`;
  } catch (erro) {
    return "falhou: " + erro.message;
  }
}
console.log(await buscarUsuario("octocat"));
console.log(await buscarUsuario("um-usuario-que-nao-existe-123456"));` }
    ],
    key: ['Promise = valor que chega depois.', '`await` só dentro de `async`.', 'fetch: confira `resp.ok`; `try/catch` para rede.', '`Promise.all` roda pedidos em paralelo.'],
    q: { q: 'Duas chamadas independentes de 1 s cada, com `await` uma após a outra, levam quanto?', o: ['~1 s', '~2 s', '0 s', '~0,5 s'], a: 1, e: 'Cada `await` espera terminar antes de começar a próxima: 2 s. Com `Promise.all`, as duas rodam juntas: ~1 s.' },
    links: [['MDN: usando promises', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Using_promises'], ['MDN: usando fetch', 'https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch']]
  },
  /* 7 — Erros e console */
  {
    d: `Quando algo dá errado no navegador, o **console** (F12 → Console) é o primeiro lugar a olhar.

- \`console.log\`, \`console.error\`, \`console.table(lista)\` (mostra lista de objetos como tabela).
- **Erros comuns**:
  - \`TypeError: Cannot read properties of undefined (reading 'x')\` — você leu \`.x\` de algo que não existe (o KeyError/NullReference do JS). Resolva com \`?.\` ou checando antes.
  - \`ReferenceError: x is not defined\` — nome escrito errado ou fora do escopo (NameError do Python).
  - \`SyntaxError\` — faltou fechar \`)\` ou \`}\`.
- \`try { ... } catch (erro) { ... } finally { ... }\` e \`throw new Error("mensagem")\`.
- A aba **Network** mostra cada pedido HTTP, com status e corpo: essencial para depurar \`fetch\`.`,
    why: `"A tela ficou branca" no React quase sempre é um TypeError no console. Ler a mensagem e a linha resolve a maioria em minutos; é a mesma habilidade de ler o traceback do Python.`,
    ex: [
      { t: 'Provocar e tratar erros (roda aqui)', lang: 'js', code: `const vaga = { titulo: "Estágio" };

try {
  console.log(vaga.empresa.nome);          // empresa é undefined
} catch (erro) {
  console.log("pegou:", erro.name, "-", erro.message);
}

console.log(vaga.empresa?.nome ?? "sem empresa");   // jeito seguro

function validarBolsa(valor) {
  if (valor < 0) throw new Error("bolsa negativa: " + valor);
  return valor;
}
try { validarBolsa(-5); } catch (e) { console.log(e.message); }
finally { console.log("finally roda sempre"); }` }
    ],
    key: ['F12 → Console mostra erro e linha.', 'TypeError "reading x" = leu campo de undefined.', 'ReferenceError = nome não existe.', 'Aba Network: cada pedido, status e corpo.'],
    q: { q: '`Cannot read properties of undefined (reading \'map\')` em `vagas.map(...)`. Causa provável?', o: ['map não existe em JavaScript', '`vagas` ainda é undefined (os dados não chegaram)', 'Faltou ponto e vírgula', 'O array está vazio'], a: 1, e: 'Array vazio tem `.map`. O erro diz que `vagas` é undefined: comece o estado com `[]` ou use `vagas?.map`.' },
    links: [['MDN: erros de JavaScript', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Errors'], ['Chrome DevTools: console', 'https://developer.chrome.com/docs/devtools/console?hl=pt-br']]
  }
];
