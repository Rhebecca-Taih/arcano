<img src="./assets/readme/cabecalho.svg" width="100%" alt="Arcano: da ideia ao código, Python e C# lado a lado, o erro de hoje volta amanhã"/>

<br>

<div align="center">
  <samp>
    Aplicativo de estudos de programação, da lógica ao React,<br>
    com Python e C# lado a lado, código que roda no próprio navegador<br>
    e revisões que voltam no dia certo.
  </samp>
  <br><br>
  <img src="https://img.shields.io/badge/React-000000?style=for-the-badge&logo=react&logoColor=deaaf9" alt="React"/>
  <img src="https://img.shields.io/badge/Python-000000?style=for-the-badge&logo=python&logoColor=deaaf9" alt="Python"/>
  <img src="https://img.shields.io/badge/C%23-000000?style=for-the-badge&logo=dotnet&logoColor=deaaf9" alt="C#"/>
  <img src="https://img.shields.io/badge/WebAssembly-000000?style=for-the-badge&logo=webassembly&logoColor=deaaf9" alt="WebAssembly"/>
  <img src="https://img.shields.io/badge/status-em_produção-8323B5?style=for-the-badge&labelColor=000000" alt="Status: em produção"/>
</div>

<br>

<div align="center">
  <img src="./assets/readme/demonstracao.webp" width="100%" alt="Animação do aplicativo em uso: a visão geral com as fases em órbita, a missão do dia com Pomodoro, a trilha, uma lição com Python e C#, um código executado no Treino, uma carta de inglês e o mapa de habilidades"/>
  <br>
  <sub>O aplicativo em uso, com um progresso de exemplo</sub>
</div>

<br>

<h2 align="center"><samp>⋆˚✮ Contexto</samp></h2>

<br>

<img align="left" width="36" src="./assets/readme/icone-info-4.svg" alt=""/> Aprender duas linguagens ao mesmo tempo costuma virar duas trilhas separadas, com a mesma ideia explicada duas vezes. O Arcano parte da lógica: cada conceito aparece em português, com uma analogia, e segue para o código em Python e C#. A prática vem na sequência, com o código rodando na própria página, e as mensagens de erro chegam em inglês, como cada linguagem as escreve, com a tradução e o significado.

<br>

<h2 align="center"><samp>⋆˚✮ Funcionalidades</samp></h2>

<div align="center">
  <img src="./assets/readme/cartao-trilha.svg" width="412" alt="Trilha: 15 fases, do zero ao avançado; Python e C# lado a lado; Git, SQL, APIs, JS e React; Check-up técnico de 8 áreas"/>
  <img src="./assets/readme/cartao-codigo-de-verdade.svg" width="412" alt="Código de verdade: Execução dentro do navegador; Testes a cada exercício; Dicas antes da resposta; Erro traduzido e explicado"/>
  <img src="./assets/readme/cartao-memoria.svg" width="412" alt="Memória: Revisão espaçada dos erros; Tópicos em 1, 7 e 30 dias; Flashcards de inglês prontos; Importação de baralhos do Anki"/>
  <img src="./assets/readme/cartao-dia-a-dia.svg" width="412" alt="Dia a dia: Missão e desafio do dia; Pomodoro e notas da sessão; XP, sequência e conquistas; Progresso em cada aparelho"/>
</div>

<br>

<h2 align="center"><samp>⋆˚✮ Destaques técnicos</samp></h2>

<br>

<img align="left" width="36" src="./assets/readme/icone-codigo-3.svg" alt=""/> **Python no navegador:** o interpretador CPython compilado para WebAssembly (Pyodide) roda em um Web Worker, separado da tela. A interface responde durante a execução, e um programa que passa do tempo limite é interrompido.

<img align="left" width="36" src="./assets/readme/icone-janela-3.svg" alt=""/> **C# no navegador:** o compilador oficial (Roslyn) roda em .NET WebAssembly, dentro de um iframe isolado, com as mesmas mensagens do Visual Studio. Laços e chamadas são contados, e um laço infinito vira uma mensagem explicada.

<img align="left" width="36" src="./assets/readme/icone-base.svg" alt=""/> **SQL e JavaScript nos exemplos:** as consultas rodam em um banco SQLite em memória, e o JavaScript, em um Worker isolado com console próprio e limite de tempo.

<img align="left" width="36" src="./assets/readme/icone-certo.svg" alt=""/> **Conteúdo conferido por teste:** as respostas de código das 50 lições são executadas no Python instalado e no compilador de C# do próprio aplicativo, da saída esperada até a solução de cada exercício.

<img align="left" width="36" src="./assets/readme/icone-atualizar.svg" alt=""/> **Progresso combinado entre aparelhos:** ao sincronizar, dias de estudo, melhores notas, revisões, anotações e cartas dos dois lados entram na conta, sem que um aparelho substitua o outro.

<img align="left" width="36" src="./assets/readme/icone-camadas.svg" alt=""/> **Importação do Anki no próprio aparelho:** o arquivo do baralho é aberto e lido no navegador, com áudio e imagens, e o conteúdo das cartas passa por limpeza antes de aparecer na tela.

<img align="left" width="36" src="./assets/readme/icone-estrela.svg" alt=""/> **Cenas 3D sob demanda:** cada cena em Three.js é montada quando a tela dela abre e pausa fora de vista; no celular, o céu de estrelas é desenhado uma única vez.

<img align="left" width="36" src="./assets/readme/icone-balao-3.svg" alt=""/> **Professor com IA, opcional:** no computador, uma ponte local permite pedir outra explicação, uma pista ou a revisão do código. A IA entra como ferramenta de apoio e só responde texto; lições, exercícios e correção funcionam sem ela.

<img align="left" width="36" src="./assets/readme/icone-nota.svg" alt=""/> **Progresso no Obsidian:** com a ponte ligada, um resumo com números e títulos de lição vira uma nota Markdown no vault, atualizada a cada mudança.

<img align="left" width="36" src="./assets/readme/icone-lupa.svg" alt=""/> **Teste de ponta a ponta:** um navegador sem janela percorre o aplicativo na largura de um celular, com 227 verificações, da lição completa ao envio do progresso.

<img align="left" width="36" src="./assets/readme/icone-baixar.svg" alt=""/> **Aplicativo instalável:** PWA com ícone próprio, cache versionado e navegação inferior no celular.<br><br>

<br>

<h2 align="center"><samp>⋆˚✮ Aprofundamento do Projeto</samp></h2>

<h3 align="center"><samp>✮ Como funciona</samp></h3>

<div align="center">
  <img src="./assets/readme/caminho.svg" width="700" alt="A lição leva da ideia ao código, a prática registra o que foi errado e a revisão traz o exercício de volta até ele ser dominado"/>
</div>

<br>

<div align="center">
  <img src="./assets/readme/etapa-ao-abrir-o-aplicativo.svg" width="412" alt="1. Ao abrir o aplicativo: Carrega o progresso salvo no aparelho; Com login, combina com o da nuvem; Monta a missão e a próxima lição; Separa as revisões do dia"/>
  <img src="./assets/readme/etapa-ao-estudar-uma-licao.svg" width="412" alt="2. Ao estudar uma lição: Apresenta a ideia com uma analogia; Mostra o código, que roda na página; Aponta diferenças e erros comuns; Prepara o C# em segundo plano"/>
  <img src="./assets/readme/etapa-ao-praticar.svg" width="412" alt="3. Ao praticar: Executa Python ou C# no navegador; Confere o resultado com testes; Traduz e explica a mensagem de erro; Conclui a lição com 70% ou mais"/>
  <img src="./assets/readme/etapa-ao-registrar-a-resposta.svg" width="412" alt="4. Ao registrar a resposta: Soma XP e espaça a revisão no acerto; Marca o erro para o dia seguinte; Salva o progresso no aparelho; Envia para a nuvem em segundos"/>
</div>

<h3 align="center"><samp>✮ Pré-Requisitos</samp></h3>

<div align="center">
  <a href="https://nodejs.org"><img src="./assets/readme/ferramenta-node-js-22-ou-mais-novo.svg" width="412" alt="Node.js 22 ou mais novo: dependências, testes e build"/></a>
  <a href="https://dotnet.microsoft.com/download"><img src="./assets/readme/ferramenta-net-sdk-10.svg" width="412" alt=".NET SDK 10: publicar o compilador de C#"/></a>
  <a href="https://www.python.org"><img src="./assets/readme/ferramenta-python-3-11-ou-mais-novo.svg" width="412" alt="Python 3.11 ou mais novo: conferir o conteúdo nos testes"/></a>
  <a href="https://www.microsoft.com/edge"><img src="./assets/readme/ferramenta-microsoft-edge.svg" width="412" alt="Microsoft Edge: teste de ponta a ponta"/></a>
  <a href="https://supabase.com"><img src="./assets/readme/ferramenta-projeto-no-supabase.svg" width="412" alt="Projeto no Supabase: opcional: login e sincronização"/></a>
  <a href="https://git-scm.com"><img src="./assets/readme/ferramenta-git.svg" width="412" alt="Git: clonar o repositório"/></a>
</div>

<h3 align="center"><samp>✮ Configuração</samp></h3>

```bash
# Clone este repositório e acesse a pasta
$ git clone https://github.com/Rhebecca-Taih/arcano
$ cd arcano

# Instale as dependências
$ npm install

# Publique o compilador de C# (uma vez, e de novo quando a pasta csharp mudar)
$ npm run csharp

# Gere o aplicativo e abra em http://localhost:4173
$ npm run build
$ npm run preview

# Rode os testes: regras e conteúdo, depois o aplicativo inteiro no navegador
$ npm run teste
$ npm run teste:navegador
```

<div align="center">
  <img src="./assets/readme/ajuste-supabase.svg" width="412" alt="Supabase. VITE_SUPABASE_URL: endereço do projeto; VITE_SUPABASE_CHAVE: chave pública (publishable) do projeto; supabase/arcano.sql: tabela do progresso e regra de acesso"/>
  <img src="./assets/readme/ajuste-ponte-local.svg" width="412" alt="Ponte local. npm run ponte: liga o professor e a nota no computador; ORACULO_VAULT: vault do Obsidian que recebe a nota; ARCANO_PONTE_COMANDO: comando de IA que responde como professor"/>
</div>

<img align="left" width="36" src="./assets/readme/icone-nuvem.svg" alt=""/> Copie `env.exemplo`, renomeie para `.env` e preencha com os dados do projeto no Supabase. Sem o `.env`, o aplicativo funciona normalmente, com o progresso guardado no aparelho.

<img align="left" width="36" src="./assets/readme/icone-trava.svg" alt=""/> A regra de acesso criada por `supabase/arcano.sql` permite que cada pessoa leia e grave somente o próprio progresso. O script pode ser executado mais de uma vez.

<img align="left" width="36" src="./assets/readme/icone-link.svg" alt=""/> A ponte local aceita pedidos apenas do aplicativo. O comando de IA que responde como professor é definido em `ARCANO_PONTE_COMANDO`, no `.env`, e precisa estar instalado e conectado no computador.

<br>

<h2 align="center"><samp>⋆˚✮ Stack</samp></h2>

<div align="center">
  <img src="./assets/readme/stack-react-18.svg" width="98" alt="React 18"/>
  <img src="./assets/readme/stack-vite-5.svg" width="98" alt="Vite 5"/>
  <img src="./assets/readme/stack-javascript.svg" width="98" alt="JavaScript"/>
  <img src="./assets/readme/stack-pyodide.svg" width="98" alt="Pyodide"/>
  <img src="./assets/readme/stack-roslyn.svg" width="98" alt="Roslyn"/>
  <img src="./assets/readme/stack-net-10.svg" width="98" alt=".NET 10"/>
  <img src="./assets/readme/stack-supabase.svg" width="98" alt="Supabase"/>
  <img src="./assets/readme/stack-cloudflare.svg" width="98" alt="Cloudflare"/>
</div>

<br>
<br>

<div align="center">
  <samp>Feito por <a href="https://linkedin.com/in/rhebecca-tainara">Rhebecca Santos</a></samp>
  <br>
  <sub>Visual e flashcards baseados no <a href="https://github.com/CauaHm/Career-os">Career-OS</a>, de CauaHm, com autorização</sub>
  <br>
  <sub>Licença em <a href="./LICENSE">LICENSE</a></sub>
</div>

<br>

<img src="./assets/readme/rodape.svg" width="100%" alt=""/>
