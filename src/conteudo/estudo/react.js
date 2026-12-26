// Fase React: material de cada tópico, no formato de lição do Career-OS.
// Os exemplos usam o próprio Arcano (feito em React + Vite) como caso real.
export default [
  /* 0 — Componentes e JSX */
  {
    d: `**React** monta a tela com **componentes**: funções que recebem dados e devolvem a interface.

\`\`\`jsx
function Saudacao() {
  const nome = "Arcano";
  return <h1 className="titulo">Olá, {nome}!</h1>;
}
\`\`\`

**JSX** é HTML dentro do JavaScript, com algumas regras:
- \`{ }\` insere qualquer expressão JavaScript: \`{nome}\`, \`{xp * 2}\`.
- \`className\` em vez de \`class\`; \`onClick\` em vez de \`onclick\`.
- Toda tag fecha: \`<img />\`, \`<br />\`.
- O componente devolve **um** elemento raiz (use \`<>...</>\` para agrupar).
- Nome do componente com **letra maiúscula**: \`<Painel />\`.`,
    why: `O Arcano inteiro é uma árvore de componentes: \`App\` contém \`Topbar\`, \`Dock\`, \`Painel\`, \`Roteiro\`... Cada tela que você usa aqui é uma função dessas.`,
    ex: [
      { t: 'Componentes dentro de componentes', lang: 'jsx', fixo: true, code: `function Medalha({ texto }) {
  return <span className="medalha">✦ {texto}</span>;
}

export default function Perfil() {
  const nivel = 4;
  return (
    <>
      <h2>Nível {nivel}</h2>
      <Medalha texto="Primeira lição" />
      <Medalha texto={\`\${nivel * 120} XP\`} />
    </>
  );
}` },
      { t: 'O que o JSX vira por baixo (roda aqui)', lang: 'js', code: `// O JSX é só uma forma curta de chamar uma função que cria objetos
const criar = (tipo, props, ...filhos) => ({ tipo, props, filhos });
const tela = criar("h1", { className: "titulo" }, "Olá, ", "Arcano");
console.log(JSON.stringify(tela));`, n: 'O React compara esses objetos entre um desenho e outro e muda no DOM só o que mudou.' }
    ],
    key: ['Componente = função que devolve JSX.', '`{ }` insere JavaScript no JSX.', '`className`, `onClick`, tags sempre fechadas.', 'Nome de componente com maiúscula.'],
    q: { q: 'Por que `<painel />` não renderiza o componente `Painel`?', o: ['Faltou import do React', 'Minúscula faz o React achar que é uma tag HTML', 'JSX não aceita autofechamento', 'Precisa de className'], a: 1, e: 'Tags minúsculas são tratadas como HTML (`<div>`, `<p>`). Componentes precisam começar com maiúscula.' },
    links: [['React: seu primeiro componente', 'https://pt-br.react.dev/learn/your-first-component'], ['React: escrevendo JSX', 'https://pt-br.react.dev/learn/writing-markup-with-jsx']]
  },
  /* 1 — Props */
  {
    d: `**Props** são os parâmetros do componente: o pai passa, o filho lê.

\`\`\`jsx
<CartaoVaga titulo="Estágio em TI" bolsa={1800} remota />

function CartaoVaga({ titulo, bolsa, remota = false }) { ... }
\`\`\`

- Texto vai entre aspas; qualquer outra coisa entre \`{ }\`: números, objetos, **funções**.
- \`remota\` sozinho = \`remota={true}\`.
- Props são **só leitura**: o filho não muda o que recebeu.
- **Função como prop** é como o filho avisa o pai: \`<Botao aoClicar={() => abrir(id)} />\`.
- \`children\` é o que vai entre as tags: \`<Cartao>conteúdo</Cartao>\`.`,
    why: `No Arcano, o \`Roteiro\` recebe \`abrirLicao\` do \`App\` como prop; quando você clica numa lição, o Roteiro chama essa função, e o App troca a tela. Dados descem por props; avisos sobem por funções.`,
    ex: [
      { t: 'Dados descem, avisos sobem', lang: 'jsx', fixo: true, code: `function ListaFases({ fases, aoAbrir }) {
  return fases.map((f) => (
    <button key={f.id} onClick={() => aoAbrir(f.id)}>
      {f.titulo} · {f.feitos}/{f.total}
    </button>
  ));
}

function App() {
  const abrir = (id) => console.log("abrir fase", id);
  return <ListaFases fases={FASES} aoAbrir={abrir} />;
}` },
      { t: 'Props são só um objeto (roda aqui)', lang: 'js', code: `function CartaoVaga({ titulo, bolsa, remota = false }) {
  return \`\${titulo} · R$ \${bolsa}\${remota ? " · remota" : ""}\`;
}
console.log(CartaoVaga({ titulo: "Estágio em TI", bolsa: 1800, remota: true }));
console.log(CartaoVaga({ titulo: "Estágio em Dados", bolsa: 2000 }));` }
    ],
    key: ['Props = parâmetros do componente.', 'Texto com aspas, o resto com `{ }`.', 'Props são só leitura.', 'Função como prop leva o aviso do filho ao pai.'],
    q: { q: 'Como o componente filho avisa o pai que um botão foi clicado?', o: ['Mudando a prop recebida', 'Chamando uma função que o pai passou como prop', 'Com uma variável global', 'Não é possível'], a: 1, e: 'O pai passa uma função (`aoClicar`), e o filho a chama. Props não podem ser alteradas pelo filho.' },
    links: [['React: passando props', 'https://pt-br.react.dev/learn/passing-props-to-a-component']]
  },
  /* 2 — useState */
  {
    d: `**Estado** é a memória do componente: quando muda, o React **desenha de novo**.

\`\`\`jsx
const [aberto, setAberto] = useState(false);
\`\`\`

- \`useState(inicial)\` devolve o valor atual e a função que muda.
- **Nunca** mude direto (\`aberto = true\` ou \`lista.push(x)\`): o React não percebe. Use o setter com um valor **novo**: \`setLista([...lista, x])\`, \`setVaga({ ...vaga, bolsa: 2000 })\`.
- Se o novo depende do anterior, passe uma função: \`setN((n) => n + 1)\`.
- A mudança vale no **próximo** desenho: logo depois do \`setN\`, \`n\` ainda tem o valor antigo.
- Hooks (\`useState\`, \`useEffect\`...) só no topo do componente, nunca dentro de \`if\` ou laço.`,
    why: `A aba atual do Arcano, a lição aberta, a paleta Ctrl K aberta ou fechada: tudo é \`useState\` no \`App\`. Trocar o estado é o que troca a tela.`,
    viz: { type: 'codestep', lang: 'jsx', title: 'Um clique, um novo desenho', stateTitle: 'Estado do componente', code: `function Contador() {
  const [n, setN] = useState(0);
  return (
    <button onClick={() => setN(n + 1)}>
      Cliques: {n}
    </button>
  );
}`, steps: [
      { line: 1, vars: { n: 0 }, note: 'Primeiro desenho: useState devolve o valor inicial, 0.' },
      { line: 4, vars: { n: 0, tela: 'Cliques: 0' }, note: 'O JSX usa o n atual.' },
      { line: 3, vars: { n: 0, pedido: 'setN(1)' }, note: 'Clique: setN pede ao React o valor 1. O n deste desenho continua 0.' },
      { line: 1, vars: { n: 1 }, note: 'O React chama a função de novo. Agora useState devolve 1.' },
      { line: 4, vars: { n: 1, tela: 'Cliques: 1' }, note: 'Novo desenho; o React troca só o texto no DOM.' }
    ] },
    ex: [
      { t: 'Lista com estado, sem mutar', lang: 'jsx', fixo: true, code: `function Tarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState("");

  const adicionar = () => {
    if (!texto.trim()) return;
    setTarefas((t) => [...t, { id: Date.now(), texto, feita: false }]);
    setTexto("");
  };
  const alternar = (id) =>
    setTarefas((t) => t.map((x) => (x.id === id ? { ...x, feita: !x.feita } : x)));

  return (
    <>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button onClick={adicionar}>Adicionar</button>
      <ul>{tarefas.map((x) => <li key={x.id} onClick={() => alternar(x.id)}>{x.feita ? "✓ " : ""}{x.texto}</li>)}</ul>
    </>
  );
}` },
      { t: 'Por que não mutar (roda aqui)', lang: 'js', code: `// O React compara o valor antigo com o novo pela referência (===)
const antiga = [1, 2];
const mutada = antiga; mutada.push(3);
console.log("mutou:", antiga === mutada, "→ o React acha que nada mudou");

const original = [1, 2];
const nova = [...original, 3];
console.log("cópia:", original === nova, "→ o React vê a mudança e redesenha");` }
    ],
    key: ['`const [v, setV] = useState(inicial)`.', 'Mudou o estado → o React redesenha.', 'Nunca mute: crie array/objeto novo.', 'Depende do anterior? `setV(v => ...)`.'],
    q: { q: 'Por que `lista.push(x); setLista(lista)` pode não atualizar a tela?', o: ['push é lento', 'É o mesmo array (mesma referência); o React acha que nada mudou', 'setLista só aceita números', 'Falta useEffect'], a: 1, e: 'O React compara com `===`. Mesmo array mutado = mesma referência. Use `setLista([...lista, x])`.' },
    links: [['React: estado, a memória do componente', 'https://pt-br.react.dev/learn/state-a-components-memory'], ['React: atualizando arrays no estado', 'https://pt-br.react.dev/learn/updating-arrays-in-state']]
  },
  /* 3 — useEffect */
  {
    d: `**useEffect** roda código **depois** que o componente aparece na tela, para coisas que não são desenhar: buscar dados, ligar um timer, ouvir uma tecla, salvar no localStorage.

\`\`\`jsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);    // limpeza: roda ao sair ou antes do próximo
}, [rodando]);                        // dependências
\`\`\`

O **array de dependências** decide quando roda de novo:
- \`[]\` — só uma vez, quando aparece.
- \`[x, y]\` — quando \`x\` ou \`y\` mudam.
- sem array — depois de **todo** desenho (quase nunca é o que você quer).

A função devolvida é a **limpeza**: sem ela, timers e ouvintes se acumulam.`,
    why: `No Arcano, um useEffect salva o progresso quando ele muda, outro ouve o Ctrl K, outro liga a ponte dos flashcards e a desliga ao sair. Esquecer a limpeza é o bug clássico de "o evento dispara duas vezes".`,
    viz: { type: 'react' },
    ex: [
      { t: 'Atalho de teclado com limpeza', lang: 'jsx', fixo: true, code: `useEffect(() => {
  const tecla = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setPaleta(true); }
  };
  document.addEventListener("keydown", tecla);
  return () => document.removeEventListener("keydown", tecla);
}, []);` },
      { t: 'Salvar quando muda', lang: 'jsx', fixo: true, code: `useEffect(() => {
  localStorage.setItem("progresso", JSON.stringify(p));
}, [p]);   // roda toda vez que o progresso muda` }
    ],
    key: ['useEffect = efeito depois de desenhar.', '`[]` uma vez; `[x]` quando x muda; sem array, sempre.', 'Devolva a limpeza (remover ouvinte, parar timer).', 'Não use efeito para calcular o que dá para calcular no corpo.'],
    q: { q: 'Um ouvinte de teclado adicionado num useEffect sem limpeza dispara duas vezes. Por quê?', o: ['O teclado repete', 'Cada execução do efeito adicionou outro ouvinte sem remover o anterior', 'O React tem bug', 'Faltou preventDefault'], a: 1, e: 'Sem a função de limpeza, cada vez que o efeito roda soma mais um ouvinte. Devolva `() => removeEventListener(...)`.' },
    links: [['React: sincronizando com efeitos', 'https://pt-br.react.dev/learn/synchronizing-with-effects'], ['React: você talvez não precise de um efeito', 'https://pt-br.react.dev/learn/you-might-not-need-an-effect']]
  },
  /* 4 — Listas e condicionais */
  {
    d: `**Listas**: transforme o array em elementos com \`map\`, e dê a cada um uma **key** estável e única:

\`\`\`jsx
<ul>{vagas.map((v) => <li key={v.id}>{v.titulo}</li>)}</ul>
\`\`\`

A key diz ao React "este item é o mesmo de antes", para ele mover em vez de recriar. Use o **id** do dado; o índice do array só serve se a lista nunca muda de ordem.

**Condicionais**:
- \`{carregando && <Spinner />}\` — mostra só se verdadeiro.
- \`{erro ? <Erro /> : <Lista />}\` — um ou outro.
- \`if (!dados) return <p>Carregando…</p>;\` — saída antecipada.
- Cuidado: \`{lista.length && ...}\` mostra **0** na tela quando a lista está vazia. Use \`lista.length > 0 &&\`.`,
    why: `A trilha do Arcano é \`fases.map(...)\` com \`key={f.id}\`; cada fase mostra "Concluída" ou "Atual" com condicionais. Key errada faz o React misturar o estado de um item com o de outro.`,
    ex: [
      { t: 'Lista com estados de carregando, vazio e erro', lang: 'jsx', fixo: true, code: `function ListaVagas({ vagas, carregando, erro }) {
  if (carregando) return <p>Carregando vagas…</p>;
  if (erro) return <p className="erro">Não deu para carregar: {erro}</p>;
  if (vagas.length === 0) return <p>Nenhuma vaga nova hoje.</p>;
  return (
    <ul>
      {vagas.map((v) => (
        <li key={v.id}>
          {v.titulo} {v.remota && <span className="selo">remota</span>}
        </li>
      ))}
    </ul>
  );
}` },
      { t: 'A armadilha do 0 (roda aqui)', lang: 'js', code: `const lista = [];
console.log(lista.length && "tem itens");     // 0  → o React desenharia "0"
console.log(lista.length > 0 && "tem itens"); // false → o React não desenha nada` }
    ],
    key: ['Lista = `map` + `key` única e estável (o id).', 'Índice como key só em lista que não muda.', '`&&` para mostrar ou não; `? :` para um ou outro.', 'Trate carregando, vazio e erro.'],
    q: { q: 'Qual a melhor key para itens de uma lista de vagas que pode ser reordenada?', o: ['O índice do map', '`Math.random()`', 'O id da vaga', 'O título'], a: 2, e: 'O id é único e não muda. Índice muda quando a ordem muda; `Math.random()` muda a cada desenho; títulos podem repetir.' },
    links: [['React: renderizando listas', 'https://pt-br.react.dev/learn/rendering-lists'], ['React: renderização condicional', 'https://pt-br.react.dev/learn/conditional-rendering']]
  },
  /* 5 — Formulários */
  {
    d: `Num **input controlado**, o valor mora no estado e o input só mostra e avisa:

\`\`\`jsx
const [email, setEmail] = useState("");
<input value={email} onChange={(e) => setEmail(e.target.value)} />
\`\`\`

- \`onSubmit\` no \`<form>\` + \`e.preventDefault()\`.
- Validação: calcule a partir do estado (\`const valido = email.includes("@")\`) e desabilite o botão.
- Vários campos: um objeto no estado e um handler só, usando \`name\`:
  \`setForm({ ...form, [e.target.name]: e.target.value })\`.
- \`type="number"\` ainda entrega **texto**: converta com \`Number(...)\`.`,
    why: `O formulário de novo lançamento do Planejador é exatamente isso: valor, data, categoria e caixinha controlados pelo estado, validados antes de virar um INSERT no Supabase.`,
    ex: [
      { t: 'Formulário de lançamento', lang: 'jsx', fixo: true, code: `function NovoLancamento({ aoSalvar }) {
  const [form, setForm] = useState({ nome: "", valor: "", tipo: "out" });
  const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const valor = Number(form.valor);
  const valido = form.nome.trim() && valor > 0;

  return (
    <form onSubmit={(e) => { e.preventDefault(); aoSalvar({ ...form, valor }); }}>
      <input name="nome" value={form.nome} onChange={mudar} placeholder="Descrição" />
      <input name="valor" type="number" value={form.valor} onChange={mudar} />
      <select name="tipo" value={form.tipo} onChange={mudar}>
        <option value="out">Saída</option>
        <option value="in">Entrada</option>
      </select>
      <button disabled={!valido}>Salvar</button>
    </form>
  );
}` },
      { t: 'O handler único, sem React (roda aqui)', lang: 'js', code: `let form = { nome: "", valor: "" };
const mudar = (name, value) => { form = { ...form, [name]: value }; };
mudar("nome", "Mercado");
mudar("valor", "182.40");
console.log(form, "→ valor numérico:", Number(form.valor));` }
    ],
    key: ['Input controlado: `value` + `onChange` com estado.', 'onSubmit + preventDefault.', 'Validação calculada do estado.', 'type="number" entrega texto: converta.'],
    q: { q: 'Um input com `value={nome}` e sem `onChange` acontece o quê?', o: ['Funciona normal', 'Fica travado: o valor vem do estado, que nunca muda', 'Apaga o texto', 'Dá erro de compilação'], a: 1, e: 'Controlado sem onChange = o React sempre mostra `nome`, que não muda. O React avisa no console.' },
    links: [['React: reagindo a entradas com estado', 'https://pt-br.react.dev/learn/reacting-to-input-with-state'], ['React: <input>', 'https://pt-br.react.dev/reference/react-dom/components/input']]
  },
  /* 6 — Buscar dados */
  {
    d: `O padrão para carregar dados de uma API num componente:

1. Três estados: **dados**, **carregando** e **erro**.
2. Um \`useEffect\` que chama \`fetch\` quando o componente aparece (ou quando um filtro muda).
3. Desenhar cada situação.
4. **Cancelar** se o componente sair antes da resposta (flag \`ativo\` ou \`AbortController\`), para não gravar estado em componente que já sumiu e para não mostrar resposta velha.

Em projetos maiores, bibliotecas como **TanStack Query** cuidam de cache, recarregar e repetir; com Supabase, a chamada é \`supabase.from(...).select()\` no lugar do fetch.`,
    why: `É o encontro de tudo: fetch e async (JavaScript), status e JSON (APIs), useState e useEffect (React). Uma tela de vagas, de lançamentos ou de ranking é sempre este esqueleto.`,
    ex: [
      { t: 'O esqueleto completo', lang: 'jsx', fixo: true, code: `function Repos({ usuario }) {
  const [repos, setRepos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const controle = new AbortController();
    setCarregando(true); setErro(null);
    fetch(\`https://api.github.com/users/\${usuario}/repos\`, { signal: controle.signal })
      .then((r) => { if (!r.ok) throw new Error("status " + r.status); return r.json(); })
      .then(setRepos)
      .catch((e) => { if (e.name !== "AbortError") setErro(e.message); })
      .finally(() => setCarregando(false));
    return () => controle.abort();       // trocou de usuário ou saiu: cancela
  }, [usuario]);

  if (carregando) return <p>Carregando…</p>;
  if (erro) return <p>Erro: {erro}</p>;
  return <ul>{repos.map((r) => <li key={r.id}>{r.name}</li>)}</ul>;
}` },
      { t: 'A parte do fetch, rodando (roda aqui)', lang: 'js', code: `const controle = new AbortController();
const pedido = fetch("https://api.github.com/users/octocat/repos", { signal: controle.signal })
  .then((r) => r.json())
  .then((repos) => console.log(repos.length, "repositórios:", repos.slice(0, 3).map((r) => r.name)))
  .catch((e) => console.log("cancelado?", e.name));
await pedido;

const outro = fetch("https://api.github.com/users/octocat", { signal: AbortSignal.timeout(1) })
  .catch((e) => console.log("com 1 ms de limite:", e.name));
await outro;` }
    ],
    key: ['Três estados: dados, carregando, erro.', 'fetch no useEffect, com dependências certas.', 'Cancele com AbortController na limpeza.', 'Confira `r.ok` antes do `json()`.'],
    q: { q: 'Por que cancelar o fetch na limpeza do efeito?', o: ['Para economizar bateria', 'Para não usar uma resposta velha depois que o usuário mudou de filtro ou saiu', 'O React exige', 'Para o fetch ficar mais rápido'], a: 1, e: 'Se o filtro muda rápido, respostas podem chegar fora de ordem. Cancelar o pedido antigo garante que a tela mostra o pedido certo.' },
    links: [['React: buscando dados com efeitos', 'https://pt-br.react.dev/learn/synchronizing-with-effects#fetching-data'], ['TanStack Query', 'https://tanstack.com/query/latest']]
  },
  /* 7 — Custom hooks e Vite */
  {
    d: `**Custom hook** é uma função que começa com \`use\` e usa outros hooks: o jeito de reaproveitar **lógica com estado** entre componentes.

\`\`\`jsx
function useLocalStorage(chave, inicial) {
  const [valor, setValor] = useState(() => JSON.parse(localStorage.getItem(chave)) ?? inicial);
  useEffect(() => { localStorage.setItem(chave, JSON.stringify(valor)); }, [chave, valor]);
  return [valor, setValor];
}
\`\`\`

**Vite** é a ferramenta que roda e empacota o projeto:
- \`npm create vite@latest\` → \`npm install\` → \`npm run dev\` (servidor local que recarrega na hora).
- \`npm run build\` gera a pasta \`dist/\`: HTML, JS e CSS otimizados, prontos para publicar.
- Variáveis públicas em \`.env\` com prefixo \`VITE_\` (\`import.meta.env.VITE_SUPABASE_URL\`). Tudo com \`VITE_\` vai para o navegador: **nunca** ponha segredo ali.
- Publicar: subir o \`dist/\` num host estático (Cloudflare, Netlify, Vercel, GitHub Pages).`,
    why: `O Arcano é React + Vite publicado na Cloudflare: \`npm run build\` e o \`dist/\` sobe. O \`usePalco\` da cena 3D e o \`useEstadoMotores\` dos executores de código são custom hooks.`,
    viz: { type: 'terminal', title: 'Do zero ao site no ar', host: 'projeto@vite', intro: 'Clique nos comandos na ordem.', cmds: [
      { cmd: 'npm create vite@latest meu-app -- --template react', out: 'Scaffolding project in ./meu-app...\nDone. Now run:\n  cd meu-app\n  npm install\n  npm run dev', note: 'cria a estrutura do projeto' },
      { cmd: 'npm install', out: 'added 214 packages in 9s', note: 'baixa as dependências do package.json para node_modules/' },
      { cmd: 'npm run dev', out: '  VITE v5.4.0  ready in 312 ms\n  ➜  Local:   http://localhost:5173/', note: 'servidor local: salvou o arquivo, a tela atualiza' },
      { cmd: 'npm run build', out: 'vite v5.4.0 building for production...\n✓ 34 modules transformed.\ndist/index.html                 0.46 kB\ndist/assets/index-a1b2c3.css    1.39 kB\ndist/assets/index-d4e5f6.js   143.36 kB │ gzip: 46.10 kB\n✓ built in 1.21s', note: 'o dist/ é o site pronto para publicar' }
    ] },
    ex: [
      { t: 'Um custom hook de timer (como o do Pomodoro)', lang: 'jsx', fixo: true, code: `function useContagem(segundos, rodando) {
  const [resta, setResta] = useState(segundos);
  useEffect(() => { setResta(segundos); }, [segundos]);
  useEffect(() => {
    if (!rodando) return;
    const id = setInterval(() => setResta((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [rodando]);
  return resta;
}

// em qualquer componente:
const resta = useContagem(25 * 60, rodando);` }
    ],
    key: ['Custom hook = função `useAlgo` que usa hooks.', 'Reaproveita lógica com estado, não visual.', '`npm run dev` para trabalhar; `npm run build` gera o `dist/`.', '`VITE_` vai para o navegador: nada secreto.'],
    q: { q: 'Uma chave secreta foi colocada em `VITE_API_SECRET`. Qual o problema?', o: ['Nenhum, o .env é privado', 'Variáveis VITE_ são embutidas no JavaScript público do site', 'O Vite não lê variáveis', 'Só funciona em produção'], a: 1, e: 'O Vite copia as variáveis com prefixo VITE_ para o código que vai ao navegador. Qualquer pessoa consegue ler.' },
    links: [['React: reutilizando lógica com hooks customizados', 'https://pt-br.react.dev/learn/reusing-logic-with-custom-hooks'], ['Vite: primeiros passos', 'https://vite.dev/guide/'], ['Vite: variáveis de ambiente', 'https://vite.dev/guide/env-and-mode']]
  }
];
