// O que a página de estudo acrescenta a cada lição do Arcano, no formato do Career-OS:
// why ("No seu dia a dia"), viz (visual interativo), key (pontos-chave), q (teste rápido) e links.
// O resto (ideia, analogia, Python × C#, erros comuns e exercícios) vem da própria lição.

const passo = (line, vars, note) => ({ line, vars, note });

export const ESTUDO_LICOES = {
  algoritmo: {
    why: 'Antes de qualquer robô existir, alguém escreveu os passos em português: "abrir o site, buscar vagas, filtrar as de estágio, mandar no Telegram". Programar é traduzir esses passos para uma linguagem.',
    viz: { type: 'codestep', lang: 'python', title: 'Entrada, processamento e saída', stateTitle: 'Memória', code: 'nota1 = 8\nnota2 = 6\nmedia = (nota1 + nota2) / 2\nprint(media)', steps: [passo(0, { nota1: 8 }, 'Entrada: o programa recebe a primeira nota.'), passo(1, { nota1: 8, nota2: 6 }, 'Entrada: a segunda nota.'), passo(2, { nota1: 8, nota2: 6, media: 7.0 }, 'Processamento: soma e divide.'), passo(3, { nota1: 8, nota2: 6, media: 7.0, tela: '7.0' }, 'Saída: mostra o resultado.')] },
    key: ['Algoritmo = passos em ordem para resolver um problema.', 'Quase todo programa: entrada → processamento → saída.', 'Escreva os passos em português antes do código.'],
    q: { q: 'Num programa que calcula a média de notas, o que é a "entrada"?', o: ['O print da média', 'As notas recebidas', 'A divisão por 2', 'O nome do arquivo'], a: 1, e: 'Entrada é o que o programa recebe para trabalhar: as notas.' },
    links: [['Python: tutorial oficial', 'https://docs.python.org/pt-br/3/tutorial/']]
  },
  variaveis: {
    why: 'Todo dado que um programa usa mora numa variável: o token do bot, a lista de vagas, o saldo de uma caixinha. Escolher bons nomes é metade de um código fácil de ler.',
    viz: { type: 'codestep', lang: 'python', title: 'O = guarda, não compara', stateTitle: 'Memória', code: 'idade = 20\nidade = idade + 1\nnome = "Ana"\nestuda = True', steps: [passo(0, { idade: 20 }, 'Guarda 20 no nome idade.'), passo(1, { idade: 21 }, 'Calcula idade + 1 (21) e guarda de novo em idade.'), passo(2, { idade: 21, nome: '"Ana"' }, 'Texto vai entre aspas: tipo str.'), passo(3, { idade: 21, nome: '"Ana"', estuda: 'True' }, 'Booleano: verdadeiro ou falso.')] },
    key: ['`=` guarda um valor; não é "igual".', 'Tipos básicos: int, float/double, str/string, bool.', 'Nomes claros: `total_gasto` e não `x`.'],
    q: { q: 'Depois de `x = 5` e `x = x * 2`, quanto vale x?', o: ['5', '10', 'Erro', 'x * 2'], a: 1, e: 'O lado direito é calculado primeiro (5 * 2 = 10) e o resultado é guardado em x.' }
  },
  operadores: {
    why: 'O operador `%` decide se um número é par, se é hora de mandar o resumo do dia ou de quantas em quantas páginas pausar um robô. Os lógicos (`and`, `or`) montam os filtros de qualquer busca.',
    key: ['`/` divide com decimais; `//` (Python) divide inteiro; `%` dá o resto.', 'Comparações dão True ou False.', '`and` exige as duas; `or` aceita uma.'],
    q: { q: 'Quanto é `17 % 5`?', o: ['3', '2', '3.4', '12'], a: 1, e: '17 dividido por 5 dá 3 e sobra 2. O `%` devolve o resto: 2.' }
  },
  condicionais: {
    why: 'Filtrar vagas ("se for estágio e for remota, envia"), validar formulário, escolher a mensagem certa: decisões estão em todo programa.',
    viz: { type: 'codestep', lang: 'python', title: 'Qual caminho o programa toma?', stateTitle: 'Estado', code: 'nota = 5\n\nif nota >= 6:\n    print("aprovada")\nelif nota >= 4:\n    print("recuperação")\nelse:\n    print("reprovada")', steps: [passo(0, { nota: 5 }, 'nota vale 5.'), passo(2, { nota: 5, 'nota >= 6': 'False' }, 'Primeira condição é falsa: pula o bloco.'), passo(4, { nota: 5, 'nota >= 4': 'True' }, 'Segunda condição é verdadeira.'), passo(5, { nota: 5, tela: 'recuperação' }, 'Roda só este bloco; o else é ignorado.')] },
    key: ['if → elif/else if → else: só um caminho roda.', 'A ordem das condições importa.', 'Python usa indentação; C#, chaves.'],
    q: { q: 'Com `nota = 9`, quantos blocos de um if/elif/else rodam?', o: ['Todos os verdadeiros', 'Só o primeiro verdadeiro', 'Nenhum', 'Sempre o else'], a: 1, e: 'Achou a primeira condição verdadeira, roda aquele bloco e sai do if inteiro.' }
  },
  lacos: {
    why: 'Percorrer as vagas de uma página, tentar de novo até 3 vezes, ler cada linha de um arquivo: laços são o motor de toda automação.',
    viz: { type: 'codestep', lang: 'python', title: 'O laço, volta a volta', stateTitle: 'Memória', code: 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)', steps: [passo(0, { total: 0 }, 'Começa com 0.'), passo(2, { i: 1, total: 1 }, '1ª volta: i = 1.'), passo(2, { i: 2, total: 3 }, '2ª volta: i = 2.'), passo(2, { i: 3, total: 6 }, '3ª volta: i = 3. O range(1, 4) para antes do 4.'), passo(3, { total: 6, tela: '6' }, 'Saiu do laço e mostra o total.')] },
    key: ['for: sabe quantas vezes (ou percorre uma coleção).', 'while: repete enquanto a condição for verdadeira.', 'range(1, 4) vai de 1 a 3.', 'while sem mudar a condição = laço infinito.'],
    q: { q: 'Quantas vezes `for i in range(5)` repete?', o: ['4', '5', '6', 'Infinitas'], a: 1, e: 'range(5) gera 0, 1, 2, 3, 4: cinco valores.' }
  },
  funcoes: {
    why: 'No vagas-bot, cada fonte de vagas é uma função, e o envio ao Telegram é outra. Funções deixam testar e trocar uma parte sem mexer no resto.',
    viz: { type: 'codestep', lang: 'python', title: 'Chamar uma função', stateTitle: 'Memória', code: 'def dobro(n):\n    return n * 2\n\nresultado = dobro(5)\nprint(resultado)', steps: [passo(0, {}, 'def só define a função; nada roda ainda.'), passo(3, { chamada: 'dobro(5)' }, 'A chamada pula para dentro da função.'), passo(1, { n: 5, devolve: 10 }, 'n recebe 5; return devolve 10.'), passo(3, { resultado: 10 }, 'O valor devolvido é guardado em resultado.'), passo(4, { resultado: 10, tela: '10' }, 'print mostra.')] },
    key: ['Função = código com nome, reaproveitável.', 'Parâmetros entram; return devolve.', 'print mostra; return entrega o valor para quem chamou.'],
    q: { q: 'Uma função tem `print(x * 2)` mas nenhum return. O que `y = f(3)` guarda em y?', o: ['6', 'None (nada)', '"6"', 'Erro'], a: 1, e: 'Sem return, a função devolve None. O print só mostrou na tela.' }
  },
  listas: {
    why: 'A resposta de uma API de vagas é uma lista; as linhas de um CSV são uma lista; os lançamentos do mês são uma lista. Saber indexar, percorrer e adicionar é usado o tempo todo.',
    key: ['Índice começa no 0.', '`lista[-1]` é o último (Python).', '`len` conta; `append` adiciona no fim.', 'Texto também tem índice: `"Ana"[0]` é "A".'],
    q: { q: 'Em `frutas = ["maçã", "banana", "uva"]`, o que é `frutas[1]`?', o: ['"maçã"', '"banana"', '"uva"', 'Erro'], a: 1, e: 'O índice começa no 0: [0] é maçã, [1] é banana.' }
  },
  'py-print-input': {
    why: 'Os primeiros robôs e scripts conversam pelo terminal: pedem um caminho, mostram o progresso. E `int(input())` é a porta de entrada dos exercícios de lógica.',
    key: ['print separa com espaço e pula linha.', '`sep=` e `end=` mudam isso.', 'input sempre devolve texto: converta com int() ou float().'],
    q: { q: 'O que `idade = input()` guarda quando se digita 20?', o: ['O número 20', 'O texto "20"', 'None', 'Erro'], a: 1, e: 'input devolve sempre texto. Para fazer conta, use `int(input())`.' }
  },
  'py-fstrings': {
    why: 'Mensagens do Telegram, nomes de arquivos com data, valores em reais: tudo montado com f-string. É também o jeito mais legível de depurar: `print(f"{vaga=}")`.',
    key: ['`f"...{expressão}..."` calcula o que está entre chaves.', '`:.2f` duas casas; `:03d` completa com zeros; `:,` separa milhares.', '`{x=}` mostra o nome e o valor (ótimo para depurar).'],
    q: { q: 'O que `f"{3.14159:.2f}"` mostra?', o: ['3.14159', '3.14', '3.1', '3'], a: 1, e: '`.2f` = duas casas decimais, com arredondamento.' }
  },
  'py-colecoes': {
    why: 'Set é o jeito mais rápido de não repetir: o vagas-bot guarda os ids já enviados para não mandar a mesma vaga duas vezes. Tupla aparece em coordenadas e em retorno de várias coisas.',
    key: ['Lista: ordem, repete, muda.', 'Tupla: ordem, não muda.', 'Set: sem ordem, sem repetidos, `in` muito rápido.'],
    q: { q: 'Qual coleção usar para guardar ids de vagas já enviadas e checar rápido se uma vaga é nova?', o: ['Lista', 'Tupla', 'Set', 'String'], a: 2, e: 'Set não repete e responde `id in enviados` em tempo constante.' }
  },
  'py-dicionarios': {
    why: 'JSON de API vira dicionário em Python. Configurações, contagens e "id → objeto" também. É a estrutura que mais aparece em código real.',
    viz: { type: 'hashmap', keys: ['Ana', 'Bia', 'Caio', 'Duda', 'Eva'] },
    key: ['`d["chave"]` lê (erro se não existe).', '`d.get("chave", padrão)` lê com segurança.', '`for k, v in d.items()` percorre os pares.', 'Busca por chave é O(1).'],
    q: { q: 'O que `idades.get("Zé", 0)` devolve se "Zé" não existe?', o: ['Erro KeyError', '0', 'None', '"Zé"'], a: 1, e: '`get` devolve o padrão informado quando a chave não existe.' }
  },
  'py-import': {
    why: 'Ninguém escreve tudo do zero: `json`, `datetime`, `pathlib` (prontos) e `requests`, `selenium`, `pandas` (instalados com pip) fazem o trabalho pesado dos robôs.',
    viz: { type: 'terminal', title: 'Biblioteca padrão × pacote instalado', host: 'python@estudo', intro: 'Clique nos comandos.', cmds: [
      { cmd: 'python -c "import json; print(json.dumps({\'ok\': True}))"', out: '{"ok": true}', note: 'json já vem com o Python' },
      { cmd: 'python -c "import requests"', out: "ModuleNotFoundError: No module named 'requests'", note: 'requests não vem: precisa instalar' },
      { cmd: 'pip install requests', out: 'Successfully installed requests-2.32.3', note: 'agora o import funciona' },
      { cmd: 'pip freeze > requirements.txt', out: '', note: 'guarda a lista de pacotes do projeto' }
    ] },
    key: ['`import m` → `m.funcao()`; `from m import f` → `f()`.', 'Biblioteca padrão já vem; o resto é `pip install`.', 'requirements.txt lista os pacotes do projeto.'],
    q: { q: 'Qual erro aparece ao importar um pacote que não foi instalado?', o: ['NameError', 'ModuleNotFoundError', 'ImportWarning', 'SyntaxError'], a: 1, e: 'ModuleNotFoundError: o Python não achou o módulo. Instale com pip.' },
    links: [['Python: biblioteca padrão', 'https://docs.python.org/pt-br/3/library/index.html']]
  },
  'cs-estrutura': {
    why: 'O widget de bateria e o leitor de hardware são projetos .NET: entender o .csproj e o Program.cs é o que permite abrir, rodar e mudar esses projetos.',
    viz: { type: 'terminal', title: 'Criar e rodar um projeto C#', host: 'dotnet@estudo', intro: 'Clique nos comandos na ordem.', cmds: [
      { cmd: 'dotnet new console -n MeuApp', out: 'The template "Console App" was created successfully.', note: 'cria MeuApp.csproj e Program.cs' },
      { cmd: 'cd MeuApp', out: '', note: '' },
      { cmd: 'dotnet run', out: 'Hello, World!', note: 'compila e roda' },
      { cmd: 'dotnet add package Humanizer', out: "info : PackageReference for package 'Humanizer' added", note: 'pacotes NuGet = pip do C#' }
    ] },
    key: ['`dotnet new console` cria o projeto.', '.csproj = ficha do projeto; Program.cs = código.', 'O programa começa no `Main` (ou nas instruções de topo).'],
    q: { q: 'Qual arquivo lista a versão do .NET e os pacotes do projeto?', o: ['Program.cs', 'MeuApp.csproj', 'appsettings.json', 'README.md'], a: 1, e: 'O .csproj é a ficha do projeto: versão, pacotes e configurações de build.' },
    links: [['C#: tutorial de console', 'https://learn.microsoft.com/pt-br/dotnet/core/tutorials/with-visual-studio-code']]
  },
  'cs-tipos-console': {
    why: 'No C#, o tipo errado não compila: é o compilador pegando o erro antes de rodar. E `decimal` é o tipo certo para dinheiro em qualquer sistema financeiro.',
    key: ['Tipo fixo: int, long, double, decimal (dinheiro, com m), bool, string.', '`var` deduz o tipo, mas ele continua fixo.', 'Console.WriteLine mostra; Console.ReadLine lê texto.', 'Converter: int.Parse ou int.TryParse.'],
    q: { q: 'Qual tipo usar para R$ 19,90?', o: ['int', 'double', 'decimal', 'string'], a: 2, e: '`decimal` (19.90m) guarda casas decimais exatas, sem erro de arredondamento.' }
  },
  'cs-if-switch': {
    why: 'switch de expressão deixa tabelas de regras curtas e claras: status → mensagem, código → descrição. Aparece em quase toda API em C#.',
    key: ['Condição entre parênteses, bloco entre chaves.', 'switch para vários valores fixos.', 'switch de expressão: `x switch { 1 => "a", _ => "b" }`.'],
    q: { q: 'No switch de expressão do C#, o que significa `_ =>`?', o: ['Erro', 'Qualquer outro caso (o padrão)', 'Valor vazio', 'Um comentário'], a: 1, e: '`_` é o caso padrão, como o `else`.' }
  },
  'cs-arrays-list': {
    why: 'Coleções de leituras de sensores, linhas de um relatório, itens de uma tela: `List<T>` é a coleção do dia a dia no C#.',
    key: ['Array: tamanho fixo, `.Length`.', 'List<T>: cresce, `.Add`, `.Count`.', 'foreach percorre os dois.'],
    q: { q: 'Qual propriedade dá o tamanho de uma List<T>?', o: ['.Length', '.Count', '.Size', '.len()'], a: 1, e: 'List usa `.Count`; array usa `.Length`.' }
  },
  'cs-strings': {
    why: 'Limpar e comparar texto (nomes de arquivos, títulos de vagas, entradas de formulário) é tarefa diária. Lembrar que string não muda evita o bug de "chamei Trim() e nada aconteceu".',
    key: ['string é imutável: métodos devolvem texto novo.', 'Trim, ToUpper, Contains, Replace, Split.', 'Interpolação: `$"Oi, {nome}"`.'],
    q: { q: 'Depois de `s.Trim();` (sem atribuir), s mudou?', o: ['Sim', 'Não: Trim devolve um texto novo', 'Só os espaços da direita', 'Dá erro'], a: 1, e: 'Strings não mudam. É preciso guardar: `s = s.Trim();`.' }
  },
  dicionarios: {
    why: 'Contar ocorrências, agrupar por categoria, achar um item pelo id: a troca de "procurar na lista" por "buscar no dicionário" é a otimização mais comum em código de iniciante.',
    viz: { type: 'hashmap', keys: ['pera', 'uva', 'maçã', 'kiwi', 'banana'] },
    key: ['Chave → valor; busca pelo nome, não pela posição.', 'Busca O(1), contra O(n) da lista.', 'Chaves não se repetem.'],
    q: { q: 'Para contar quantas vezes cada palavra aparece num texto, qual estrutura usar?', o: ['Lista', 'Dicionário palavra → contagem', 'Tupla', 'Uma string'], a: 1, e: 'O dicionário guarda cada palavra uma vez, com a contagem como valor.' },
    links: [['Python: dicionários', 'https://docs.python.org/pt-br/3/tutorial/datastructures.html#dictionaries']]
  },
  escopo: {
    why: 'Bug clássico: mudar uma variável dentro da função e esperar que mude fora. Entender escopo explica por que funções conversam por parâmetros e return.',
    viz: { type: 'codestep', lang: 'python', title: 'Variável local nasce e morre com a função', stateTitle: 'Escopos', code: 'total = 10\n\ndef somar(x):\n    total = x + 1\n    return total\n\nr = somar(5)\nprint(total, r)', steps: [passo(0, { 'global total': 10 }, 'total global = 10.'), passo(6, { 'global total': 10, chamada: 'somar(5)' }, 'Chama somar.'), passo(3, { 'global total': 10, 'local x': 5, 'local total': 6 }, 'Este total é OUTRO, local à função.'), passo(4, { 'global total': 10, devolve: 6 }, 'return devolve 6; as locais somem.'), passo(7, { 'global total': 10, r: 6, tela: '10 6' }, 'O total global continua 10.')] },
    key: ['Variável criada na função é local.', 'Parâmetros também são locais.', 'Para levar um valor para fora: return.'],
    q: { q: 'Uma função faz `contador = contador + 1` com `contador` global, sem `global`. O que acontece no Python?', o: ['Soma normalmente', 'UnboundLocalError', 'Cria outro contador global', 'Nada'], a: 1, e: 'Atribuir dentro da função torna o nome local; ler antes de atribuir dá UnboundLocalError.' }
  },
  recursao: {
    why: 'Percorrer pastas e subpastas, ler uma estrutura de JSON aninhado, navegar numa árvore de categorias: problemas que se repetem dentro de si mesmos.',
    viz: { type: 'codestep', lang: 'python', title: 'fatorial(3), chamada por chamada', stateTitle: 'Pilha de chamadas', code: 'def fatorial(n):\n    if n <= 1:\n        return 1\n    return n * fatorial(n - 1)\n\nprint(fatorial(3))', steps: [passo(5, { pilha: 'fatorial(3)' }, 'Primeira chamada.'), passo(3, { pilha: 'fatorial(3) → fatorial(2)' }, '3 * fatorial(2): precisa esperar.'), passo(3, { pilha: 'fatorial(3) → fatorial(2) → fatorial(1)' }, '2 * fatorial(1): mais uma.'), passo(2, { 'fatorial(1)': 1 }, 'Caso base: devolve 1 sem chamar ninguém.'), passo(3, { 'fatorial(2)': '2 * 1 = 2' }, 'Volta: fatorial(2) termina.'), passo(3, { 'fatorial(3)': '3 * 2 = 6' }, 'Volta: fatorial(3) termina.'), passo(5, { tela: '6' }, 'Resultado.')] },
    key: ['Caso base: para a recursão.', 'Passo recursivo: problema menor.', 'Sem caso base = RecursionError / StackOverflow.'],
    q: { q: 'O que acontece numa função recursiva sem caso base?', o: ['Devolve 0', 'Chama a si mesma até estourar a pilha', 'Para sozinha', 'Vira um laço while'], a: 1, e: 'Sem condição de parada, as chamadas se acumulam até o limite (RecursionError no Python).' }
  },
  'busca-ordenacao': {
    why: 'Índice de banco de dados, autocompletar, achar uma vaga por data: tudo usa a ideia da busca binária, que só funciona em dados ordenados.',
    viz: [{ type: 'bsearch' }, { type: 'sort' }],
    key: ['Busca linear: O(n), qualquer lista.', 'Busca binária: O(log n), só em lista ordenada.', 'sorted()/sort() no Python; OrderBy/Sort no C#.'],
    q: { q: 'Quantas comparações, no máximo, a busca binária faz em 1.000 itens ordenados?', o: ['1.000', '500', 'cerca de 10', '1'], a: 2, e: 'Cada passo corta pela metade: 2^10 = 1024, então ~10 comparações.' },
    links: [['Visualgo: ordenação', 'https://visualgo.net/pt/sorting']]
  },
  'orientacao-objetos': {
    why: 'Uma Vaga com título e cidade, uma Conta com saldo e depósito, um Sensor com leitura: classes organizam dados e comportamento juntos. C# é orientado a objetos do começo ao fim.',
    viz: { type: 'layers', title: 'Classe e objetos', intro: 'Clique em cada parte.', layers: [
      { name: 'Classe Conta', tag: 'molde', c: '#deaaf9', desc: 'Descreve o que toda conta tem (titular, saldo) e faz (depositar, sacar).' },
      { name: 'Atributos', tag: 'dados', c: '#a35ce0', desc: '<code>titular</code>, <code>saldo</code>: cada objeto tem os seus valores.' },
      { name: 'Métodos', tag: 'ações', c: '#ffc46b', desc: '<code>depositar(valor)</code>: funções que usam e mudam os atributos do próprio objeto.' },
      { name: 'Objetos', tag: 'instâncias', c: '#6dffb0', desc: '<code>conta_ana = Conta("Ana")</code> e <code>conta_bia = Conta("Bia")</code>: duas contas, mesmo molde, saldos diferentes.' }
    ] },
    key: ['Classe = molde; objeto = coisa criada do molde.', 'Atributos guardam dados; métodos fazem ações.', 'O construtor (`__init__` / construtor) prepara o objeto.'],
    q: { q: 'Duas contas criadas da mesma classe compartilham o saldo?', o: ['Sim', 'Não: cada objeto tem seus próprios atributos', 'Só se forem do mesmo titular', 'Depende do Python'], a: 1, e: 'Cada objeto guarda seus próprios valores de atributo.' }
  },
  excecoes: {
    why: 'Rede cai, arquivo some, usuário digita "abc" onde era número. Robôs que rodam sozinhos precisam tratar o erro, registrar e seguir, em vez de morrer no meio.',
    viz: { type: 'codestep', lang: 'python', title: 'O caminho de uma exceção', stateTitle: 'Estado', code: 'try:\n    n = int("abc")\n    print("convertido")\nexcept ValueError:\n    print("não é número")\nfinally:\n    print("fim")', steps: [passo(0, {}, 'Entra no try.'), passo(1, { erro: { v: 'ValueError', s: 'err' } }, 'int("abc") lança ValueError.'), passo(3, { erro: 'ValueError' }, 'Pula o resto do try e cai no except certo.'), passo(4, { tela: 'não é número' }, 'Trata o erro.'), passo(6, { tela: 'não é número\nfim' }, 'finally roda sempre.')] },
    key: ['try: o que pode falhar; except: o que fazer.', 'Capture o tipo certo de erro.', 'finally roda sempre (fechar, limpar).'],
    q: { q: 'Quando o bloco finally roda?', o: ['Só se der erro', 'Só se não der erro', 'Sempre', 'Nunca, é opcional'], a: 2, e: 'finally roda com ou sem exceção. Ideal para fechar arquivos e conexões.' }
  },
  arquivos: {
    why: 'Histórico de vagas enviadas, cache, relatórios: robôs leem e gravam arquivos o tempo todo. Errar o modo ("w" em vez de "a") apaga o histórico.',
    key: ['"r" lê, "w" escreve do zero (apaga!), "a" acrescenta.', '`with open(...)` fecha sozinho.', 'Use `encoding="utf-8"` para acentos.'],
    q: { q: 'Qual modo acrescenta no fim sem apagar o arquivo?', o: ['"r"', '"w"', '"a"', '"x"'], a: 2, e: '"a" (append) escreve no fim. "w" apaga tudo antes de escrever.' }
  },
  'py-comprehension': {
    why: 'Filtrar vagas remotas, extrair só os títulos, converter uma coluna: uma linha de comprehension substitui quatro de laço. Aparece em todo código Python profissional.',
    key: ['`[expr for x in lista if cond]`.', 'Também existe para dict `{k: v for ...}` e set.', 'Se ficar difícil de ler, volte para o for.'],
    q: { q: 'O que `[n * 2 for n in [1, 2, 3] if n > 1]` produz?', o: ['[2, 4, 6]', '[4, 6]', '[2, 3]', '[1, 2, 3]'], a: 1, e: 'Filtra 2 e 3 (n > 1) e dobra: [4, 6].' }
  },
  'py-json-csv': {
    why: 'APIs falam JSON; planilhas e exportações falam CSV. Converter entre os dois é uma das tarefas mais pedidas em vagas de automação e dados.',
    key: ['json.loads/dumps (texto); json.load/dump (arquivo).', 'csv.DictReader lê cada linha como dicionário.', '`ensure_ascii=False` mantém acentos.'],
    q: { q: 'Qual função transforma um dicionário em texto JSON?', o: ['json.loads', 'json.dumps', 'json.read', 'str()'], a: 1, e: '`dumps` = dump string: dados → texto. `loads` faz o caminho inverso.' },
    links: [['Fase APIs: JSON', '#/trilha']]
  },
  'py-classes': {
    why: '@dataclass elimina o código repetitivo de classes de dados, e `__str__` faz o print de um objeto mostrar algo útil em vez de `<Vaga object at 0x...>`.',
    key: ['`__str__` define o texto do print.', '@property cria atributo calculado.', '@dataclass gera __init__ e __repr__ sozinho.'],
    q: { q: 'O que o @dataclass gera automaticamente?', o: ['Um banco de dados', '__init__, __repr__ e comparação', 'Testes', 'Uma interface'], a: 1, e: 'A dataclass cria construtor, representação e igualdade a partir dos campos.' }
  },
  'py-datas': {
    why: 'Prazos de vaga, "publicada há 3 dias", agendamento em UTC no GitHub Actions: datas erradas por fuso horário são bugs reais de robôs.',
    key: ['date, datetime e timedelta.', 'strftime formata; strptime lê texto.', 'Servidores usam UTC; Brasília é UTC−3.'],
    q: { q: 'Como somar 7 dias a uma data?', o: ['data + 7', 'data + timedelta(days=7)', 'data.add(7)', 'data.day + 7'], a: 1, e: 'Intervalos de tempo são timedelta.' },
    links: [['Fase APIs: GitHub Actions e UTC', '#/trilha']]
  },
  'py-regex': {
    why: 'Extrair salário de um texto de vaga, validar e-mail, achar datas em HTML: o scraping do vagas-bot usa regex onde não há API.',
    key: ['\\d dígito, \\w letra/número, \\s espaço, . qualquer.', '+ um ou mais, * zero ou mais, ? opcional.', 're.search acha a primeira; re.findall acha todas.', 'Grupos ( ) capturam pedaços.'],
    q: { q: 'Qual padrão casa com "R$ 1500"?', o: ['`R\\$ \\d+`', '`R$ \\w`', '`\\d R$`', '`R\\$\\s?[a-z]+`'], a: 0, e: '`\\$` é o cifrão literal, espaço, e `\\d+` um ou mais dígitos.' },
    links: [['regex101: testar padrões', 'https://regex101.com/']]
  },
  'cs-classes': {
    why: 'Propriedades com `private set` protegem o estado: o saldo só muda por Depositar/Sacar, nunca direto. É o encapsulamento que entrevistas de C# perguntam.',
    key: ['Propriedade: `{ get; set; }`.', '`private set`: lê de fora, muda só por dentro.', 'Construtor garante objeto válido desde o início.'],
    q: { q: 'Para que serve `public decimal Saldo { get; private set; }`?', o: ['Esconder o saldo', 'Deixar ler de fora, mas mudar só por métodos da classe', 'Deixar o saldo constante', 'Nada'], a: 1, e: 'Leitura pública, escrita privada: o saldo só muda pelas regras da própria classe.' }
  },
  'cs-heranca': {
    why: 'Interfaces são a base de injeção de dependência e testes em C#: o código depende de `INotificador`, e a implementação (Telegram, e-mail, falso para teste) é trocável.',
    key: ['Herança: `class Filha : Mae`, com virtual/override.', 'Interface: contrato do que a classe faz.', 'Prefira interfaces para trocar implementações.'],
    q: { q: 'Qual a vantagem de depender de uma interface em vez de uma classe concreta?', o: ['Fica mais rápido', 'Dá para trocar a implementação sem mudar quem usa', 'Ocupa menos memória', 'É obrigatório no C#'], a: 1, e: 'Quem usa só conhece o contrato. Trocar Telegram por e-mail não muda o resto.' }
  },
  'cs-linq': {
    why: 'Filtrar, ordenar e somar coleções sem laço: LINQ é como SQL dentro do C#, e o Entity Framework transforma LINQ em SQL de verdade.',
    viz: { type: 'tabs', title: 'A mesma consulta em LINQ, SQL e Python', tabs: [
      { label: 'LINQ', code: 'var gasto = lancamentos\n    .Where(l => l.Tipo == "out")\n    .GroupBy(l => l.Categoria)\n    .Select(g => new { g.Key, Total = g.Sum(l => l.Valor) });', lang: 'csharp' },
      { label: 'SQL', code: "SELECT categoria, SUM(valor) AS total\nFROM lancamentos\nWHERE tipo = 'out'\nGROUP BY categoria;", lang: 'sql' },
      { label: 'Python', code: "from collections import defaultdict\ngasto = defaultdict(float)\nfor l in lancamentos:\n    if l.tipo == 'out':\n        gasto[l.categoria] += l.valor", lang: 'python' }
    ] },
    key: ['Where filtra, Select transforma, OrderBy ordena.', 'First/FirstOrDefault, Any, Count, Sum.', 'LINQ é preguiçoso: roda quando é percorrido (ToList).'],
    q: { q: 'Qual método LINQ corresponde ao WHERE do SQL?', o: ['Select', 'Where', 'Filter', 'OrderBy'], a: 1, e: 'Where filtra itens por uma condição.' },
    links: [['Fase SQL', '#/trilha'], ['LINQ: visão geral', 'https://learn.microsoft.com/pt-br/dotnet/csharp/linq/']]
  },
  'cs-excecoes': {
    why: 'NullReferenceException é o erro número 1 em C#. Saber ler a pilha e usar `?.`, `??` e TryParse evita a maioria deles.',
    key: ['Exceções são objetos (Exception e filhas).', 'catch do mais específico para o mais geral.', '`throw;` relança mantendo a pilha.', 'TryParse evita exceção em conversão.'],
    q: { q: 'Por que `throw;` é melhor que `throw ex;` ao relançar?', o: ['É mais curto', '`throw;` mantém a pilha original do erro', '`throw ex;` não compila', 'Não há diferença'], a: 1, e: '`throw ex;` reinicia a pilha, escondendo onde o erro nasceu.' }
  },
  'cs-generics': {
    why: '`List<T>`, `Dictionary<K, V>`, `Task<T>`: generics estão em toda linha de C#. Escrever um `Repositorio<T>` é o passo seguinte natural.',
    key: ['T é um tipo passado como parâmetro.', 'Escreve uma vez, serve para qualquer tipo, com checagem.', '`where T : classe` restringe os tipos aceitos.'],
    q: { q: 'O que o T em `List<T>` representa?', o: ['Um texto', 'O tipo dos itens, escolhido ao usar', 'Um tempo', 'Uma tabela'], a: 1, e: '`List<int>` e `List<string>`: o mesmo código com tipos diferentes, checados pelo compilador.' }
  },
  'big-o': {
    why: 'Um robô que compara cada vaga nova com todas as antigas numa lista (O(n²)) fica lento com o tempo; com um set (O(n)) não. Big O explica essa diferença numa entrevista.',
    viz: { type: 'bigo' },
    key: ['Big O mede como o trabalho cresce, não segundos.', 'O(1) < O(log n) < O(n) < O(n log n) < O(n²).', 'Laço dentro de laço sobre a mesma lista: O(n²).'],
    q: { q: 'Checar `x in lista` e `x in conjunto` (set): quais as complexidades?', o: ['O(1) e O(n)', 'O(n) e O(1)', 'Ambos O(n)', 'Ambos O(1)'], a: 1, e: 'Lista olha item por item (O(n)); set usa hash (O(1) em média).' },
    links: [['Big-O cheat sheet', 'https://www.bigocheatsheet.com/']]
  },
  'arvores-grafos': {
    why: 'Pastas e arquivos são uma árvore; links entre páginas, um grafo. Achar o caminho mais curto e evitar visitar duas vezes são as duas ideias que mais aparecem.',
    viz: { type: 'graph', nodes: [['início', 50, 10], ['vagas', 22, 38], ['perfil', 78, 38], ['estágio', 8, 72], ['júnior', 36, 72], ['projetos', 64, 72], ['contato', 92, 72]], edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] },
    key: ['Grafo: nós + arestas; árvore é um grafo sem ciclos.', 'Guardado como dicionário nó → vizinhos.', 'BFS (fila) acha o caminho mais curto; DFS (pilha) explora fundo.', 'Marque visitados para não entrar em ciclo.'],
    q: { q: 'Qual busca encontra o menor número de passos entre dois nós?', o: ['DFS', 'BFS', 'Busca binária', 'Ordenação'], a: 1, e: 'BFS visita por camadas: a primeira vez que encontra o destino é pelo caminho mais curto.' }
  },
  assincrono: {
    why: 'Buscar 10 fontes de vagas uma de cada vez soma todas as esperas; em paralelo, leva o tempo da mais lenta. Assíncrono é sobre aproveitar a espera.',
    viz: { type: 'sequence', title: 'Esperando três APIs ao mesmo tempo', actors: ['Programa', 'Fonte A', 'Fonte B', 'Fonte C'], intro: 'Os três pedidos saem antes de qualquer resposta.', steps: [
      { from: 0, to: 1, label: 'pede', note: 'Dispara o pedido A e não fica parado.' },
      { from: 0, to: 2, label: 'pede', note: 'Dispara B.' },
      { from: 0, to: 3, label: 'pede', note: 'Dispara C.' },
      { from: 2, to: 0, label: 'responde', kind: 'res', note: 'B chega primeiro.' },
      { from: 1, to: 0, label: 'responde', kind: 'res', note: 'Depois A.' },
      { from: 3, to: 0, label: 'responde', kind: 'res', note: 'C por último: o tempo total é o da mais lenta, não a soma.' }
    ] },
    key: ['Assíncrono aproveita o tempo de espera.', 'Serve para esperar rede/disco, não para contas pesadas.', 'Python: async/await + asyncio. C#: async/await + Task. JS: Promise.'],
    q: { q: 'Três pedidos de 1 s cada, em paralelo, levam cerca de quanto?', o: ['3 s', '1 s', '0 s', '2 s'], a: 1, e: 'Em paralelo, as esperas se sobrepõem: o total é o tempo do mais lento.' },
    links: [['Fase JavaScript: Promises e fetch', '#/trilha']]
  },
  'apis-json': {
    why: 'O vagas-bot conversa com Gupy, Greenhouse, Firestore e Telegram por APIs. É a base de qualquer integração entre sistemas.',
    viz: { type: 'sequence', title: 'Um pedido a uma API', actors: ['Seu código', 'API'], intro: 'Clique em Reproduzir.', steps: [
      { from: 0, to: 1, label: 'GET /vagas?q=estagio', note: 'Método GET, parâmetros na URL.' },
      { from: 1, to: 0, label: '200 + JSON', kind: 'res', note: 'Status 200 e as vagas em JSON.' },
      { from: 0, to: 1, label: 'POST /mensagens', note: 'POST com corpo JSON para criar algo.' },
      { from: 1, to: 0, label: '429 espere 5 s', kind: 'err', note: 'Muitos pedidos: a API pede para esperar.' }
    ] },
    key: ['API = programa conversando com programa, via HTTP.', 'GET busca, POST cria, PUT/PATCH altera, DELETE apaga.', 'Status 2xx ok, 4xx erro de quem pediu, 5xx do servidor.', 'JSON é o formato das respostas.'],
    q: { q: 'O que significa o status 404?', o: ['Tudo certo', 'Recurso não encontrado', 'Erro do servidor', 'Sem permissão'], a: 1, e: '404 = não existe nesse endereço.' },
    links: [['Fase APIs REST (10 tópicos)', '#/trilha']]
  },
  sql: {
    why: 'O Planejador Financeiro guarda tudo num Postgres (Supabase). Qualquer relatório, como gasto por categoria no mês, é uma consulta SQL.',
    viz: { type: 'tabs', title: 'As quatro consultas mais usadas', tabs: [
      { label: 'Filtrar', code: "SELECT name, amount FROM transactions\nWHERE month = '2026-11' ORDER BY amount DESC;", lang: 'sql' },
      { label: 'Somar', code: "SELECT month, SUM(amount) FROM transactions\nWHERE type = 'out' GROUP BY month;", lang: 'sql' },
      { label: 'Juntar', code: 'SELECT t.name, x.amount FROM transactions x\nJOIN tags t ON t.id = x.tag_id;', lang: 'sql' },
      { label: 'Alterar', code: "UPDATE wallets SET goal_amount = 3500 WHERE id = 3;", lang: 'sql' }
    ] },
    key: ['SELECT … FROM … WHERE … ORDER BY.', 'GROUP BY com SUM/COUNT resume.', 'JOIN junta tabelas pela chave.', 'UPDATE/DELETE sempre com WHERE.'],
    q: { q: 'Qual cláusula filtra linhas numa consulta?', o: ['SELECT', 'WHERE', 'ORDER BY', 'FROM'], a: 1, e: 'WHERE define quais linhas entram no resultado.' },
    links: [['Fase SQL completa, com console (10 tópicos)', '#/trilha']]
  },
  git: {
    why: 'Todo projeto do portfólio está no GitHub. Commits pequenos e mensagens claras são o que um recrutador vê ao abrir o histórico.',
    viz: { type: 'gitgraph' },
    key: ['status → add → commit → push.', 'Branch = linha de trabalho separada.', 'merge junta; rebase reescreve em cima.', 'Commit pequeno, mensagem que diz o porquê.'],
    q: { q: 'Qual comando escolhe o que entra no próximo commit?', o: ['git commit', 'git add', 'git push', 'git status'], a: 1, e: '`git add` coloca as mudanças no staging, a prévia do próximo commit.' },
    links: [['Fase Git completa (10 tópicos)', '#/trilha'], ['Learn Git Branching', 'https://learngitbranching.js.org/?locale=pt_BR']]
  },
  'py-generators': {
    why: 'Ler um arquivo de log de 2 GB linha a linha sem carregar tudo na memória: é para isso que generators existem. Decorators aparecem em Flask, pytest e no retry de robôs.',
    viz: { type: 'codestep', lang: 'python', title: 'O generator pausa e continua', stateTitle: 'Estado', code: 'def contar(ate):\n    n = 1\n    while n <= ate:\n        yield n\n        n += 1\n\nfor x in contar(2):\n    print(x)', steps: [passo(6, { gerador: 'criado, nada rodou' }, 'Chamar contar(2) só cria o generator.'), passo(3, { n: 1, entrega: 1 }, 'O for pede um valor: roda até o yield e pausa.'), passo(7, { x: 1, tela: '1' }, 'O for usa o valor.'), passo(4, { n: 2 }, 'Pede o próximo: continua de onde parou.'), passo(3, { n: 2, entrega: 2 }, 'Pausa de novo no yield.'), passo(2, { n: 3, fim: 'n > ate' }, 'Condição falsa: o generator termina e o for acaba.')] },
    key: ['yield entrega um valor e pausa.', 'Produz um item por vez: pouca memória.', 'Decorator = função que embrulha outra (@).'],
    q: { q: 'Qual a vantagem de um generator para ler um arquivo enorme?', o: ['Lê mais rápido do disco', 'Não precisa carregar o arquivo inteiro na memória', 'Ordena as linhas', 'Comprime o arquivo'], a: 1, e: 'Ele produz uma linha por vez, sob demanda.' }
  },
  'py-asyncio': {
    why: 'Buscar várias fontes de vagas ao mesmo tempo com httpx/aiohttp corta o tempo de execução no GitHub Actions, que tem limite de minutos.',
    viz: { type: 'sequence', title: 'asyncio.gather', actors: ['main()', 'buscar(A)', 'buscar(B)'], intro: 'gather roda as duas corrotinas juntas.', steps: [
      { from: 0, to: 1, label: 'await gather(...)', note: 'Agenda as duas corrotinas.' },
      { from: 0, to: 2, label: '', note: 'As duas começam e cada uma para no seu await.' },
      { from: 2, to: 0, label: 'pronto B', kind: 'res', note: 'B termina primeiro.' },
      { from: 1, to: 0, label: 'pronto A', kind: 'res', note: 'A termina; gather devolve [A, B] na ordem pedida.' }
    ] },
    key: ['async def cria corrotina; chamar não roda.', 'await espera e libera o laço de eventos.', 'asyncio.gather roda várias juntas.', 'asyncio.run(main()) é a porta de entrada.'],
    q: { q: 'O que acontece ao chamar `buscar()` (uma async def) sem await?', o: ['Roda normalmente', 'Só cria a corrotina; nada roda', 'Dá erro de sintaxe', 'Roda em outra thread'], a: 1, e: 'Sem await (ou gather/run), a corrotina é criada e nunca executada. O Python avisa: "coroutine was never awaited".' }
  },
  'py-testes': {
    why: 'Mudar um robô sem testes é torcer para não quebrar. Com pytest, cada correção ganha um teste e o erro não volta. O próprio Arcano roda dezenas de testes antes de publicar.',
    viz: { type: 'terminal', title: 'Rodando o pytest', host: 'projeto@pytest', intro: 'Clique nos comandos.', cmds: [
      { cmd: 'pytest', out: '======== test session starts ========\ncollected 6 items\n\ntests/test_filtros.py ....F.\n\nFAILED tests/test_filtros.py::test_remota - assert False == True\n==== 1 failed, 5 passed in 0.12s ====', note: 'um teste falhou: o filtro de vaga remota quebrou' },
      { cmd: 'pytest -x -k remota', out: 'tests/test_filtros.py F\n>       assert eh_remota("Home office") == True\nE       assert False == True', note: '-k filtra pelo nome; -x para no primeiro erro' },
      { cmd: 'pytest -q', out: '......\n6 passed in 0.10s', note: 'depois da correção, tudo verde' }
    ] },
    key: ['Teste = entrada conhecida + resultado esperado.', 'pytest acha funções test_* e roda.', 'Achou um bug? Escreva o teste antes de corrigir.'],
    q: { q: 'Qual a boa prática ao corrigir um bug?', o: ['Corrigir e seguir', 'Escrever um teste que reproduz o bug, depois corrigir', 'Apagar o teste que falha', 'Testar só no fim do projeto'], a: 1, e: 'O teste prova que o bug existia, que foi corrigido e impede que volte.' },
    links: [['pytest: primeiros passos', 'https://docs.pytest.org/en/stable/getting-started.html']]
  },
  'py-apis': {
    why: 'Cada fonte do vagas-bot é uma Session do requests com headers, paginação, timeout e tratamento de status. É o código Python mais "de mercado" dos projetos.',
    key: ['requests.get/post com params, headers, json e timeout.', 'raise_for_status() para 4xx/5xx.', 'Session reaproveita conexão.', 'Segredos em variáveis de ambiente.'],
    q: { q: 'Por que passar `timeout=` em todo pedido?', o: ['Deixa o pedido mais rápido', 'Sem ele, um servidor travado prende o programa para sempre', 'É obrigatório no requests', 'Para evitar 404'], a: 1, e: 'O requests não tem timeout padrão.' },
    links: [['Fase APIs: requests, timeout e retentativa', '#/trilha'], ['requests: guia rápido', 'https://requests.readthedocs.io/pt_BR/latest/user/quickstart.html']]
  },
  'py-automacao': {
    why: 'Organizar downloads, renomear arquivos em lote, montar a planilha do mês: a automação é o que transforma Python em horas economizadas, e é o que mais aparece em vagas de estágio.',
    key: ['pathlib.Path: caminhos, iterdir, glob, rename.', 'shutil copia e move.', 'Teste em cópia antes de rodar na pasta real.', 'Registre o que foi feito (log).'],
    q: { q: 'Antes de rodar um script que renomeia 500 arquivos, o mais seguro é…', o: ['Rodar direto', 'Testar numa cópia da pasta e imprimir o que faria (modo simulação)', 'Desligar o antivírus', 'Rodar duas vezes'], a: 1, e: 'Um "modo simulação" mostra o que mudaria sem mudar nada. Erros em lote são difíceis de desfazer.' }
  },
  'cs-async': {
    why: 'Uma janela WinForms/WPF que trava enquanto lê um sensor é o sintoma clássico de faltar async. Com await, a interface continua respondendo.',
    viz: { type: 'sequence', title: 'await não trava a janela', actors: ['Interface', 'Método async', 'Disco/Rede'], intro: 'Clique em Reproduzir.', steps: [
      { from: 0, to: 1, label: 'clique → LerAsync()', note: 'O botão chama o método assíncrono.' },
      { from: 1, to: 2, label: 'await ReadAsync', note: 'Pede os dados e devolve o controle.' },
      { from: 0, to: 0, label: 'continua respondendo', note: 'A janela redesenha e aceita cliques enquanto espera.' },
      { from: 2, to: 1, label: 'dados', kind: 'res', note: 'Os dados chegam.' },
      { from: 1, to: 0, label: 'atualiza a tela', kind: 'res', note: 'O método continua depois do await e mostra o resultado.' }
    ] },
    key: ['Task = promessa de resultado.', 'async Task / async Task<T>; nunca async void (exceto eventos).', 'await libera a thread enquanto espera.', 'Não use .Result: pode travar.'],
    q: { q: 'Por que evitar `.Result` numa Task na interface?', o: ['É mais lento', 'Bloqueia a thread e pode travar a janela (deadlock)', 'Não compila', 'Perde o resultado'], a: 1, e: '`.Result` espera de forma bloqueante. Use `await`.' }
  },
  'cs-ef': {
    why: 'Entity Framework é o jeito padrão de usar banco em C#: classes viram tabelas e LINQ vira SQL. Juntar a lição de SQL com a de LINQ fica concreto aqui.',
    viz: { type: 'layers', title: 'Do LINQ ao banco', intro: 'Clique em cada camada.', layers: [
      { name: 'Seu código', tag: 'LINQ', c: '#deaaf9', desc: '<code>db.Produtos.Where(p => p.Preco > 10).ToList()</code>' },
      { name: 'DbContext', tag: 'EF Core', c: '#a35ce0', desc: 'Traduz o LINQ em SQL e controla o que mudou nos objetos.' },
      { name: 'SQL gerado', tag: 'SELECT', c: '#ffc46b', desc: '<code>SELECT * FROM Produtos WHERE Preco > 10</code>' },
      { name: 'Banco', tag: 'SQL Server / Postgres / SQLite', c: '#6dffb0', desc: 'Executa e devolve as linhas, que viram objetos Produto.' }
    ] },
    key: ['ORM: classe ↔ tabela, propriedade ↔ coluna.', 'DbContext + DbSet<T>.', 'LINQ vira SQL; SaveChanges grava.', 'Migrations versionam o esquema.'],
    q: { q: 'O que `SaveChanges()` faz?', o: ['Fecha a conexão', 'Envia ao banco os INSERT/UPDATE/DELETE das mudanças feitas nos objetos', 'Cria o banco', 'Desfaz as mudanças'], a: 1, e: 'O EF acumula as mudanças e as grava de uma vez no SaveChanges.' },
    links: [['Fase SQL', '#/trilha'], ['EF Core: primeiros passos', 'https://learn.microsoft.com/pt-br/ef/core/get-started/overview/first-app']]
  },
  'cs-webapi': {
    why: 'É o outro lado das APIs que os robôs consomem: aqui você é quem responde. Uma Minimal API com 4 rotas é um ótimo projeto de portfólio em C#.',
    viz: { type: 'sequence', title: 'Um pedido chegando na sua API', actors: ['Cliente', 'ASP.NET Core', 'Seu código'], intro: 'Clique em Reproduzir.', steps: [
      { from: 0, to: 1, label: 'POST /tarefas + JSON', note: 'O cliente envia uma tarefa nova.' },
      { from: 1, to: 2, label: 'MapPost("/tarefas")', note: 'O ASP.NET acha a rota e converte o JSON em objeto.' },
      { from: 2, to: 2, label: 'valida e salva', note: 'Seu código aplica as regras.' },
      { from: 2, to: 1, label: 'Results.Created(...)', kind: 'res', note: 'Devolve o resultado.' },
      { from: 1, to: 0, label: '201 Created + JSON', kind: 'res', note: 'O ASP.NET converte de volta para JSON.' }
    ] },
    key: ['dotnet new webapi.', 'MapGet, MapPost, MapPut, MapDelete.', 'Results.Ok, Created, NotFound, BadRequest.', 'JSON entra e sai automaticamente.'],
    q: { q: 'Qual status uma API deve devolver ao criar um recurso com sucesso?', o: ['200', '201', '204', '404'], a: 1, e: '201 Created indica que algo novo foi criado.' },
    links: [['Fase APIs: métodos e status', '#/trilha'], ['Minimal APIs', 'https://learn.microsoft.com/pt-br/aspnet/core/fundamentals/minimal-apis/overview']]
  },
  'cs-di': {
    why: 'No ASP.NET Core tudo chega por injeção de dependência. E é o que permite testar uma classe trocando o Telegram de verdade por um notificador falso.',
    viz: { type: 'layers', title: 'Quem cria o quê', intro: 'Clique em cada camada.', layers: [
      { name: 'Contrato', tag: 'INotificador', c: '#deaaf9', desc: 'A interface diz o que existe: <code>Enviar(string msg)</code>.' },
      { name: 'Implementações', tag: 'Telegram · Email · Falso', c: '#a35ce0', desc: 'Várias classes cumprem o contrato.' },
      { name: 'Registro', tag: 'builder.Services', c: '#ffc46b', desc: '<code>AddScoped&lt;INotificador, NotificadorTelegram&gt;()</code>: escolhe qual usar.' },
      { name: 'Quem usa', tag: 'construtor', c: '#6dffb0', desc: '<code>public Alertas(INotificador n)</code>: recebe pronto, não usa <code>new</code>.' }
    ] },
    key: ['Recebe dependências pelo construtor.', 'Depende de interface, não de classe concreta.', 'O contêiner (builder.Services) cria e entrega.', 'Facilita testes com implementações falsas.'],
    q: { q: 'Qual o principal ganho da injeção de dependência?', o: ['Código menor', 'Trocar implementações (inclusive em testes) sem mudar a classe que usa', 'Mais velocidade', 'Menos memória'], a: 1, e: 'A classe não sabe qual implementação recebe; o registro decide.' }
  },
  'cs-solid': {
    why: 'SOLID aparece em entrevista de C# com frequência. Mais útil que decorar as letras é reconhecer o problema que cada uma evita.',
    key: ['S: uma razão para mudar.', 'O: estender sem editar o que funciona.', 'L: a filha substitui a mãe sem surpresa.', 'I: interfaces pequenas. D: dependa de abstrações.'],
    q: { q: 'Uma classe Relatorio busca dados, calcula e envia e-mail. Qual princípio ela quebra?', o: ['Liskov', 'Responsabilidade única (S)', 'Segregação de interfaces', 'Nenhum'], a: 1, e: 'Três motivos para mudar numa classe só. Separe em busca, cálculo e envio.' },
    links: [['SOLID com exemplos em C#', 'https://learn.microsoft.com/pt-br/dotnet/architecture/modern-web-apps-azure/architectural-principles']]
  }
};
