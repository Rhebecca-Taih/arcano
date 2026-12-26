// Fase Consolidação: revisar, medir de novo e escolher o próximo passo.
// Links com #/ abrem telas do próprio Arcano.
export default [
  /* 0 — Revisar lógica */
  {
    d: `Revisar não é reler: é **tentar de novo sem olhar**. Para cada assunto abaixo, explique em voz alta (ou escreva) antes de abrir a lição:

- **Variáveis, condicionais e laços** — quando usar \`for\` e quando \`while\`?
- **Funções e escopo** — o que acontece com uma variável criada dentro da função?
- **Listas e dicionários** — qual a diferença de custo entre buscar numa lista e num dicionário?
- **Recursão** — qual é o caso base de um fatorial?
- **Busca e ordenação** — por que a busca binária precisa da lista ordenada?
- **Big-O** — O(1), O(log n), O(n), O(n log n), O(n²): dê um exemplo de cada.`,
    why: `Entrevista técnica cobra exatamente isso, em voz alta. Quem consegue explicar o "porquê" de uma escolha passa muito mais segurança do que quem só acerta o código.`,
    viz: { type: 'bigo' },
    ex: [
      { t: 'Desafio de revisão (roda aqui)', lang: 'python', code: `# Sem olhar: complete as funções e rode.
def maior(lista):
    m = lista[0]
    for x in lista:
        if x > m:
            m = x
    return m

def conta_palavras(texto):
    contagem = {}
    for p in texto.lower().split():
        contagem[p] = contagem.get(p, 0) + 1
    return contagem

print(maior([3, 9, 2]))                       # 9
print(conta_palavras("o gato e o rato"))      # {'o': 2, ...}` }
    ],
    key: ['Revisar = tentar sem olhar, depois conferir.', 'Explique o porquê, não só o como.', 'Dicionário busca em O(1); lista em O(n).', 'Use a revisão espaçada da trilha para os erros.'],
    q: { q: 'Qual técnica de revisão fixa mais?', o: ['Reler a lição três vezes', 'Tentar resolver sem olhar e depois conferir', 'Copiar o código do exemplo', 'Assistir a um vídeo'], a: 1, e: 'Recuperar da memória (prática de recuperação) fixa muito mais do que reler.' },
    links: [['Revisão da trilha', '#/painel'], ['Big-O cheat sheet', 'https://www.bigocheatsheet.com/']]
  },
  /* 1 — Revisar Python */
  {
    d: `Checklist de Python. Marque só o que você faz **sem consultar**:

- f-strings, \`input\`, conversão de tipos.
- Listas, tuplas, dicionários e conjuntos: quando usar cada um.
- Compreensões: \`[x * 2 for x in lista if x > 0]\`.
- Funções com parâmetro padrão, \`*args\` e \`**kwargs\`.
- \`try/except\` com a exceção certa (não um \`except:\` vazio).
- Arquivos com \`with open(...)\`, JSON e CSV.
- Classes: \`__init__\`, métodos, herança.
- Módulos e \`import\`; \`pip\` e ambiente virtual.
- \`requests\` com \`timeout\`; \`asyncio\` básico; testes com \`pytest\`.`,
    why: `Python é a linguagem dos robôs de vagas e das automações. O que ainda precisa de consulta vira a lista de estudo da próxima semana.`,
    ex: [
      { t: 'Mini projeto de revisão (roda aqui)', lang: 'python', code: `import json
from dataclasses import dataclass

@dataclass
class Vaga:
    titulo: str
    cidade: str
    bolsa: float = 0

dados = json.loads('[{"titulo": "Estágio Python", "cidade": "Remoto", "bolsa": 1800},'
                   ' {"titulo": "Estágio Dados", "cidade": "SP"}]')
vagas = [Vaga(**d) for d in dados]
remotas = [v for v in vagas if v.cidade == "Remoto"]
print(remotas)
print(f"média: {sum(v.bolsa for v in vagas) / len(vagas):.2f}")` }
    ],
    key: ['Marque só o que faz sem consultar.', 'O resto vira a lista da próxima semana.', 'Exceção específica, nunca `except:` vazio.', 'Sempre `timeout` em requests.'],
    q: { q: 'Qual o problema de `except:` sem tipo?', o: ['Nenhum', 'Engole qualquer erro, até Ctrl+C e bugs, escondendo a causa', 'É mais lento', 'Não funciona no Python 3'], a: 1, e: 'Capturar tudo esconde erros que deveriam aparecer. Capture o tipo que você sabe tratar.' },
    links: [['Trilha de Python', '#/trilha'], ['Python: tutorial oficial', 'https://docs.python.org/pt-br/3/tutorial/']]
  },
  /* 2 — Revisar C# */
  {
    d: `Checklist de C#, de novo marcando só o que sai **sem consulta**:

- Tipos (\`int\`, \`double\`, \`decimal\`, \`string\`, \`bool\`) e \`var\`.
- \`if\`, \`switch\` (inclusive o de expressão), \`for\`, \`foreach\`.
- \`List<T>\`, \`Dictionary<K, V>\`, arrays.
- Classes, propriedades \`{ get; set; }\`, construtores, herança e interfaces.
- LINQ: \`Where\`, \`Select\`, \`OrderBy\`, \`FirstOrDefault\`, \`Sum\`.
- Exceções: \`try/catch/finally\`, \`throw\`.
- \`async/await\` com \`Task\`.
- Generics, injeção de dependência e o básico de Web API e Entity Framework.`,
    why: `C# é a linguagem do widget de bateria e do leitor de hardware. Muita coisa é igual ao Python com outra escrita: a revisão lado a lado fixa as duas ao mesmo tempo.`,
    ex: [
      { t: 'A mesma revisão em C# (roda aqui)', lang: 'csharp', code: `using System;
using System.Collections.Generic;
using System.Linq;

var vagas = new List<(string Titulo, string Cidade, double Bolsa)> {
    ("Estágio C#", "Remoto", 1900),
    ("Estágio Dados", "SP", 2000),
};
var remotas = vagas.Where(v => v.Cidade == "Remoto").Select(v => v.Titulo);
Console.WriteLine(string.Join(", ", remotas));
Console.WriteLine($"média: {vagas.Average(v => v.Bolsa):F2}");` }
    ],
    key: ['Mesma lógica do Python, escrita diferente.', 'LINQ = map/filter com outros nomes.', 'decimal para dinheiro; double para medidas.', 'async/await com Task.'],
    q: { q: 'Qual tipo usar para valores em reais no C#?', o: ['float', 'double', 'decimal', 'int'], a: 2, e: '`decimal` representa casas decimais exatas, sem os erros de arredondamento do `double`.' },
    links: [['Trilha de C#', '#/trilha'], ['C#: documentação', 'https://learn.microsoft.com/pt-br/dotnet/csharp/']]
  },
  /* 3 — Revisar Git, SQL e APIs */
  {
    d: `Três ferramentas que aparecem em toda vaga. Revise respondendo sem consultar:

**Git**
- Diferença entre working directory, staging e commit.
- Como desfazer o último commit sem perder as mudanças? (\`git reset --soft HEAD~1\`)
- Merge × rebase: quando usar cada um.

**SQL**
- Escreva de cabeça: total gasto por categoria no mês, com o nome da categoria (JOIN + GROUP BY).
- Diferença entre WHERE e HAVING; entre INNER e LEFT JOIN.
- O que é chave estrangeira e o que é RLS.

**APIs**
- O que significam 200, 401, 404, 429 e 500.
- Por que \`timeout\` sempre, e quando vale tentar de novo.
- Onde ficam os segredos no computador e no GitHub Actions.`,
    why: `Estas são as perguntas mais comuns em conversa técnica, e todas têm resposta nos seus próprios projetos: o vagas-bot (APIs, Actions), o Planejador (SQL, RLS) e o próprio Arcano (Git).`,
    ex: [
      { t: 'SQL de cabeça (roda aqui)', lang: 'sql', code: `-- Escreva sem olhar a lição: gasto por categoria em novembro, do maior para o menor
SELECT t.name AS categoria, SUM(x.amount) AS gasto
FROM transactions x
JOIN tags t ON t.id = x.tag_id
WHERE x.month = '2026-11' AND x.type = 'out'
GROUP BY t.name
ORDER BY gasto DESC;` }
    ],
    key: ['Git: três áreas, desfazer com segurança.', 'SQL: JOIN + GROUP BY de cabeça.', 'APIs: status, timeout, segredos.', 'Responda com exemplos dos seus projetos.'],
    q: { q: 'Qual comando desfaz o último commit mantendo as mudanças prontas para commitar de novo?', o: ['`git reset --hard HEAD~1`', '`git reset --soft HEAD~1`', '`git revert HEAD`', '`git checkout HEAD~1`'], a: 1, e: '`--soft` move o branch para trás e deixa as mudanças no staging. `--hard` apagaria as mudanças.' },
    links: [['Fase Git', '#/trilha'], ['Fase SQL', '#/trilha'], ['Fase APIs', '#/trilha']]
  },
  /* 4 — Revisar JavaScript e React */
  {
    d: `Checklist de front-end:

**JavaScript**
- \`const\`/\`let\`, \`===\`, template string.
- \`map\`, \`filter\`, \`find\`, \`reduce\` sem consultar.
- Desestruturação, spread, \`?.\` e \`??\`.
- \`async/await\`, \`fetch\` com \`resp.ok\` e \`try/catch\`.

**React**
- Componente, props e \`children\`.
- \`useState\` sem mutar; \`useEffect\` com dependências e limpeza.
- Lista com \`key\`; carregando/vazio/erro.
- Input controlado; custom hook; \`npm run build\`.

Teste final: refaça do zero uma tela que lista repositórios do GitHub com busca por nome.`,
    why: `Uma tela pequena feita do zero, sem copiar, prova mais do que dez tutoriais assistidos. E vira item de portfólio.`,
    ex: [
      { t: 'Aquecimento de JavaScript (roda aqui)', lang: 'js', code: `const repos = [
  { nome: "arcano", estrelas: 5, linguagem: "JavaScript" },
  { nome: "vagas-bot", estrelas: 3, linguagem: "Python" },
  { nome: "planejador", estrelas: 4, linguagem: "JavaScript" },
];
const busca = "a";
const resultado = repos
  .filter((r) => r.nome.includes(busca) && r.linguagem === "JavaScript")
  .sort((a, b) => b.estrelas - a.estrelas)
  .map(({ nome, estrelas }) => \`\${nome} ★\${estrelas}\`);
console.log(resultado);` }
    ],
    key: ['Métodos de array sem consultar.', 'Estado nunca mutado.', 'Efeito com dependências e limpeza.', 'Uma tela do zero vale mais que tutoriais.'],
    q: { q: 'Qual hook guarda um valor que, ao mudar, redesenha o componente?', o: ['useEffect', 'useState', 'useRef', 'useMemo'], a: 1, e: '`useState` guarda estado e redesenha quando ele muda. `useRef` guarda sem redesenhar.' },
    links: [['Fase JavaScript', '#/trilha'], ['Fase React', '#/trilha'], ['React: pensando em React', 'https://pt-br.react.dev/learn/thinking-in-react']]
  },
  /* 5 — Refazer o check-up */
  {
    d: `O **check-up técnico** do Arcano mede o seu nível em cada área (Python, Git, SQL, APIs, JavaScript, React, C#, Selenium) com perguntas práticas.

1. Refaça o check-up sem consultar nada.
2. Compare com o anterior na aba **Skills**: o mapa mostra o antes e o depois.
3. Anote as **duas** áreas que menos subiram: elas são o foco das próximas semanas.

Medir de novo é o que transforma "acho que melhorei" em "subi de *Já vi* para *Faço consultando* em SQL".`,
    why: `O nível de cada tecnologia no currículo deve ser honesto. O check-up é a base para escrever "Python (intermediário)" ou "SQL (em estudo)" com segurança numa entrevista.`,
    ex: [
      { t: 'Os quatro níveis do mapa', lang: 'text', code: `0  Nunca usei
1  Já vi            → reconhece quando lê
2  Faço consultando → resolve com documentação aberta
3  Faço sozinha     → resolve sem consultar e explica o porquê` }
    ],
    key: ['Refaça sem consultar.', 'Compare o antes e o depois em Skills.', 'As duas áreas que menos subiram viram foco.', 'Currículo honesto = nível medido.'],
    q: { q: 'Para que serve comparar o check-up novo com o anterior?', o: ['Para ganhar XP', 'Para ver o que de fato evoluiu e escolher o próximo foco com dado', 'Para apagar o antigo', 'Não serve'], a: 1, e: 'A comparação mostra onde o estudo rendeu e onde ainda falta, em vez de impressão.' },
    links: [['Fazer o check-up (aba Skills)', '#/skills']]
  },
  /* 6 — README */
  {
    d: `O **README** é a primeira coisa que alguém lê no GitHub. Um bom README de portfólio responde, nesta ordem:

1. **O que é** — uma frase. "Robô que busca vagas de estágio e manda no Telegram."
2. **Demonstração** — print ou GIF, e o link se estiver no ar.
3. **Por que existe** — o problema real que resolve.
4. **Como funciona** — as peças e o caminho dos dados (um diagrama simples ajuda).
5. **Decisões** — o que você escolheu e por quê: "API em vez de scraping quando existe", "GitHub Actions como servidor agendado", "RLS em todas as tabelas".
6. **Como rodar** — comandos, \`.env.example\` (sem os valores reais).
7. **Tecnologias** — lista curta.

A seção de **decisões** é a que mais conta numa entrevista: mostra raciocínio, não só código.`,
    why: `Recrutadores abrem o GitHub por 30 segundos. Um README com print e decisões claras transforma um repositório em conversa de entrevista.`,
    ex: [
      { t: 'Esqueleto de README', lang: 'text', code: `# Nome do projeto
Uma frase dizendo o que faz.

![print da tela](docs/print.png)   ·   [Ver no ar](https://...)

## Por que existe
## Como funciona
## Decisões
- **Supabase com RLS**: cada pessoa só lê as próprias linhas, mesmo com a chave pública no site.
- **...**
## Como rodar
    cp .env.example .env
    npm install && npm run dev
## Tecnologias
React · Vite · Supabase (Postgres)` }
    ],
    key: ['Uma frase do que é, logo no topo.', 'Print ou GIF.', 'Decisões com o porquê.', '`.env.example` sem valores reais.'],
    q: { q: 'Qual seção do README mais ajuda numa entrevista?', o: ['A lista de tecnologias', 'As decisões, com o porquê de cada escolha', 'A licença', 'O número de commits'], a: 1, e: 'Decisões mostram raciocínio técnico, que é o que entrevistas avaliam.' },
    links: [['Make a README', 'https://www.makeareadme.com/'], ['GitHub: sobre READMEs', 'https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes']]
  },
  /* 7 — Próximo foco e projeto */
  {
    d: `Fechar um ciclo é escolher **um** foco e **um** projeto, não dez.

**Escolher o foco** — cruze três coisas:
- o que o check-up mostrou como mais fraco;
- o que mais aparece nas vagas que você quer (anote as tecnologias de 10 vagas);
- o que você mais gostou de estudar.

**Escolher o projeto** — um projeto que:
- resolve um problema **seu** (é o que mantém a motivação);
- usa o foco escolhido de verdade;
- cabe em 2 a 4 semanas numa primeira versão;
- pode ser publicado (link no ar + README).

Escreva os dois numa frase: "Nas próximas 4 semanas, foco em SQL; projeto: relatório mensal do Planejador com gráficos por categoria."`,
    why: `Estudo sem direção vira coleção de tutoriais. Um foco e um projeto por vez geram algo que vai para o currículo e para a conversa de entrevista.`,
    ex: [
      { t: 'Contar tecnologias em vagas (roda aqui)', lang: 'python', code: `vagas = [
    "Python, SQL, Git",
    "JavaScript, React, Git",
    "Python, APIs REST, SQL",
    "C#, SQL, Git",
    "Python, Selenium",
]
from collections import Counter
contagem = Counter(t.strip() for v in vagas for t in v.split(","))
for tecnologia, n in contagem.most_common(5):
    print(f"{tecnologia:12} {'█' * n} {n}")`, n: 'Troque a lista pelas tecnologias de vagas reais e veja o que mais aparece.' }
    ],
    key: ['Um foco e um projeto por vez.', 'Foco = ponto fraco × vagas × gosto.', 'Projeto resolve problema seu e cabe em semanas.', 'Escreva o plano numa frase.'],
    q: { q: 'Qual o melhor próximo projeto de portfólio?', o: ['O maior possível, com todas as tecnologias', 'Um pequeno, que resolve um problema seu e usa o foco escolhido', 'Um clone de tutorial', 'Nenhum, só estudar'], a: 1, e: 'Projeto pequeno e real termina, vai ao ar e rende conversa. Projeto gigante costuma ficar pela metade.' },
    links: [['Ver as áreas no mapa (Skills)', '#/skills'], ['roadmap.sh', 'https://roadmap.sh/']]
  }
];
