// Fase SQL e banco de dados: material de cada tópico, no formato de lição do Career-OS.
// Os exemplos em SQL rodam de verdade num banco de exemplo com as tabelas do Planejador Financeiro.
export default [
  /* 0 — Banco relacional */
  {
    d: `Um **banco de dados relacional** guarda informação em **tabelas**, como planilhas com regras rígidas:

- **Tabela** — um assunto: \`wallets\` (caixinhas), \`tags\` (categorias), \`transactions\` (lançamentos).
- **Coluna** — um campo com **tipo** fixo: \`amount REAL\`, \`date TEXT\`, \`name TEXT\`.
- **Linha** — um registro: um lançamento de R$ 39,90 de streaming em 08/11.

O que faz ser "relacional" é que as tabelas **se referem umas às outras**: cada lançamento guarda o \`tag_id\` da sua categoria, em vez de repetir o nome dela. **SQL** (Structured Query Language) é a linguagem para perguntar e alterar esses dados. Postgres (o banco do Supabase), SQLite, MySQL e SQL Server falam quase o mesmo SQL.`,
    why: `O Planejador Financeiro guarda tudo no Supabase, que é um Postgres. Cada tela do app é, no fundo, uma consulta SQL: "lançamentos deste mês", "quanto gastei por categoria". Saber ler a tabela é saber o que o app consegue responder.`,
    viz: { type: 'layers', title: 'Do app até o disco', intro: 'Clique em cada camada para ver o papel dela.', layers: [
      { name: 'Tela do app', tag: 'React', c: '#deaaf9', desc: 'Mostra a lista de lançamentos e o total do mês. Não sabe onde os dados moram.' },
      { name: 'Cliente do Supabase', tag: 'supabase-js', c: '#a35ce0', desc: 'Transforma <code>.from("transactions").select()</code> num pedido HTTP para o servidor.' },
      { name: 'Postgres', tag: 'SQL', c: '#ffc46b', desc: 'Recebe <code>SELECT * FROM transactions WHERE month = \'2026-11\'</code>, aplica as regras (RLS) e devolve as linhas.' },
      { name: 'Tabelas no disco', tag: 'linhas e colunas', c: '#6dffb0', desc: 'Os dados de verdade, organizados por tabela, com índices para achar rápido.' }
    ] },
    ex: [
      { t: 'Olhar as tabelas do banco de exemplo', lang: 'sql', code: `-- Três tabelas do Planejador Financeiro (com dados de exemplo)
SELECT * FROM wallets;
SELECT * FROM tags;`, n: 'Clique em **Rodar**. O banco de exemplo é recriado a cada execução, então pode mexer à vontade.' }
    ],
    key: ['Tabela = um assunto; coluna = campo com tipo; linha = um registro.', 'Relacional = tabelas se referem por id, sem repetir dados.', 'SQL é a mesma ideia em Postgres, SQLite, MySQL e SQL Server.', 'Supabase é um Postgres com login e API prontos.'],
    q: { q: 'Por que `transactions` guarda `tag_id` em vez do nome da categoria?', o: ['Porque SQL não aceita texto', 'Para não repetir o nome e poder renomear a categoria num lugar só', 'Porque números ocupam menos tela', 'Por exigência do Supabase'], a: 1, e: 'Guardar a referência (id) evita repetição: renomear "Mercado" muda uma linha em `tags`, e todos os lançamentos continuam certos.' },
    links: [['SQLBolt: lições interativas', 'https://sqlbolt.com/'], ['Supabase: o que é o banco', 'https://supabase.com/docs/guides/database/overview']]
  },
  /* 1 — SELECT, WHERE, ORDER BY */
  {
    d: `A consulta mais comum tem quatro partes, nesta ordem:

\`\`\`sql
SELECT colunas        -- o que mostrar
FROM tabela           -- de onde
WHERE condição        -- quais linhas
ORDER BY coluna DESC  -- em que ordem
\`\`\`

- \`SELECT *\` traz todas as colunas; prefira listar só as que vai usar.
- \`WHERE\` aceita \`=\`, \`<>\`, \`>\`, \`<=\`, \`AND\`, \`OR\`, \`IN ('pix', 'debito')\`, \`BETWEEN 50 AND 100\`, \`LIKE 'Mercado%'\` e \`IS NULL\`.
- Texto vai entre **aspas simples**: \`'out'\`. Aspas duplas são para nomes de coluna.
- \`LIMIT 5\` corta o resultado (útil para "os 5 maiores").`,
    why: `"Lançamentos de novembro, do maior para o menor" é exatamente o que a tela do mês do Planejador precisa. Filtrar no banco (WHERE) em vez de trazer tudo e filtrar no código economiza rede e memória.`,
    ex: [
      { t: 'Saídas de novembro, das maiores para as menores', lang: 'sql', code: `SELECT date, name, amount
FROM transactions
WHERE month = '2026-11' AND type = 'out'
ORDER BY amount DESC;` },
      { t: 'Filtros combinados', lang: 'sql', code: `-- pagos no pix ou no débito, entre 50 e 200 reais
SELECT name, amount, method
FROM transactions
WHERE method IN ('pix', 'debito')
  AND amount BETWEEN 50 AND 200
ORDER BY date;`, n: 'Troque `BETWEEN 50 AND 200` por `> 100` e rode de novo.' }
    ],
    key: ['Ordem fixa: SELECT → FROM → WHERE → ORDER BY → LIMIT.', 'Texto entre aspas simples.', '`NULL` se testa com `IS NULL`, nunca com `= NULL`.', 'Filtre no banco, não no código.'],
    q: { q: 'Qual consulta traz as 3 maiores saídas?', o: ["`SELECT * FROM transactions WHERE type = 'out' ORDER BY amount DESC LIMIT 3`", "`SELECT * FROM transactions LIMIT 3 WHERE type = 'out'`", "`SELECT TOP amount FROM transactions`", "`SELECT * FROM transactions ORDER BY amount LIMIT 3`"], a: 0, e: 'Filtra as saídas, ordena da maior para a menor (`DESC`) e corta em 3. O `LIMIT` vem sempre no fim.' },
    links: [['SQLBolt: SELECT e filtros', 'https://sqlbolt.com/lesson/select_queries_with_constraints'], ['Postgres: SELECT', 'https://www.postgresql.org/docs/current/sql-select.html']]
  },
  /* 2 — Agregações */
  {
    d: `**Funções de agregação** resumem muitas linhas num número: \`COUNT(*)\`, \`SUM(amount)\`, \`AVG(amount)\`, \`MIN\` e \`MAX\`.

Com **GROUP BY**, o resumo é feito **por grupo**: uma linha de resultado para cada valor diferente da coluna agrupada.

- Toda coluna no \`SELECT\` precisa estar no \`GROUP BY\` **ou** dentro de uma agregação.
- \`WHERE\` filtra **linhas antes** de agrupar; \`HAVING\` filtra **grupos depois** (\`HAVING SUM(amount) > 100\`).
- \`AS total\` dá um nome à coluna calculada.`,
    why: `O gráfico "gasto por categoria" e o alerta "passou do limite do mês" do Planejador são GROUP BY: somar \`amount\` agrupando por \`tag_id\` e comparar com \`monthly_limit\`.`,
    viz: { type: 'codestep', lang: 'sql', title: 'Como o GROUP BY monta o resultado', stateTitle: 'Grupos', code: `SELECT month, SUM(amount) AS total
FROM transactions
WHERE type = 'out'
GROUP BY month
HAVING SUM(amount) > 700
ORDER BY month;`, steps: [
      { line: 1, vars: { linhas: '18 lançamentos' }, note: 'FROM: começa com todas as linhas da tabela.' },
      { line: 2, vars: { linhas: '13 saídas' }, note: 'WHERE: tira entradas e transferências antes de agrupar.' },
      { line: 3, vars: { '2026-10': '6 linhas', '2026-11': '7 linhas' }, note: 'GROUP BY: separa as linhas em um balde por mês.' },
      { line: 0, vars: { '2026-10': '713.1', '2026-11': '835.65' }, note: 'SUM: cada balde vira uma linha com a soma.' },
      { line: 4, vars: { '2026-10': '713.1 ✓', '2026-11': '835.65 ✓' }, note: 'HAVING: filtra grupos já somados (aqui, os dois passam).' },
      { line: 5, vars: { resultado: '2 linhas, em ordem de mês' }, note: 'ORDER BY: ordena o resultado final.' }
    ] },
    ex: [
      { t: 'Total gasto por mês', lang: 'sql', code: `SELECT month, COUNT(*) AS lancamentos, SUM(amount) AS total
FROM transactions
WHERE type = 'out'
GROUP BY month;` },
      { t: 'Categorias que passaram de R$ 100 em novembro', lang: 'sql', code: `SELECT tag_id, SUM(amount) AS gasto
FROM transactions
WHERE month = '2026-11' AND type = 'out'
GROUP BY tag_id
HAVING SUM(amount) > 100
ORDER BY gasto DESC;`, n: 'Aparece o `tag_id`, não o nome. Juntar com a tabela `tags` é o próximo tópico (JOIN).' }
    ],
    key: ['COUNT, SUM, AVG, MIN e MAX resumem linhas.', 'GROUP BY = uma linha por grupo.', 'WHERE antes de agrupar, HAVING depois.', 'Coluna no SELECT: no GROUP BY ou numa agregação.'],
    q: { q: 'Quero só as categorias com mais de 5 lançamentos. Onde vai `COUNT(*) > 5`?', o: ['No WHERE', 'No HAVING', 'No ORDER BY', 'No SELECT'], a: 1, e: 'A contagem só existe depois de agrupar, então o filtro é no `HAVING`. O `WHERE` roda antes, linha a linha.' },
    links: [['SQLBolt: agregações', 'https://sqlbolt.com/lesson/select_queries_with_aggregates'], ['Postgres: funções de agregação', 'https://www.postgresql.org/docs/current/functions-aggregate.html']]
  },
  /* 3 — JOIN */
  {
    d: `**JOIN** junta linhas de duas tabelas que combinam numa condição, quase sempre "o id de lá = a referência daqui":

\`\`\`sql
SELECT t.name, x.amount
FROM transactions x
JOIN tags t ON t.id = x.tag_id
\`\`\`

- \`JOIN\` (ou \`INNER JOIN\`) — só as linhas que têm par dos dois lados.
- \`LEFT JOIN\` — todas as linhas da esquerda; sem par, as colunas da direita vêm \`NULL\`.
- **Apelidos** (\`x\`, \`t\`) encurtam e evitam ambiguidade quando as duas tabelas têm \`name\`.`,
    why: `As transferências entre caixinhas não têm categoria (\`tag_id\` é NULL). Com JOIN elas somem do relatório; com LEFT JOIN aparecem. Escolher o JOIN certo é a diferença entre um total certo e um total que "some" dinheiro.`,
    viz: { type: 'tabs', title: 'JOIN × LEFT JOIN', tabs: [
      { label: 'JOIN', html: '<p>Só lançamentos que têm categoria. As 2 transferências (<code>tag_id</code> NULL) ficam de fora.</p>', code: `SELECT x.name, t.name AS categoria
FROM transactions x
JOIN tags t ON t.id = x.tag_id;`, lang: 'sql', note: '16 linhas.' },
      { label: 'LEFT JOIN', html: '<p>Todos os lançamentos. Sem par, <code>categoria</code> vem NULL.</p>', code: `SELECT x.name, t.name AS categoria
FROM transactions x
LEFT JOIN tags t ON t.id = x.tag_id;`, lang: 'sql', note: '18 linhas: as transferências aparecem com categoria NULL.' },
      { label: 'Achar órfãos', html: '<p>LEFT JOIN + <code>IS NULL</code> encontra o que não tem par: categorias sem nenhum lançamento.</p>', code: `SELECT t.name
FROM tags t
LEFT JOIN transactions x ON x.tag_id = t.id
WHERE x.id IS NULL;`, lang: 'sql' }
    ] },
    ex: [
      { t: 'Gasto por categoria, com nome e limite', lang: 'sql', code: `SELECT t.name AS categoria, t.monthly_limit AS limite, SUM(x.amount) AS gasto
FROM transactions x
JOIN tags t ON t.id = x.tag_id
WHERE x.month = '2026-11' AND x.type = 'out'
GROUP BY t.name, t.monthly_limit
ORDER BY gasto DESC;`, n: 'Isso é o relatório do mês: JOIN para o nome + GROUP BY para somar.' },
      { t: 'Os três tipos de JOIN no mesmo banco', lang: 'sql', code: `SELECT COUNT(*) AS com_join FROM transactions x JOIN tags t ON t.id = x.tag_id;
SELECT COUNT(*) AS com_left_join FROM transactions x LEFT JOIN tags t ON t.id = x.tag_id;` }
    ],
    key: ['JOIN liga tabelas por id: `ON t.id = x.tag_id`.', 'INNER: só quem tem par. LEFT: tudo da esquerda.', 'LEFT JOIN + IS NULL acha registros órfãos.', 'Use apelidos quando as colunas têm o mesmo nome.'],
    q: { q: 'Um relatório com JOIN mostra total menor que o saldo real. Causa mais provável?', o: ['O SUM arredondou', 'Linhas sem par (tag_id NULL) foram descartadas pelo INNER JOIN', 'O ORDER BY apagou linhas', 'Faltou DISTINCT'], a: 1, e: 'O INNER JOIN descarta linhas sem correspondência. Para manter todas, use LEFT JOIN.' },
    links: [['SQLBolt: JOINs', 'https://sqlbolt.com/lesson/select_queries_with_joins'], ['Visual de JOINs', 'https://joins.spathon.com/']]
  },
  /* 4 — INSERT, UPDATE, DELETE */
  {
    d: `Três comandos alteram dados:

- \`INSERT INTO tabela (colunas) VALUES (...)\` — cria linhas.
- \`UPDATE tabela SET coluna = valor WHERE ...\` — altera linhas existentes.
- \`DELETE FROM tabela WHERE ...\` — apaga linhas.

> **Regra de ouro:** UPDATE e DELETE **sem WHERE** afetam a tabela inteira. Antes de rodar, troque o comando por um \`SELECT\` com o mesmo WHERE e confira quais linhas vão ser atingidas.

**Transação** (\`BEGIN\` … \`COMMIT\` ou \`ROLLBACK\`) agrupa comandos que precisam acontecer juntos, como tirar de uma caixinha e pôr na outra.`,
    why: `Cada botão "salvar", "editar" e "excluir" do Planejador vira um desses comandos. As regras \`CHECK (amount > 0)\` do banco recusam um valor negativo mesmo que a tela deixe passar.`,
    ex: [
      { t: 'Criar, conferir, alterar e apagar', lang: 'sql', code: `INSERT INTO transactions (type, amount, date, month, tag_id, from_wallet_id, method, name)
VALUES ('out', 32.5, '2026-11-30', '2026-11', 2, 1, 'pix', 'Uber');

UPDATE transactions SET amount = 30 WHERE name = 'Uber';

SELECT id, name, amount FROM transactions WHERE name = 'Uber';

DELETE FROM transactions WHERE name = 'Uber';` },
      { t: 'O banco recusa dado inválido', lang: 'sql', code: `-- amount precisa ser > 0 (regra CHECK da tabela)
INSERT INTO transactions (type, amount, date, month)
VALUES ('out', -10, '2026-11-30', '2026-11');`, n: 'Rode e leia o erro: o banco protege a regra mesmo que o código tenha bug.' }
    ],
    key: ['INSERT cria, UPDATE altera, DELETE apaga.', 'Sem WHERE, UPDATE/DELETE atingem tudo.', 'Teste o WHERE com SELECT antes.', 'Transação: tudo ou nada.'],
    q: { q: 'O que acontece com `UPDATE wallets SET goal_amount = 0;`?', o: ['Dá erro por falta de WHERE', 'Zera a meta de todas as caixinhas', 'Zera só a primeira', 'Nada, precisa de COMMIT'], a: 1, e: 'Sem WHERE, o UPDATE vale para todas as linhas. O banco não pergunta se é isso mesmo.' },
    links: [['SQLBolt: inserir, atualizar e apagar', 'https://sqlbolt.com/lesson/inserting_rows'], ['Postgres: transações', 'https://www.postgresql.org/docs/current/tutorial-transactions.html']]
  },
  /* 5 — CREATE TABLE e chaves */
  {
    d: `\`CREATE TABLE\` define a estrutura: nome, colunas, tipos e regras.

- **Chave primária** (\`PRIMARY KEY\`) — identifica cada linha de forma única. No Supabase é um \`uuid\`; no exemplo, um número.
- **Chave estrangeira** (\`REFERENCES outra(id)\`) — garante que a referência existe. Não dá para lançar com \`tag_id = 99\` se a categoria 99 não existe.
- **Restrições**: \`NOT NULL\` (obrigatório), \`DEFAULT\` (valor padrão), \`UNIQUE\` (sem repetição), \`CHECK\` (regra de negócio).
- \`ON DELETE CASCADE\` apaga os filhos junto; \`ON DELETE SET NULL\` só solta a referência.`,
    why: `No Planejador, \`transactions.tag_id\` tem \`references tags(id) on delete set null\`: apagar uma categoria não apaga os lançamentos, só tira a categoria deles. Essa decisão mora no CREATE TABLE.`,
    ex: [
      { t: 'Criar uma tabela de desejos (como a wishes do Planejador)', lang: 'sql', code: `CREATE TABLE wishes (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0 CHECK (amount >= 0),
  status TEXT NOT NULL DEFAULT 'esperando'
    CHECK (status IN ('esperando', 'comprado', 'desisti')),
  wallet_id INTEGER REFERENCES wallets(id)
);
INSERT INTO wishes (name, amount, wallet_id) VALUES ('Fone novo', 250, 4);
SELECT * FROM wishes;` },
      { t: 'A chave estrangeira em ação', lang: 'sql', code: `-- não existe caixinha 99: o banco recusa
INSERT INTO transactions (type, amount, date, month, from_wallet_id)
VALUES ('out', 10, '2026-11-30', '2026-11', 99);` }
    ],
    key: ['PRIMARY KEY: identidade única da linha.', 'REFERENCES: a referência precisa existir.', 'NOT NULL, DEFAULT, UNIQUE e CHECK protegem os dados.', 'ON DELETE decide o que acontece com os filhos.'],
    q: { q: 'Para que serve a chave estrangeira `tag_id REFERENCES tags(id)`?', o: ['Deixa a consulta mais rápida', 'Impede lançamento apontando para categoria que não existe', 'Cria a categoria automaticamente', 'Esconde a coluna'], a: 1, e: 'A chave estrangeira garante integridade: toda referência aponta para algo real.' },
    links: [['Postgres: restrições', 'https://www.postgresql.org/docs/current/ddl-constraints.html'], ['Supabase: tabelas', 'https://supabase.com/docs/guides/database/tables']]
  },
  /* 6 — Índices */
  {
    d: `Sem índice, achar \`WHERE month = '2026-11'\` obriga o banco a **ler a tabela inteira** (varredura completa, O(n)). Um **índice** é uma estrutura ordenada à parte (uma árvore B) que leva direto às linhas, como o índice remissivo de um livro: O(log n).

- Chave primária e \`UNIQUE\` já criam índice.
- Crie índice nas colunas que aparecem muito em \`WHERE\`, \`JOIN\` e \`ORDER BY\`.
- Custo: cada INSERT/UPDATE precisa atualizar o índice também, e ele ocupa espaço. Não indexe tudo.
- \`EXPLAIN\` mostra o plano: se o banco vai varrer ou usar o índice.`,
    why: `Com 20 lançamentos, tanto faz. Com 50 mil, a tela do mês do Planejador sem índice em \`(user_id, month)\` fica lenta. É a mesma busca binária da trilha de lógica, aplicada a um banco.`,
    viz: { type: 'bsearch' },
    ex: [
      { t: 'Criar índice e ver o plano', lang: 'sql', code: `EXPLAIN QUERY PLAN SELECT * FROM transactions WHERE month = '2026-11';

CREATE INDEX idx_transactions_month ON transactions (month);

EXPLAIN QUERY PLAN SELECT * FROM transactions WHERE month = '2026-11';`, n: 'No SQLite o plano diz `SCAN` (varre tudo) antes e `SEARCH ... USING INDEX` depois. No Postgres o comando é `EXPLAIN`.' }
    ],
    key: ['Índice = estrutura ordenada que evita ler tudo.', 'Busca vai de O(n) para O(log n).', 'Indexe colunas de WHERE, JOIN e ORDER BY.', 'Índice deixa a escrita um pouco mais lenta.'],
    q: { q: 'Por que não criar índice em todas as colunas?', o: ['O SQL proíbe', 'Cada escrita precisa atualizar todos os índices e eles ocupam espaço', 'Índices deixam o SELECT mais lento', 'Só pode existir um índice por tabela'], a: 1, e: 'Índice acelera leitura, mas custa em escrita e espaço. Crie só onde a consulta precisa.' },
    links: [['Use The Index, Luke (em português)', 'https://use-the-index-luke.com/pt'], ['Postgres: índices', 'https://www.postgresql.org/docs/current/indexes.html']]
  },
  /* 7 — Supabase: RLS */
  {
    d: `No Supabase, o app no navegador fala **direto com o banco**, pela API. Então quem impede uma pessoa de ler os lançamentos de outra? O **RLS** (Row Level Security, segurança por linha).

- \`alter table transactions enable row level security\` — liga a proteção: sem política, **ninguém** lê nada.
- **Política** (\`create policy\`) — a regra de quem vê o quê. A do Planejador: \`using (user_id = auth.uid())\`, ou seja, cada pessoa só enxerga as linhas com o próprio id.
- \`auth.uid()\` é o id de quem está logado, que o Supabase tira do token de login.
- A chave **anon** pode ficar no front-end **porque** o RLS está ligado. A chave **service_role** ignora o RLS e **nunca** vai para o navegador.`,
    why: `O Planejador Financeiro é público na internet. O que protege os dados de cada pessoa não é esconder a URL: são as políticas RLS em cada tabela. Uma tabela nova sem RLS fica aberta para qualquer um com a chave anon.`,
    viz: { type: 'sequence', title: 'Um SELECT passando pelo RLS', actors: ['App', 'Supabase API', 'Postgres'], intro: 'Clique em Reproduzir para ver o caminho de um pedido.', steps: [
      { from: 0, to: 1, label: 'GET /transactions + token', note: 'O app pede os lançamentos e manda o token de login no header.' },
      { from: 1, to: 2, label: 'SELECT como o usuário', note: 'A API roda a consulta com a identidade de quem está logado.' },
      { from: 2, to: 2, label: 'aplica user_id = auth.uid()', note: 'O Postgres acrescenta a política: só linhas desse usuário.' },
      { from: 2, to: 1, label: 'só as linhas dela', kind: 'res', note: 'Linhas de outras pessoas nem saem do banco.' },
      { from: 1, to: 0, label: '200 + JSON', kind: 'res', note: 'O app recebe só o que pode ver.' }
    ] },
    ex: [
      { t: 'RLS do Planejador (Postgres do Supabase)', lang: 'sql', fixo: true, code: `alter table public.transactions enable row level security;

create policy "dono" on public.transactions
  for all to authenticated
  using (user_id = auth.uid())          -- quais linhas pode ler/alterar
  with check (user_id = auth.uid());    -- quais linhas pode gravar`, n: 'Este roda só no Supabase (o banco de exemplo é SQLite, sem usuários).' },
      { t: 'A mesma ideia, simulada com WHERE', lang: 'sql', code: `-- o RLS é como se o banco sempre acrescentasse este WHERE
SELECT name, amount FROM transactions WHERE from_wallet_id = 1 LIMIT 5;` }
    ],
    key: ['RLS = filtro automático por linha, dentro do banco.', 'Ligou RLS sem política: ninguém lê nada.', '`auth.uid()` = quem está logado.', 'anon no front pode; service_role nunca.'],
    q: { q: 'Por que a chave anon do Supabase pode ficar no código do site?', o: ['Porque ela é criptografada', 'Porque o RLS limita o que ela consegue ler e gravar', 'Porque o navegador esconde', 'Não pode: é um vazamento'], a: 1, e: 'A anon é pública por design. Quem protege os dados são as políticas RLS. A service_role, que ignora o RLS, é que nunca pode vazar.' },
    links: [['Supabase: Row Level Security', 'https://supabase.com/docs/guides/database/postgres/row-level-security'], ['Supabase: chaves de API', 'https://supabase.com/docs/guides/api/api-keys']]
  },
  /* 8 — NoSQL */
  {
    d: `**NoSQL** é o nome guarda-chuva para bancos que **não** usam tabelas relacionais. O tipo mais comum é o **banco de documentos** (Firestore, MongoDB):

- Em vez de linhas, **documentos** parecidos com JSON, agrupados em **coleções**.
- Cada documento pode ter campos diferentes (esquema flexível).
- Não há JOIN: os dados que são lidos juntos costumam ser guardados **juntos** (duplicados de propósito).

| | SQL (Postgres) | Documentos (Firestore) |
| --- | --- | --- |
| Estrutura | tabelas com colunas fixas | coleções de documentos |
| Relação | JOIN e chave estrangeira | dados embutidos ou ids soltos |
| Consulta | SQL | métodos do SDK ou API REST |
| Forte em | relatórios, consistência | leitura simples e rápida, esquema que muda |`,
    why: `O site que o vagas-bot consulta guarda as vagas no Firestore, e o robô lê pela API REST com uma consulta em JSON. Vagas pedem "SQL e NoSQL": saber dizer quando cada um encaixa é o que se espera de quem está começando.`,
    ex: [
      { t: 'Um lançamento como documento', lang: 'js', code: `const lancamento = {
  id: "a1",
  tipo: "out",
  valor: 39.9,
  categoria: { nome: "Assinaturas", limite: 80 }, // embutido, sem JOIN
  tags: ["streaming", "mensal"]                   // listas são naturais
};
console.log(lancamento.categoria.nome, lancamento.tags.length);` },
      { t: 'A mesma pergunta nos dois mundos', lang: 'text', code: `SQL:        SELECT * FROM vagas WHERE aberta = true ORDER BY data DESC LIMIT 20;
Firestore:  db.collection("vagas").where("aberta", "==", true).orderBy("data", "desc").limit(20)` }
    ],
    key: ['NoSQL = sem tabelas relacionais; o mais comum é documento (JSON).', 'Sem JOIN: o que se lê junto, guarda-se junto.', 'SQL brilha em relatório e consistência.', 'Documentos brilham em esquema flexível e leitura simples.'],
    q: { q: 'Um app de finanças precisa de relatórios somando por categoria e mês. Qual encaixa melhor?', o: ['Banco de documentos, por ser mais moderno', 'Banco relacional (SQL), por causa de GROUP BY e JOIN', 'Um arquivo de texto', 'Tanto faz'], a: 1, e: 'Relatórios cruzando tabelas são o ponto forte do SQL. Documentos exigiriam somar no código.' },
    links: [['Firestore: modelo de dados', 'https://firebase.google.com/docs/firestore/data-model'], ['MongoDB: o que é NoSQL', 'https://www.mongodb.com/resources/basics/databases/nosql-explained']]
  },
  /* 9 — Banco no código */
  {
    d: `No código, a consulta é montada e enviada por uma biblioteca:

- **Python**: \`sqlite3\` (biblioteca padrão), \`psycopg\` (Postgres) ou o cliente \`supabase\`.
- **C#**: \`Microsoft.Data.Sqlite\`, ou o **Entity Framework**, que gera o SQL a partir de LINQ.
- **JavaScript**: \`@supabase/supabase-js\`: \`supabase.from('transactions').select('*').eq('month', '2026-11')\`.

> **Nunca** monte SQL colando texto do usuário (\`f"... WHERE name = '{nome}'"\`). Isso abre **SQL injection**: alguém digita \`' OR '1'='1\` e lê tudo. Use **parâmetros** (\`?\` ou \`%s\`), e a biblioteca escapa o valor.`,
    why: `É assim que os dados chegam às telas: o Planejador usa supabase-js; um script Python de relatório usaria sqlite3 ou psycopg. Parâmetros em vez de f-string é uma das primeiras coisas que um code review cobra.`,
    ex: [
      { t: 'sqlite3 com parâmetros (roda aqui)', lang: 'python', code: `import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE tags (id INTEGER PRIMARY KEY, name TEXT, monthly_limit REAL)")
con.executemany("INSERT INTO tags (name, monthly_limit) VALUES (?, ?)",
                [("Mercado", 600), ("Lazer", 250)])

nome = "Lazer"  # imagine que veio de um formulário
for linha in con.execute("SELECT id, name, monthly_limit FROM tags WHERE name = ?", (nome,)):
    print(linha)` },
      { t: 'supabase-js no app (React)', lang: 'js', fixo: true, code: `const { data, error } = await supabase
  .from('transactions')
  .select('date, name, amount, tags(name)')   // tags(name) faz o JOIN
  .eq('month', '2026-11')
  .order('amount', { ascending: false });
if (error) throw error;` }
    ],
    key: ['Cada linguagem tem sua biblioteca de banco.', 'Parâmetros (`?`) sempre; f-string com dado de fora nunca.', 'SQL injection = texto do usuário virando comando.', 'supabase-js monta a consulta com métodos encadeados.'],
    q: { q: 'Qual linha é segura contra SQL injection?', o: ["`con.execute(f\"SELECT * FROM tags WHERE name = '{nome}'\")`", '`con.execute("SELECT * FROM tags WHERE name = ?", (nome,))`', "`con.execute(\"SELECT * FROM tags WHERE name = '\" + nome + \"'\")`", 'Todas, se o nome for curto'], a: 1, e: 'Com `?` o valor vai separado do comando, e a biblioteca trata aspas e símbolos. Colar texto (f-string ou +) permite injeção.' },
    links: [['Python: sqlite3', 'https://docs.python.org/pt-br/3/library/sqlite3.html'], ['supabase-js: select', 'https://supabase.com/docs/reference/javascript/select'], ['OWASP: SQL injection', 'https://owasp.org/www-community/attacks/SQL_Injection']]
  }
];
