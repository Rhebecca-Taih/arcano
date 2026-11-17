<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=100&color=0:000000,100:8323b5&section=header&text=%E2%8B%86%CB%9A%CB%96%C2%B0Arcano%E2%8B%86%CB%9A%CB%96%C2%B0&fontSize=18&fontColor=deaaf9&fontAlignY=34" alt="Arcano"/>

<div align="center">
  <font size="4" color="#8323B5"><b>⋆.˚✮𖹭✮˚.⋆ VISÃO GERAL ⋆.˚✮𖹭✮˚.⋆</b></font>
</div>

<br>

<div align="center">
  <samp>
    Aplicativo de estudos de lógica de programação, Python e C#.<br>
    Cada conceito aparece primeiro em português e depois nas duas linguagens, lado a lado,<br>
    com exercícios variados e código que roda de verdade no navegador, no computador e no celular.
  </samp>
</div>

<br>

<div align="center">
  <img src="https://img.shields.io/badge/React-000000?style=for-the-badge&logo=react&logoColor=deaaf9" alt="React" />
  <img src="https://img.shields.io/badge/Vite-000000?style=for-the-badge&logo=vite&logoColor=deaaf9" alt="Vite" />
  <img src="https://img.shields.io/badge/Python-000000?style=for-the-badge&logo=python&logoColor=deaaf9" alt="Python" />
  <img src="https://img.shields.io/badge/C%23-000000?style=for-the-badge&logo=dotnet&logoColor=deaaf9" alt="C#" />
  <img src="https://img.shields.io/badge/WebAssembly-000000?style=for-the-badge&logo=webassembly&logoColor=deaaf9" alt="WebAssembly" />
  <img src="https://img.shields.io/badge/Supabase-000000?style=for-the-badge&logo=supabase&logoColor=deaaf9" alt="Supabase" />
  <img src="https://img.shields.io/badge/Cloudflare-000000?style=for-the-badge&logo=cloudflare&logoColor=deaaf9" alt="Cloudflare" />
  <img src="https://img.shields.io/badge/status-em_desenvolvimento-8323B5?style=for-the-badge" alt="Status: em desenvolvimento" />
</div>

<br>

## ⋆˚✮ Contexto

Aprender duas linguagens ao mesmo tempo costuma virar duas trilhas separadas, com a mesma ideia explicada duas vezes. O Arcano parte da lógica: cada lição apresenta o conceito em português, com uma analogia, e mostra como Python e C# escrevem a mesma coisa. A prática vem logo em seguida, com exercícios curtos de tipos diferentes e um editor em que o código roda dentro do próprio navegador, sem instalar nada. Os erros aparecem como cada linguagem os escreve, em inglês, acompanhados da tradução e do significado, para que as mensagens reais fiquem familiares desde o começo.

## ⋆˚✮ Funcionalidades

| Recurso | O que faz | Onde |
| :--- | :--- | :--- |
| Trilha | lições em três partes (Lógica, Python e C#) e três níveis, com o progresso de cada uma | Trilha |
| Lição em três passos | ideia em português com analogia, Python e C# lado a lado com as diferenças e os erros comuns, prática | Trilha |
| Seis tipos de exercício | prever a saída, completar a lacuna, localizar o erro, ordenar as linhas, traduzir entre as linguagens, escrever do zero | Lição |
| Código de verdade | Python e C# compilados e executados no navegador, com testes automáticos que mostram o que passou e o que falhou | Lição e Treino |
| Dicas em níveis | primeiro um empurrão, depois a dica, e só no fim a resposta | Lição |
| Erros explicados | mensagem original em inglês, tradução, significado e como resolver, com um guia de erros comuns e avançados | Lição, Treino e Dicas |
| Treino livre | editor em Python e C#, com entrada para `input()` e `Console.ReadLine()` e código salvo por linguagem | Treino |
| Revisão espaçada | o exercício errado volta no dia seguinte e, a cada acerto, em intervalos maiores | Início |
| Desafio do dia | um problema diferente por dia, aberto direto no Treino | Início |
| Progresso | XP, dias seguidos, últimos 14 dias e avanço por parte | Progresso |
| Sincronização | login e progresso igual em todos os aparelhos | Progresso |
| Progresso portátil | exportar e importar tudo num arquivo JSON | Progresso |
| Barra de símbolos | `>=`, `==`, `:`, parênteses, aspas e recuo com um toque, para estudar no celular | Editor e lacunas |

## ⋆˚✮ Destaques técnicos

- **Python no navegador:** o interpretador CPython compilado para WebAssembly (Pyodide) roda num Web Worker, separado da tela. A interface continua respondendo durante a execução, e um programa que passa do tempo limite é interrompido enquanto o aplicativo segue disponível.
- **C# no navegador:** o compilador oficial do C# (Roslyn) roda em .NET WebAssembly dentro de um iframe isolado. O código de quem estuda é compilado na hora, com as mesmas mensagens de erro do compilador usado no Visual Studio. Antes de compilar, o código é reescrito para contar as repetições de laços e funções, o que transforma um laço infinito numa mensagem explicada, e a leitura do teclado passa a vir da caixa de entrada da tela.
- **Carregamento sob demanda:** o C# começa a carregar em segundo plano quando a lição tem um exercício de código nessa linguagem, enquanto a teoria é lida. Depois da primeira vez, os arquivos de Python e C# ficam guardados pelo navegador, e as próximas aberturas dispensam o download.
- **Conteúdo verificado por teste:** cada resposta das lições é executada de verdade antes de entrar no aplicativo. As saídas de "prever a saída", as linhas de "localizar o erro" e as soluções de "escrever do zero" são conferidas no Python instalado e no próprio compilador de C# do aplicativo.
- **Progresso sem conflito entre aparelhos:** ao sincronizar, o progresso local e o da nuvem são combinados, em vez de um substituir o outro: dias de estudo, melhor nota de cada lição e revisões pendentes entram na conta, e um exercício já dominado num aparelho não volta pela revisão antiga do outro.
- **Teste de ponta a ponta:** um navegador sem janela, na largura de um celular, percorre o aplicativo inteiro (lição completa, todos os tipos de exercício, Treino nas duas linguagens, erros, Dicas e Progresso) e confere que nenhuma tela rola para o lado.
- **Aplicativo instalável:** PWA com ícone próprio, tema escuro e claro conforme o sistema e uso offline depois da primeira visita.

## ⋆˚✮ Aprofundamento do Projeto

### ✮ Como funciona

```text
Pessoa abre o Arcano no computador ou no celular
│
├─ Carrega o progresso salvo no aparelho e, com login, junta com o da nuvem
├─ Mostra no Início a próxima lição, a revisão do dia e o desafio do dia
│
├─ Abre uma lição
│   ├─ Apresenta a ideia em português, com uma analogia
│   ├─ Mostra Python e C# lado a lado, com as diferenças e os erros comuns
│   └─ Começa a carregar o C# em segundo plano, se a prática pedir
│
├─ Conduz a prática, exercício por exercício
│   ├─ Opção, lacuna, linha ou ordem  → confere na hora e explica a resposta
│   └─ Código                         → compila e executa no navegador
│       ├─ Python  → roda os testes da função e mostra cada resultado
│       ├─ C#      → compara a saída do programa com a esperada
│       └─ Erro    → mostra a mensagem em inglês, a tradução e como resolver
│
├─ Registra cada resposta
│   ├─ Acerto  → soma XP e espaça a próxima revisão
│   └─ Erro    → agenda a revisão para o dia seguinte
│
├─ Conclui a lição com 70% ou mais e mostra o resultado
│
└─ Salva o progresso no aparelho e envia para a nuvem em poucos segundos
```

### ✮ Pré-Requisitos

⋆˚✮ Antes de começar, você vai precisar ter instalado em sua máquina:

| Ferramenta | Motivo |
| :--- | :--- |
| [Node.js](https://nodejs.org) 18 ou superior | instalar as dependências, rodar e gerar o aplicativo |
| [.NET SDK](https://dotnet.microsoft.com/download) 10 | publicar o compilador de C# que roda no navegador |
| [Python](https://www.python.org) 3.11 ou superior | opcional: conferir o conteúdo das lições nos testes |
| Microsoft Edge | opcional: teste de ponta a ponta |
| Conta no [Supabase](https://supabase.com) | opcional: login e sincronização entre aparelhos |

### ✮ Configuração

#### ⋆ Passo a passo para baixar

```bash
# Clone este repositório
$ git clone https://github.com/Rhebecca-Taih/arcano

# Acesse a pasta do projeto
$ cd arcano

# Instale as dependências
$ npm install

# Publique o compilador de C# (uma vez, e de novo sempre que a pasta csharp mudar)
$ npm run csharp

# Gere o aplicativo e abra em http://localhost:4173
$ npm run build
$ npm run preview
```

Para desenvolver com recarga automática, use `npm run dev`.

#### ⋆ Configuração ENV

Copie `env.exemplo`, renomeie para `.env` e preencha com os dados do seu projeto no Supabase. Sem o `.env`, o aplicativo funciona normalmente, só sem login e sincronização.

| Variável | O que controla |
| :--- | :--- |
| `VITE_SUPABASE_URL` | endereço do projeto no Supabase |
| `VITE_SUPABASE_CHAVE` | chave pública (publishable) do projeto |

#### ⋆ Banco de dados (sincronização)

No Supabase, abra **SQL Editor**, cole o conteúdo de `supabase/arcano.sql` e clique em **Run**. O script cria a tabela do progresso e a regra de acesso, em que cada pessoa lê e grava somente a própria linha. Rodar de novo não duplica nada.

#### ⋆ Testes

| Comando | O que confere |
| :--- | :--- |
| `npm run teste` | regras do progresso (XP, sequência, revisão espaçada, junção entre aparelhos) e o conteúdo de Python de todas as lições, executado no Python instalado |
| `npm run teste:navegador` | o aplicativo inteiro no Edge sem janela, na largura de um celular, e o conteúdo de C# no compilador do aplicativo |

#### ⋆ Publicação

O aplicativo é estático e publica no Cloudflare Workers, com a configuração em `wrangler.jsonc`:

```bash
$ npm run csharp
$ npm run build
$ npx wrangler deploy
```

## ⋆˚✮ Stack

`React 18` · `Vite 5` · `Pyodide` · `.NET 10 WebAssembly` · `Roslyn` · `Supabase` · `Cloudflare Workers` · `PWA`

## ⋆˚✮ Autora

Feito por [Rhebecca Santos](https://linkedin.com/in/rhebecca-tainara)

<sub>Licença em [LICENSE](./LICENSE)</sub>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=100&color=0:8323b5,100:000000&section=footer" alt=""/>
