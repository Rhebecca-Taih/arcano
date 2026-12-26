// Fase APIs REST e HTTP: material de cada tópico, no formato de lição do Career-OS.
// Exemplos em JavaScript fazem pedidos HTTP de verdade (APIs públicas de teste);
// exemplos com requests (Python) são para rodar no computador.
export default [
  /* 0 — HTTP */
  {
    d: `**HTTP** é a conversa da web: o **cliente** (navegador, robô, app) manda um **pedido** (request) e o **servidor** devolve uma **resposta** (response). Cada pedido é independente: o servidor não "lembra" do anterior (por isso os tokens vão em todo pedido).

Um pedido tem:
- **Método** — a ação: \`GET\`, \`POST\`...
- **URL** — o endereço: \`https://api.github.com/users/octocat\`.
- **Headers** — informações extras: \`Accept: application/json\`, \`Authorization: Bearer ...\`.
- **Corpo** (opcional) — os dados enviados, quase sempre JSON.

A resposta traz um **código de status** (\`200\`, \`404\`...), headers e o corpo.`,
    why: `Todo dado que o vagas-bot busca (Gupy, Greenhouse, Firestore) e toda mensagem que ele manda ao Telegram é um pedido HTTP. Quando algo falha, a primeira pergunta é sempre: qual pedido saiu e qual status voltou?`,
    viz: { type: 'sequence', title: 'Um pedido HTTP', actors: ['Cliente', 'Servidor'], intro: 'Clique em Reproduzir.', steps: [
      { from: 0, to: 1, label: 'GET /users/octocat', note: 'Método + caminho. Headers dizem que o cliente aceita JSON.' },
      { from: 1, to: 1, label: 'busca o usuário', note: 'O servidor processa: consulta o banco, monta a resposta.' },
      { from: 1, to: 0, label: '200 OK + JSON', kind: 'res', note: 'Status 200 e o corpo em JSON com os dados.' },
      { from: 0, to: 1, label: 'GET /users/nao-existe', note: 'Outro pedido, independente do primeiro.' },
      { from: 1, to: 0, label: '404 Not Found', kind: 'err', note: 'Status 404: o recurso não existe. O corpo explica o erro.' }
    ] },
    ex: [
      { t: 'Um pedido de verdade (roda aqui)', lang: 'js', code: `const resp = await fetch("https://api.github.com/users/octocat");
console.log("status:", resp.status);
console.log("tipo:", resp.headers.get("content-type"));
const dados = await resp.json();
console.log(dados.name, "·", dados.public_repos, "repositórios");`, n: 'Precisa de internet. É um GET para a API pública do GitHub.' }
    ],
    key: ['Cliente pede, servidor responde.', 'Pedido = método + URL + headers + corpo.', 'Resposta = status + headers + corpo.', 'Cada pedido é independente (sem memória).'],
    q: { q: 'Por que o token de login vai em todo pedido?', o: ['Para deixar mais rápido', 'Porque o HTTP não guarda memória entre pedidos', 'Porque o token expira a cada pedido', 'Não vai: só no primeiro'], a: 1, e: 'HTTP é sem estado (stateless). O servidor só sabe quem é você pelo que vem no próprio pedido.' },
    links: [['MDN: visão geral do HTTP', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Overview'], ['MDN: mensagens HTTP', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Messages']]
  },
  /* 1 — API e REST */
  {
    d: `**API** (Application Programming Interface) é a "porta" que um sistema abre para outro **programa** conversar com ele. Um site é feito para pessoas; uma API é feita para código, e responde em JSON.

**REST** é o estilo mais comum de API web:
- Cada coisa é um **recurso** com URL própria: \`/users/octocat\`, \`/repos/dono/projeto/issues\`.
- **Coleção** e **item**: \`/posts\` (todos) e \`/posts/1\` (um).
- A **ação** vem do método HTTP, não da URL: \`DELETE /posts/1\`, e não \`/apagarPost?id=1\`.
- Filtros vão na **query string**: \`/posts?userId=1\`.`,
    why: `Usar a API em vez de raspar o HTML é a decisão mais importante de um robô: o JSON oficial é estável, o HTML muda quando o site troca o visual. No vagas-bot, Gupy e Greenhouse entram por API; LinkedIn, que não tem API aberta, entra por scraping.`,
    viz: { type: 'tabs', title: 'API × scraping × navegador', tabs: [
      { label: 'API', html: '<p>O site entrega JSON oficial. Estável e rápido. Use sempre que existir.</p>', code: 'GET https://api.exemplo.com/vagas?pagina=1\n→ [{"titulo": "Estágio em TI", "cidade": "Remoto"}]', lang: 'text' },
      { label: 'Scraping', html: '<p>Baixa o HTML e extrai o texto. Quebra quando o site muda o layout.</p>', code: 'GET https://exemplo.com/vagas\n→ <div class="card"><h3>Estágio em TI</h3>...', lang: 'text' },
      { label: 'Navegador (RPA)', html: '<p>Um navegador de verdade clica e digita (Selenium). Para páginas com login e muito JavaScript.</p>', code: 'driver.get(url)\ndriver.find_element(By.ID, "buscar").click()', lang: 'python' }
    ] },
    ex: [
      { t: 'Coleção, item e filtro (roda aqui)', lang: 'js', code: `const base = "https://jsonplaceholder.typicode.com";

const todos = await (await fetch(base + "/posts")).json();
console.log("coleção:", todos.length, "posts");

const um = await (await fetch(base + "/posts/1")).json();
console.log("item:", um.title);

const doUsuario = await (await fetch(base + "/posts?userId=2")).json();
console.log("filtro userId=2:", doUsuario.length, "posts");`, n: 'JSONPlaceholder é uma API falsa, feita para treinar.' }
    ],
    key: ['API = porta para programas, responde em JSON.', 'REST: recurso tem URL; ação é o método.', '`/posts` é coleção; `/posts/1` é item.', 'Filtros na query string: `?userId=1`.'],
    q: { q: 'Qual URL segue o estilo REST para apagar a vaga 42?', o: ['`GET /apagarVaga?id=42`', '`DELETE /vagas/42`', '`POST /vagas/apagar/42`', '`GET /vagas/42/delete`'], a: 1, e: 'Em REST a URL nomeia o recurso (`/vagas/42`) e o método diz a ação (`DELETE`).' },
    links: [['MDN: REST', 'https://developer.mozilla.org/pt-BR/docs/Glossary/REST'], ['JSONPlaceholder', 'https://jsonplaceholder.typicode.com/']]
  },
  /* 2 — Métodos */
  {
    d: `| Método | Para quê | Tem corpo? | Exemplo |
| --- | --- | --- | --- |
| \`GET\` | ler | não | \`GET /posts/1\` |
| \`POST\` | criar (ou ação) | sim | \`POST /posts\` |
| \`PUT\` | substituir inteiro | sim | \`PUT /posts/1\` |
| \`PATCH\` | alterar parte | sim | \`PATCH /posts/1\` |
| \`DELETE\` | apagar | não | \`DELETE /posts/1\` |

- **GET nunca altera nada**: pode ser repetido, guardado em cache, aberto no navegador.
- **Idempotente** = repetir dá o mesmo resultado. GET, PUT e DELETE são; POST não (dois POST criam dois itens).
- Na prática, POST também é usado para "ações" e consultas complexas: o vagas-bot usa POST para mandar mensagem ao Telegram e para consultar o Firestore.`,
    why: `Saber se um pedido pode ser repetido decide a retentativa: repetir um GET que falhou é seguro; repetir um POST de "enviar mensagem" pode mandar a vaga duas vezes. Por isso o vagas-bot guarda um histórico do que já enviou.`,
    ex: [
      { t: 'Os cinco métodos (roda aqui)', lang: 'js', code: `const base = "https://jsonplaceholder.typicode.com/posts";
const json = { "Content-Type": "application/json" };

const criado = await (await fetch(base, { method: "POST", headers: json,
  body: JSON.stringify({ title: "Estudar APIs", body: "hoje", userId: 1 }) })).json();
console.log("POST criou id", criado.id);

const trocado = await (await fetch(base + "/1", { method: "PUT", headers: json,
  body: JSON.stringify({ id: 1, title: "Título novo", body: "tudo", userId: 1 }) })).json();
console.log("PUT:", trocado.title);

const parte = await (await fetch(base + "/1", { method: "PATCH", headers: json,
  body: JSON.stringify({ title: "Só o título" }) })).json();
console.log("PATCH:", parte.title, "| corpo mantido:", parte.body.slice(0, 20) + "...");

const apagado = await fetch(base + "/1", { method: "DELETE" });
console.log("DELETE status:", apagado.status);`, n: 'A API de treino finge salvar: responde como se tivesse gravado, mas nada muda de verdade.' }
    ],
    key: ['GET lê, POST cria, PUT substitui, PATCH altera parte, DELETE apaga.', 'GET nunca muda dados.', 'Idempotente: repetir não muda o resultado (GET, PUT, DELETE).', 'POST repetido pode duplicar.'],
    q: { q: 'Um envio por POST falhou por timeout. Por que reenviar exige cuidado?', o: ['POST não pode ser repetido nunca', 'O primeiro pode ter chegado; repetir pode duplicar', 'Timeout apaga o pedido', 'POST não tem corpo'], a: 1, e: 'Timeout não garante que o servidor não recebeu. POST não é idempotente: repetir pode criar duas vezes. Histórico ou chave de idempotência resolvem.' },
    links: [['MDN: métodos HTTP', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Methods'], ['MDN: idempotente', 'https://developer.mozilla.org/pt-BR/docs/Glossary/Idempotent']]
  },
  /* 3 — Status */
  {
    d: `O **código de status** diz como o pedido terminou. O primeiro dígito é a família:

| Família | Significa | Os que mais aparecem |
| --- | --- | --- |
| **2xx** | deu certo | \`200\` ok · \`201\` criado · \`204\` sem conteúdo |
| **3xx** | vá para outro lugar | \`301\` mudou de endereço · \`304\` não mudou (cache) |
| **4xx** | **erro de quem pediu** | \`400\` pedido malformado · \`401\` sem login/token errado · \`403\` proibido · \`404\` não existe · \`429\` **muitos pedidos** |
| **5xx** | **erro do servidor** | \`500\` erro interno · \`502\`/\`503\` fora do ar |

- **4xx: não adianta repetir igual**: corrija o pedido. Exceção: \`429\`, que pede para **esperar** (o header \`Retry-After\` diz quanto).
- **5xx: vale tentar de novo** depois de um tempo.`,
    why: `O Telegram responde \`429\` com \`retry_after\` quando o bot manda mensagens rápido demais. Tratar cada família de um jeito (corrigir, esperar ou tentar de novo) é o que separa um robô que trava de um que se recupera sozinho.`,
    ex: [
      { t: 'Ver o status antes de ler o corpo (roda aqui)', lang: 'js', code: `const testar = async (url) => {
  const r = await fetch(url);
  const familia = { 2: "deu certo", 4: "erro de quem pediu", 5: "erro do servidor" }[String(r.status)[0]];
  console.log(r.status, r.ok ? "ok" : "falhou", "→", familia, "·", url.split(".com")[1]);
};
await testar("https://jsonplaceholder.typicode.com/posts/1");
await testar("https://jsonplaceholder.typicode.com/posts/99999");
await testar("https://api.github.com/user");`, n: '`fetch` **não** lança erro em 404 ou 500: confira `resp.ok` sempre.' },
      { t: 'Em Python: raise_for_status', lang: 'python', fixo: true, code: `import requests

resp = requests.get("https://api.github.com/user", timeout=10)
print(resp.status_code)        # 401: sem token
resp.raise_for_status()        # vira exceção HTTPError em 4xx e 5xx` }
    ],
    key: ['2xx deu certo; 4xx erro de quem pediu; 5xx erro do servidor.', '401 = sem login; 403 = logado mas proibido; 404 = não existe.', '429 = espere (Retry-After).', 'fetch não lança erro em 4xx/5xx: confira `ok`.'],
    q: { q: 'Qual erro vale repetir depois de esperar?', o: ['400', '401', '404', '503'], a: 3, e: '503 é o servidor indisponível no momento: tentar de novo depois faz sentido. 400, 401 e 404 vão falhar igual até o pedido mudar.' },
    links: [['MDN: códigos de status', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status'], ['http.cat: os status com gatos', 'https://http.cat/']]
  },
  /* 4 — Headers e autenticação */
  {
    d: `**Headers** são pares \`Nome: valor\` que acompanham pedido e resposta:

- \`Content-Type: application/json\` — "o corpo que estou mandando é JSON".
- \`Accept: application/json\` — "quero receber JSON".
- \`User-Agent\` — quem está pedindo (sites bloqueiam robôs sem User-Agent de navegador).
- \`Authorization: Bearer <token>\` — **quem é você**.

Formas de autenticar numa API:
- **Chave de API** — um texto fixo (no header ou na URL, como a do Firestore \`?key=...\`).
- **Token Bearer** — recebido no login, com validade (é o que o Supabase usa).
- **Token na URL** — o Telegram põe o token do bot no caminho: \`/bot<token>/sendMessage\`. Por isso a URL do Telegram nunca deve aparecer em log.`,
    why: `Um 401 quase sempre é header de autenticação faltando ou errado. E um token que vaza em log, print ou commit dá a qualquer pessoa o poder de agir como o seu robô.`,
    ex: [
      { t: 'Ler headers da resposta (roda aqui)', lang: 'js', code: `const r = await fetch("https://api.github.com/rate_limit");
console.log("content-type:", r.headers.get("content-type"));
console.log("limite por hora:", r.headers.get("x-ratelimit-limit"));
console.log("restantes:", r.headers.get("x-ratelimit-remaining"));`, n: 'A API do GitHub conta quantos pedidos você ainda pode fazer nesta hora, sem token.' },
      { t: 'Mandar headers com requests', lang: 'python', fixo: true, code: `import os, requests

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('API_TOKEN')}",
}
resp = requests.get("https://api.exemplo.com/vagas", headers=headers, timeout=30)` }
    ],
    key: ['Headers = metadados do pedido e da resposta.', 'Content-Type diz o formato do corpo.', 'Authorization: Bearer <token> identifica quem pede.', 'Token em URL ou log é vazamento.'],
    q: { q: 'Logado, a API responde 403 ao apagar um item de outra pessoa. O que significa?', o: ['Token inválido', 'Autenticado, mas sem permissão para essa ação', 'O item não existe', 'O servidor caiu'], a: 1, e: '401 é "não sei quem é você"; 403 é "sei quem é, mas não pode".' },
    links: [['MDN: headers HTTP', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Headers'], ['MDN: autenticação HTTP', 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Authentication']]
  },
  /* 5 — JSON */
  {
    d: `**JSON** é o formato de texto das APIs: objetos \`{}\`, listas \`[]\`, texto entre **aspas duplas**, números, \`true\`/\`false\` e \`null\`.

| JSON | Python | C# | JavaScript |
| --- | --- | --- | --- |
| objeto \`{}\` | \`dict\` | classe / \`Dictionary\` | objeto |
| lista \`[]\` | \`list\` | \`List<T>\` | array |
| \`null\` | \`None\` | \`null\` | \`null\` |

- **Ler** (texto → dados): \`json.loads\` · \`JsonSerializer.Deserialize\` · \`JSON.parse\` (ou \`resp.json()\`).
- **Escrever** (dados → texto): \`json.dumps\` · \`JsonSerializer.Serialize\` · \`JSON.stringify\`.
- Use \`.get("campo")\` em Python quando o campo pode faltar: APIs mudam.`,
    why: `A resposta de uma API de vagas é um JSON grande e aninhado. O trabalho do robô é navegar nele (\`dados["jobs"][0]["title"]\`) e transformar no formato que ele usa. Campo faltando é a causa número 1 de KeyError em robô.`,
    ex: [
      { t: 'Navegar num JSON de vagas (roda aqui)', lang: 'python', code: `import json

resposta = '''{"total": 2, "jobs": [
  {"title": "Estágio em Desenvolvimento", "location": {"city": "Remoto"}, "salary": null},
  {"title": "Estágio em Dados", "location": {"city": "São Paulo"}}
]}'''

dados = json.loads(resposta)
for vaga in dados["jobs"]:
    salario = vaga.get("salary") or "não informado"
    print(f'{vaga["title"]} · {vaga["location"]["city"]} · {salario}')

print(json.dumps({"enviadas": 2, "ok": True}, ensure_ascii=False))` },
      { t: 'O mesmo em JavaScript', lang: 'js', code: `const dados = JSON.parse('{"jobs": [{"title": "Estágio", "salary": null}]}');
for (const vaga of dados.jobs) console.log(vaga.title, vaga.salary ?? "não informado");
console.log(JSON.stringify({ enviadas: 1, ok: true }));` }
    ],
    key: ['JSON = objetos, listas, texto, número, booleano, null.', 'Aspas sempre duplas.', 'loads/parse lê; dumps/stringify escreve.', 'Campo opcional: `.get()` ou `??`.'],
    q: { q: 'Qual destes é JSON válido?', o: ["`{'nome': 'Ana'}`", '`{"nome": "Ana", "ativa": true}`', '`{nome: "Ana"}`', '`{"nome": "Ana",}`'], a: 1, e: 'JSON exige aspas duplas nas chaves e nos textos e não aceita vírgula sobrando no fim.' },
    links: [['MDN: trabalhando com JSON', 'https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Objects/JSON'], ['Python: json', 'https://docs.python.org/pt-br/3/library/json.html']]
  },
  /* 6 — requests */
  {
    d: `**requests** é a biblioteca mais usada para HTTP em Python (\`pip install requests\`).

- \`requests.get(url, params={...}, headers={...}, timeout=30)\`
- \`requests.post(url, json={...}, timeout=30)\` — \`json=\` já transforma o dict em JSON e põe o Content-Type.
- \`resp.status_code\`, \`resp.json()\`, \`resp.text\`, \`resp.headers\`.
- \`resp.raise_for_status()\` — vira exceção em 4xx e 5xx.
- \`requests.Session()\` — reaproveita a conexão e os headers entre pedidos (mais rápido para várias páginas).
- Erros de rede: \`requests.RequestException\` (pai de \`ConnectionError\`, \`Timeout\`...).

No C#, o equivalente é o \`HttpClient\`; no JavaScript, o \`fetch\`.`,
    why: `Cada fonte do vagas-bot abre uma Session com headers de navegador e pagina a busca; o envio ao Telegram é um \`requests.post\`. Ler esse código fica fácil quando cada peça acima é familiar.`,
    ex: [
      { t: 'Buscar com parâmetros e tratar erro', lang: 'python', fixo: true, code: `import requests

sessao = requests.Session()
sessao.headers.update({"User-Agent": "Mozilla/5.0", "Accept": "application/json"})

try:
    resp = sessao.get("https://api.github.com/search/repositories",
                      params={"q": "language:python", "per_page": 3}, timeout=30)
    resp.raise_for_status()
    for repo in resp.json()["items"]:
        print(repo["full_name"], "★", repo["stargazers_count"])
except requests.RequestException as erro:
    print("Falhou:", erro)`, n: 'Rode no seu computador (`pip install requests`). O Python do navegador não abre conexões.' },
      { t: 'A mesma busca com fetch (roda aqui)', lang: 'js', code: `const url = new URL("https://api.github.com/search/repositories");
url.search = new URLSearchParams({ q: "language:python", per_page: 3 });
const r = await fetch(url);
if (!r.ok) throw new Error("status " + r.status);
for (const repo of (await r.json()).items) console.log(repo.full_name, "★", repo.stargazers_count);` },
      { t: 'O mesmo em C#', lang: 'csharp', fixo: true, code: `using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(30) };
http.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0");
var resp = await http.GetAsync("https://api.github.com/users/octocat");
resp.EnsureSuccessStatusCode();
Console.WriteLine(await resp.Content.ReadAsStringAsync());` }
    ],
    key: ['get/post com `params=`, `json=`, `headers=`, `timeout=`.', '`raise_for_status()` transforma 4xx/5xx em exceção.', 'Session reaproveita conexão e headers.', 'C#: HttpClient. JS: fetch.'],
    q: { q: 'Qual a diferença entre `json=dados` e `data=dados` no requests.post?', o: ['Nenhuma', '`json=` converte para JSON e põe Content-Type: application/json', '`data=` é mais seguro', '`json=` só serve para GET'], a: 1, e: '`json=` serializa e marca o corpo como JSON. `data=` manda como formulário.' },
    links: [['requests: guia rápido', 'https://requests.readthedocs.io/pt_BR/latest/user/quickstart.html'], ['C#: HttpClient', 'https://learn.microsoft.com/pt-br/dotnet/fundamentals/networking/http/httpclient']]
  },
  /* 7 — Timeout e retentativa */
  {
    d: `A rede falha. Um robô robusto se protege de três jeitos:

1. **Timeout** — tempo máximo de espera (\`timeout=30\`). **Sem timeout, um pedido travado trava o programa para sempre.** O requests não tem timeout padrão.
2. **Retentativa (retry)** — se falhou por motivo passageiro (rede, 5xx, 429), tenta de novo um número **limitado** de vezes.
3. **Backoff** — cada tentativa espera **mais** que a anterior (5 s, 10 s, 15 s… ou 1, 2, 4, 8). Isso dá tempo para o serviço voltar, sem bombardear.

Não repita erro de quem pediu (400, 401, 404): vai falhar igual. Em 429, respeite o \`Retry-After\`.`,
    why: `No vagas-bot, o envio ao Telegram tenta até 3 vezes com \`time.sleep(5 * tentativa)\` e, ao receber 429, espera o \`retry_after\` que a API mandou. Sem isso, uma instabilidade de 10 segundos faria vagas se perderem.`,
    viz: { type: 'codestep', lang: 'python', title: 'Retentativa com backoff, passo a passo', stateTitle: 'Estado', code: `for tentativa in range(1, 4):
    try:
        resp = enviar(mensagem)       # pode falhar
        resp.raise_for_status()
        break                         # deu certo: sai do laço
    except Erro:
        if tentativa == 3: raise      # desistiu
        time.sleep(5 * tentativa)     # 5 s, depois 10 s`, steps: [
      { line: 0, vars: { tentativa: 1 }, note: 'Primeira tentativa.' },
      { line: 2, vars: { tentativa: 1, resp: { v: 'timeout', s: 'err' } }, note: 'A rede oscilou: exceção.' },
      { line: 7, vars: { tentativa: 1, espera: '5 s' }, note: 'Espera 5 segundos antes de tentar de novo.' },
      { line: 2, vars: { tentativa: 2, resp: { v: '503', s: 'err' } }, note: 'Servidor ainda indisponível.' },
      { line: 7, vars: { tentativa: 2, espera: '10 s' }, note: 'Backoff: espera mais desta vez.' },
      { line: 4, vars: { tentativa: 3, resp: '200 OK' }, note: 'Na terceira deu certo: break sai do laço.' }
    ] },
    ex: [
      { t: 'Retentativa simulada (roda aqui)', lang: 'python', code: `import random, time

random.seed(3)
def enviar():
    if random.random() < 0.6:
        raise ConnectionError("rede instável")
    return "200 OK"

for tentativa in range(1, 5):
    try:
        print(f"tentativa {tentativa}:", enviar())
        break
    except ConnectionError as erro:
        espera = 0.1 * 2 ** (tentativa - 1)   # backoff exponencial (curto, para a demo)
        print(f"tentativa {tentativa} falhou ({erro}); esperando {espera:.1f}s")
        time.sleep(espera)
else:
    print("desisti depois de 4 tentativas")` },
      { t: 'Tratando 429 do jeito certo', lang: 'python', fixo: true, code: `resp = requests.post(url, json=mensagem, timeout=30)
if resp.status_code == 429:
    espera = resp.json().get("parameters", {}).get("retry_after", 5)
    time.sleep(espera)          # o próprio servidor disse quanto esperar` }
    ],
    key: ['Sempre `timeout=`: sem ele o programa pode travar para sempre.', 'Repita só falha passageira: rede, 5xx, 429.', 'Backoff: espere mais a cada tentativa.', 'Limite as tentativas e registre a desistência.'],
    q: { q: 'O que acontece com `requests.get(url)` sem timeout se o servidor nunca responde?', o: ['Dá erro em 30 s', 'Espera para sempre', 'Tenta de novo sozinho', 'Volta 504'], a: 1, e: 'O requests não tem timeout padrão. Sem `timeout=`, o programa fica parado esperando indefinidamente.' },
    links: [['requests: timeouts', 'https://requests.readthedocs.io/en/latest/user/advanced/#timeouts'], ['Backoff exponencial (AWS)', 'https://aws.amazon.com/pt/builders-library/timeouts-retries-and-backoff-with-jitter/']]
  },
  /* 8 — .env e segredos */
  {
    d: `**Segredo** é tudo que dá acesso: token de bot, chave de API, senha de banco. Segredo **nunca** vai no código, porque código vai para o GitHub.

- **Variável de ambiente** — valor que o sistema entrega ao programa: \`os.getenv("TELEGRAM_TOKEN")\`.
- **\`.env\`** — arquivo local com \`NOME=valor\` por linha; a biblioteca \`python-dotenv\` carrega para o ambiente. O \`.env\` entra no \`.gitignore\`.
- **GitHub Secrets** — onde os segredos moram no GitHub Actions; o workflow passa para o ambiente com \`\${{ secrets.NOME }}\`.
- Mesmo código nos dois lugares: no computador o valor vem do \`.env\`; no Actions, dos Secrets.

Vazou? **Revogue e gere outro** na hora. Apagar o commit não basta: o histórico e os robôs de varredura já viram.`,
    why: `O vagas-bot roda com tokens do Telegram e do Firestore. Ele carrega \`sensivel/.env\` no computador e, no GitHub, recebe os mesmos nomes pelos Secrets, sem mudar uma linha de código.`,
    ex: [
      { t: 'Ler do ambiente com valor padrão (roda aqui)', lang: 'python', code: `import os

os.environ["TELEGRAM_TOKEN"] = "123:abc"       # simula o que o .env faria

token = os.getenv("TELEGRAM_TOKEN")
modo = os.getenv("MODO", "producao")           # padrão se não existir
print("token carregado:", token[:4] + "…")     # nunca imprima o segredo inteiro
print("modo:", modo)

if not os.getenv("FIRESTORE_KEY"):
    print("Falta FIRESTORE_KEY: confira o .env ou os Secrets")` },
      { t: 'Arquivos do projeto', lang: 'text', code: `# sensivel/.env  (fica só no computador)
TELEGRAM_TOKEN=123456:ABC-seu-token
FIRESTORE_KEY=AIza...

# .gitignore
sensivel/.env
.env

# no código
from dotenv import load_dotenv
load_dotenv("sensivel/.env")    # no GitHub não acha nada e segue com os Secrets` }
    ],
    key: ['Segredo nunca no código.', '`.env` local + `.gitignore`.', 'No Actions: Secrets → variáveis de ambiente.', 'Vazou: revogue e gere outro.'],
    q: { q: 'Um token foi commitado por engano e o commit foi apagado logo depois. Está resolvido?', o: ['Sim, sumiu do repositório', 'Não: o token precisa ser revogado e trocado', 'Sim, se o repositório for privado', 'Só se ninguém clonou'], a: 1, e: 'Robôs varrem o GitHub em segundos e o histórico guarda cópias. A única correção segura é invalidar o token.' },
    links: [['python-dotenv', 'https://pypi.org/project/python-dotenv/'], ['GitHub: usar segredos no Actions', 'https://docs.github.com/pt/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions']]
  },
  /* 9 — GitHub Actions */
  {
    d: `**GitHub Actions** roda tarefas numa máquina virtual do GitHub. Um **workflow** é um arquivo YAML em \`.github/workflows/\` que diz **quando** (\`on:\`) e **o quê** (\`jobs:\` → \`steps:\`).

- \`schedule: - cron: "*/30 10-20 * * *"\` — horário fixo. Campos: **minuto hora dia mês dia-da-semana**. O cron do Actions usa **UTC** (Brasília = UTC−3).
- \`workflow_dispatch\` — botão para rodar à mão.
- \`concurrency\` — nunca duas execuções ao mesmo tempo.
- \`env: TOKEN: \${{ secrets.TOKEN }}\` — segredos viram variáveis de ambiente.
- A máquina é **apagada no fim**: o que precisa durar (histórico) vai para \`actions/cache\` ou para um banco.
- \`timeout-minutes\` mata a execução se travar.

Usar o Actions para **CI** (testes a cada push) é o uso mais comum; usar como servidor agendado gratuito é o truque do vagas-bot.`,
    why: `O vagas-bot não roda no computador: o Actions acorda a cada 30 minutos em horário comercial, busca vagas, manda ao Telegram e guarda o histórico no cache para não repetir vaga.`,
    viz: { type: 'terminal', title: 'Lendo expressões cron', host: 'cron@actions', intro: 'Clique numa expressão para ver quando ela roda (horário de Brasília).', cmds: [
      { cmd: '*/30 10-20 * * *', out: 'a cada 30 min, das 10:00 às 20:30 UTC\n= 7:00 às 17:30 em Brasília, todo dia', note: 'a busca de vagas do vagas-bot' },
      { cmd: '5 21 * * *', out: 'às 21:05 UTC, todo dia\n= 18:05 em Brasília', note: 'o resumo do dia' },
      { cmd: '0 12 * * 1-5', out: 'às 12:00 UTC, de segunda a sexta\n= 9:00 em Brasília', note: 'dia-da-semana: 0 = domingo, 1-5 = seg a sex' },
      { cmd: '0 0 1 * *', out: 'à meia-noite UTC do dia 1 de cada mês\n= 21:00 do último dia do mês anterior em Brasília', note: 'cuidado com a virada de dia por causa do UTC' }
    ] },
    ex: [
      { t: 'Um workflow agendado no estilo do vagas-bot', lang: 'yaml', fixo: true, code: `name: vagas
on:
  schedule:
    - cron: "*/30 10-20 * * *"   # 7h às 17h30 em Brasília
  workflow_dispatch:              # botão "Run workflow"
concurrency: vagas                # nunca duas ao mesmo tempo
jobs:
  buscar:
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12", cache: pip }
      - run: pip install -r requirements.txt
      - run: python main.py
        env:
          TELEGRAM_TOKEN: \${{ secrets.TELEGRAM_TOKEN }}` },
      { t: 'Converter UTC para Brasília (roda aqui)', lang: 'python', code: `from datetime import datetime, timedelta, timezone

utc = datetime(2026, 12, 4, 10, 0, tzinfo=timezone.utc)
brasilia = utc.astimezone(timezone(timedelta(hours=-3)))
print("cron das 10:00 UTC roda às", brasilia.strftime("%H:%M"), "em Brasília")` }
    ],
    key: ['Workflow = YAML em `.github/workflows/`.', 'cron: minuto hora dia mês dia-da-semana, em UTC.', 'Secrets entram como variáveis de ambiente.', 'A máquina é apagada: persista o que importa.'],
    q: { q: 'Um robô deve rodar às 9h de Brasília. Qual cron usar no Actions?', o: ['`0 9 * * *`', '`0 12 * * *`', '`0 6 * * *`', '`9 0 * * *`'], a: 1, e: 'O Actions usa UTC. Brasília é UTC−3, então 9h em Brasília = 12h UTC.' },
    links: [['GitHub Actions: sintaxe de workflow', 'https://docs.github.com/pt/actions/writing-workflows/workflow-syntax-for-github-actions'], ['crontab.guru', 'https://crontab.guru/']]
  }
];
