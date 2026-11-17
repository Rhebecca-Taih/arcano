export const LOGICA_INTERMEDIARIO = [
  {
    id: 'dicionarios',
    titulo: 'Dicionários',
    ideia: `<p>Um <strong>dicionário</strong> liga uma <strong>chave</strong> a um <strong>valor</strong>. Em vez de procurar pela posição (como na lista), você procura pelo nome.</p>
<ul><li>Criar ou trocar: <code>estoque["pera"] = 5</code>.</li><li>Ler: <code>estoque["pera"]</code>.</li><li>Conferir se a chave existe antes de ler.</li><li>Percorrer chave e valor juntos.</li></ul>
<p>A busca pela chave é quase instantânea, mesmo com milhões de itens: é o motivo de o dicionário aparecer em todo lugar (cadastros, contagens, configurações).</p>`,
    analogia: 'Um dicionário de verdade: você procura a palavra (chave) e encontra o significado (valor). Ninguém lê o livro da primeira página até achar a palavra.',
    py: `estoque = {"maçã": 3, "uva": 0}
estoque["pera"] = 5
if "uva" in estoque:
    print(estoque["uva"])
for fruta, qtd in estoque.items():
    print(fruta, qtd)`,
    cs: `var estoque = new Dictionary<string, int>
{
    ["maçã"] = 3,
    ["uva"] = 0,
};
estoque["pera"] = 5;
if (estoque.ContainsKey("uva"))
{
    Console.WriteLine(estoque["uva"]);
}
foreach (var (fruta, qtd) in estoque)
{
    Console.WriteLine($"{fruta} {qtd}");
}`,
    diferencas: [
      ['Python', '<code>{chave: valor}</code>; <code>in</code> confere a chave; <code>.get(chave, padrão)</code> lê sem dar erro.'],
      ['C#', '<code>Dictionary&lt;TChave, TValor&gt;</code> com os tipos declarados; <code>ContainsKey</code> confere; <code>TryGetValue(chave, out var valor)</code> lê sem dar erro.'],
    ],
    erros: [
      ['?', 'ler uma chave que não existe: <code>KeyError</code> no Python, <code>KeyNotFoundException</code> no C#.'],
      ['Add', 'em C#, <code>Add</code> com chave repetida dá erro; <code>d[chave] = valor</code> cria ou troca.'],
      ['Aa', '"Ana" e "ana" são chaves diferentes.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'notas = {"Ana": 8}\nnotas["Ana"] = 9\nprint(len(notas))', opcoes: ['1', '2', '9', 'dá erro'], certa: 0, porque: 'A chave "Ana" já existia: o valor foi trocado, e o dicionário continua com 1 item.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var d = new Dictionary<string, int>();\nd["a"] = 1;\nd["a"] = 2;\nConsole.WriteLine(d["a"] + d.Count);', opcoes: ['3', '2', '4', 'dá erro'], certa: 0, porque: 'O valor de "a" foi trocado para 2, e existe só 1 chave: 2 + 1 = 3.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Confira se a chave existe antes de ler.', linguagem: 'csharp', codigo: 'var idades = new Dictionary<string, int> { ["Ana"] = 20 };\nif (idades.[[1]]("Ana"))\n{\n    Console.WriteLine(idades["Ana"]);\n}', respostas: [['ContainsKey']], porque: '<code>ContainsKey</code> devolve true quando a chave existe.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'precos = {"pão": 2}', alvo: 'csharp', opcoes: ['var precos = new Dictionary<string, int> { ["pão"] = 2 };', 'var precos = {"pão": 2};', 'Dictionary precos = new Dictionary { "pão", 2 };', 'var precos = new List<string> { "pão", "2" };'], certa: 0, porque: 'Em C# o dicionário declara o tipo da chave e do valor: <code>Dictionary&lt;string, int&gt;</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'cores = {"azul": 1}\ncores["Azul"] += 1\nprint(cores)', certa: 1, porque: '"Azul" com A maiúsculo não é chave. Python mostraria <code>KeyError: \'Azul\'</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Por que buscar num dicionário costuma ser mais rápido que procurar numa lista?', linguagem: 'python', opcoes: ['ele vai direto à chave, sem olhar item por item', 'ele guarda menos dados', 'ele fica sempre em ordem alfabética', 'não é mais rápido'], certa: 0, porque: 'O dicionário calcula onde a chave está guardada (por um "hash") e vai direto lá. Na lista, é preciso olhar um por um.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>agrupar_por_inicial(nomes)</code>: devolve um dicionário com a inicial como chave e a lista de nomes como valor.', inicial: 'def agrupar_por_inicial(nomes):\n    \n\nprint(agrupar_por_inicial(["Ana", "Bia", "Alice"]))', testes: [['agrupar_por_inicial(["Ana", "Bia", "Alice"])', "{'A': ['Ana', 'Alice'], 'B': ['Bia']}"], ['agrupar_por_inicial([])', '{}']], dicas: ['Comece com <code>grupos = {}</code>; a inicial é <code>nome[0]</code>.', 'Se a inicial ainda não é chave, crie a lista vazia; depois <code>grupos[inicial].append(nome)</code>.'], solucao: 'def agrupar_por_inicial(nomes):\n    grupos = {}\n    for nome in nomes:\n        inicial = nome[0]\n        if inicial not in grupos:\n            grupos[inicial] = []\n        grupos[inicial].append(nome)\n    return grupos\n\nprint(agrupar_por_inicial(["Ana", "Bia", "Alice"]))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Conte quantas vezes cada palavra aparece e mostre a contagem de "sol".', inicial: 'string texto = "sol mar sol lua sol";\nvar contagem = new Dictionary<string, int>();\n', saida: '3', dicas: ['Percorra <code>texto.Split(\' \')</code> com <code>foreach</code>.', 'Dentro: <code>contagem[p] = contagem.GetValueOrDefault(p) + 1;</code>. No fim, <code>Console.WriteLine(contagem["sol"]);</code>'], solucao: 'string texto = "sol mar sol lua sol";\nvar contagem = new Dictionary<string, int>();\nforeach (var p in texto.Split(\' \'))\n{\n    contagem[p] = contagem.GetValueOrDefault(p) + 1;\n}\nConsole.WriteLine(contagem["sol"]);' },
    ],
  },
  {
    id: 'escopo',
    titulo: 'Escopo de variáveis',
    ideia: `<p><strong>Escopo</strong> é o pedaço do código onde uma variável existe.</p>
<ul><li>Variável criada dentro de uma função é <strong>local</strong>: some quando a função termina.</li><li>Os parâmetros também são locais.</li><li>Para levar um valor para fora, a função usa <code>return</code>.</li></ul>
<p>As duas linguagens diferem num ponto: no Python, o escopo é a <strong>função</strong> (o que nasce dentro de um <code>if</code> ou <code>for</code> continua existindo depois); no C#, o escopo é o <strong>bloco</strong> <code>{ }</code> (some ao fechar a chave).</p>`,
    analogia: 'Cada função é um quarto com a porta fechada: o que você cria lá dentro fica lá. Para entregar algo para quem está fora, só pela janela do return.',
    py: `total = 0

def somar(a, b):
    resultado = a + b
    return resultado

total = somar(2, 3)
print(total)
for i in range(3):
    dentro = i
print(dentro)`,
    cs: `int total = Somar(2, 3);
Console.WriteLine(total);
for (int i = 0; i < 3; i++)
{
    int dentro = i;
}
Console.WriteLine("dentro só existe no bloco do for");

static int Somar(int a, int b)
{
    int resultado = a + b;
    return resultado;
}`,
    diferencas: [
      ['Python', 'escopo por função: <code>dentro</code> e <code>i</code> continuam existindo depois do <code>for</code>.'],
      ['C#', 'escopo por bloco: o que é declarado dentro de <code>{ }</code> não existe fora delas.'],
    ],
    erros: [
      ['↩', 'usar fora da função uma variável que só existe dentro dela, em vez de devolver com <code>return</code>.'],
      ['=', 'no Python, atribuir dentro da função a uma variável de fora cria uma nova variável local.'],
      ['{ }', 'no C#, declarar dentro do <code>if</code> e tentar usar depois dele.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'x = 10\n\ndef mudar():\n    x = 99\n\nmudar()\nprint(x)', opcoes: ['10', '99', 'dá erro', 'None'], certa: 0, porque: 'O <code>x = 99</code> dentro da função cria um <code>x</code> local, que some no fim dela. O <code>x</code> de fora continua 10.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'for i in range(3):\n    pass\nprint(i)', opcoes: ['2', '3', '0', 'dá erro'], certa: 0, porque: 'No Python, a variável do <code>for</code> continua existindo depois do laço, com o último valor: 2.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'int nota = 8;\nif (nota > 5)\n{\n    string situacao = "ok";\n}\nConsole.WriteLine(situacao);', certa: 5, porque: '<code>situacao</code> nasceu dentro das chaves do if e não existe fora delas. O C# mostraria <code>error CS0103: The name \'situacao\' does not exist in the current context</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'contador = 0\n\ndef somar():\n    contador = contador + 1\n\nsomar()', certa: 3, porque: 'Dentro da função, <code>contador = ...</code> torna <code>contador</code> local, e ele é lido antes de existir. Python mostraria <code>UnboundLocalError: cannot access local variable \'contador\'</code>. O melhor caminho é receber e devolver o valor.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Em C#, uma variável declarada dentro das chaves de um if existe depois que o if termina?', linguagem: 'csharp', opcoes: ['não: ela só existe dentro daquelas chaves', 'sim, até o fim do método', 'sim, no programa inteiro', 'só se for int'], certa: 0, porque: 'No C#, o escopo é o bloco. Para usar depois, declare antes do if.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Devolva o resultado para ele poder ser usado fora da função.', linguagem: 'python', codigo: 'def dobro(n):\n    resultado = n * 2\n    [[1]] resultado\n\nprint(dobro(4))', respostas: [['return']], porque: '<code>return</code> entrega o valor para quem chamou a função; sem ele, a função devolve <code>None</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Complete o método <code>Maior(int a, int b)</code>, que devolve o maior dos dois.', inicial: 'Console.WriteLine(Maior(3, 8));\n\nstatic int Maior(int a, int b)\n{\n    \n}', saida: '8', dicas: ['O método precisa de um <code>return</code> com um <code>int</code>.', 'Com o ternário: <code>return a > b ? a : b;</code>'], solucao: 'Console.WriteLine(Maior(3, 8));\n\nstatic int Maior(int a, int b)\n{\n    return a > b ? a : b;\n}' },
    ],
  },
  {
    id: 'recursao',
    titulo: 'Recursão',
    ideia: `<p><strong>Recursão</strong> é uma função que chama a si mesma para resolver uma versão menor do mesmo problema.</p>
<p>Toda função recursiva tem duas partes:</p>
<ul><li><strong>Caso base:</strong> a situação simples, que responde direto e para a recursão.</li><li><strong>Passo recursivo:</strong> chama a própria função com um problema menor.</li></ul>
<p>Sem caso base, a função se chama para sempre, até a memória das chamadas acabar (<code>RecursionError</code> no Python, <code>StackOverflowException</code> no C#).</p>`,
    analogia: 'Bonecas russas: para chegar à menor, você abre uma e encontra outra igual, só que menor. A boneca que não abre é o caso base.',
    py: `def fatorial(n):
    if n <= 1:
        return 1
    return n * fatorial(n - 1)

def contagem(n):
    if n == 0:
        print("Fim!")
        return
    print(n)
    contagem(n - 1)

print(fatorial(5))
contagem(3)`,
    cs: `Console.WriteLine(Fatorial(5));
Contagem(3);

static int Fatorial(int n)
{
    if (n <= 1) return 1;
    return n * Fatorial(n - 1);
}

static void Contagem(int n)
{
    if (n == 0)
    {
        Console.WriteLine("Fim!");
        return;
    }
    Console.WriteLine(n);
    Contagem(n - 1);
}`,
    diferencas: [
      ['Python', 'limita a profundidade (cerca de 1.000 chamadas) e avisa com <code>RecursionError</code>.'],
      ['C#', 'vai até a pilha estourar (<code>StackOverflowException</code>), que derruba o programa inteiro.'],
    ],
    erros: [
      ['∞', 'esquecer o caso base.'],
      ['n', 'chamar com o mesmo valor (<code>f(n)</code> em vez de <code>f(n - 1)</code>): o problema nunca diminui.'],
      ['↩', 'esquecer o <code>return</code> na chamada recursiva e perder o resultado.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(4))', opcoes: ['10', '4', '24', '0'], certa: 0, porque: 'f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + 1 + 0 = 10.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'Console.WriteLine(Potencia(2, 3));\n\nstatic int Potencia(int b, int e)\n{\n    if (e == 0) return 1;\n    return b * Potencia(b, e - 1);\n}', opcoes: ['6', '8', '9', '5'], certa: 1, porque: '2 × 2 × 2 × 1 = 8: cada chamada multiplica por 2 e diminui o expoente, até chegar a 0.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que falta nesta função?', linguagem: 'python', codigo: 'def contar(n):\n    print(n)\n    contar(n - 1)', opcoes: ['um caso base que pare a recursão', 'um return no fim', 'um for', 'nada: ela funciona'], certa: 0, porque: 'Sem um <code>if</code> que pare (por exemplo, <code>if n == 0: return</code>), ela se chama para sempre e termina em <code>RecursionError</code>.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o fatorial recursivo e mostre fatorial(4).', linguagem: 'python', linhas: ['def fatorial(n):', '    if n <= 1:', '        return 1', '    return n * fatorial(n - 1)', 'print(fatorial(4))'], porque: 'O caso base vem primeiro dentro da função; o passo recursivo depois. A chamada fica fora, sem recuo.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete a chamada recursiva.', linguagem: 'csharp', codigo: 'Console.WriteLine(Soma(3));\n\nstatic int Soma(int n)\n{\n    if (n == 0) return 0;\n    return n + [[1]](n - 1);\n}', respostas: [['Soma']], porque: 'A função chama a si mesma com um número menor: <code>Soma(n - 1)</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma função em C#?', linguagem: 'python', codigo: 'def fat(n):\n    return 1 if n <= 1 else n * fat(n - 1)', alvo: 'csharp', opcoes: ['static int Fat(int n) => n <= 1 ? 1 : n * Fat(n - 1);', 'static int Fat(int n) => n <= 1 ? 1 : n * fat(n - 1);', 'int Fat(n) = 1 if n <= 1 else n * Fat(n - 1);', 'static int Fat(int n) { return n * Fat(n - 1); }'], certa: 0, porque: 'O <code>x if c else y</code> do Python vira o ternário <code>c ? x : y</code>. A opção 2 chama <code>fat</code> com minúscula, que não existe; a 4 compila, mas não tem caso base.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>soma_digitos(n)</code> de forma recursiva: <code>soma_digitos(123)</code> dá 6.', inicial: 'def soma_digitos(n):\n    \n\nprint(soma_digitos(123))', testes: [['soma_digitos(123)', '6'], ['soma_digitos(7)', '7'], ['soma_digitos(0)', '0']], dicas: ['Caso base: número com um dígito só (<code>n &lt; 10</code>) devolve ele mesmo. <code>n % 10</code> é o último dígito e <code>n // 10</code> tira o último dígito.', 'Passo: <code>return n % 10 + soma_digitos(n // 10)</code>.'], solucao: 'def soma_digitos(n):\n    if n < 10:\n        return n\n    return n % 10 + soma_digitos(n // 10)\n\nprint(soma_digitos(123))' },
    ],
  },
  {
    id: 'busca-ordenacao',
    titulo: 'Busca e ordenação',
    ideia: `<p><strong>Busca linear:</strong> olha item por item até encontrar. Funciona em qualquer lista, mas numa lista de 1 milhão pode olhar 1 milhão de itens.</p>
<p><strong>Busca binária:</strong> só funciona em lista <strong>ordenada</strong>. Olha o meio: se o alvo é maior, descarta a metade da esquerda; se é menor, a da direita. A cada passo, metade do problema some.</p>
<p><strong>Ordenar</strong> na mão (como o bubble sort, que troca vizinhos fora de ordem) é ótimo para entender, mas no dia a dia usa-se o que a linguagem já traz: <code>sorted()</code> e <code>.sort()</code> no Python, <code>Array.Sort</code> e <code>List.Sort</code> no C#.</p>`,
    analogia: 'Procurar um nome na lista de chamada fora de ordem é ler nome por nome. Num dicionário de papel, você abre no meio e já sabe se a palavra está antes ou depois: isso é busca binária.',
    py: `def busca_binaria(lista, alvo):
    inicio, fim = 0, len(lista) - 1
    while inicio <= fim:
        meio = (inicio + fim) // 2
        if lista[meio] == alvo:
            return meio
        if lista[meio] < alvo:
            inicio = meio + 1
        else:
            fim = meio - 1
    return -1

numeros = [8, 3, 5, 1]
ordenados = sorted(numeros)
print(ordenados)
print(busca_binaria(ordenados, 5))
print(sorted(["bia", "Ana", "caio"], key=str.lower))`,
    cs: `int[] numeros = { 8, 3, 5, 1 };
Array.Sort(numeros);
Console.WriteLine(string.Join(", ", numeros));
Console.WriteLine(Array.BinarySearch(numeros, 5));
var nomes = new List<string> { "bia", "Ana", "caio" };
nomes.Sort(StringComparer.OrdinalIgnoreCase);
Console.WriteLine(string.Join(", ", nomes));
Console.WriteLine(BuscaLinear(numeros, 8));

static int BuscaLinear(int[] v, int alvo)
{
    for (int i = 0; i < v.Length; i++)
    {
        if (v[i] == alvo) return i;
    }
    return -1;
}`,
    diferencas: [
      ['Python', '<code>sorted(lista)</code> devolve uma lista nova; <code>lista.sort()</code> ordena a própria lista e devolve <code>None</code>. <code>key=</code> escolhe o critério.'],
      ['C#', '<code>Array.Sort</code> e <code>lista.Sort()</code> ordenam a própria coleção; <code>Array.BinarySearch</code> faz a busca binária pronta.'],
    ],
    erros: [
      ['⇅', 'fazer busca binária em lista fora de ordem: o resultado sai errado, sem erro nenhum.'],
      ['None', 'no Python, <code>nova = lista.sort()</code> guarda <code>None</code>.'],
      ['Aa', 'ordenar textos sem ignorar maiúsculas: "Bia" vem antes de "ana".'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'A busca binária só funciona se a lista estiver...', linguagem: 'python', opcoes: ['ordenada', 'sem repetidos', 'só com números pares', 'com menos de 100 itens'], certa: 0, porque: 'Ela decide qual metade descartar comparando com o meio. Isso só faz sentido se a lista estiver em ordem.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print(sorted([3, 1, 2], reverse=True))', opcoes: ['[1, 2, 3]', '[3, 2, 1]', '[2, 1, 3]', 'None'], certa: 1, porque: '<code>reverse=True</code> ordena do maior para o menor.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'v = [3, 1, 2]\nprint(v.sort())', opcoes: ['[1, 2, 3]', 'None', '[3, 1, 2]', 'dá erro'], certa: 1, porque: '<code>.sort()</code> ordena a própria lista e devolve <code>None</code>. Depois dele, <code>print(v)</code> mostraria <code>[1, 2, 3]</code>.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'int[] v = { 5, 2, 9 };\nArray.Sort(v);\nConsole.WriteLine(v[0]);', opcoes: ['5', '2', '9', '0'], certa: 1, porque: 'Depois do <code>Array.Sort</code>, o array fica { 2, 5, 9 }, e a posição 0 tem o 2.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Numa lista ordenada de 1.000 itens, quantas comparações a busca binária faz, no máximo?', linguagem: 'python', opcoes: ['cerca de 10', 'cerca de 500', '1.000', '1'], certa: 0, porque: 'Cada passo corta pela metade: 1000 → 500 → 250 → ... → 1 leva uns 10 passos. A busca linear poderia precisar de 1.000.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Ordene os nomes pelo tamanho.', linguagem: 'python', codigo: 'nomes = ["Bia", "Ana Clara", "Jo"]\nprint(sorted(nomes, [[1]]=len))', respostas: [['key']], porque: '<code>key=len</code> manda ordenar pelo resultado de <code>len</code> de cada nome.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>busca_linear(lista, alvo)</code>: devolve a posição do alvo, ou -1 se ele não estiver na lista.', inicial: 'def busca_linear(lista, alvo):\n    \n\nprint(busca_linear([4, 7, 9], 7))', testes: [['busca_linear([4, 7, 9], 7)', '1'], ['busca_linear([4, 7, 9], 5)', '-1'], ['busca_linear([], 1)', '-1']], dicas: ['Percorra com <code>for i in range(len(lista)):</code> e compare <code>lista[i]</code> com o alvo.', 'Achou: <code>return i</code>. Depois do for (sem recuo extra): <code>return -1</code>.'], solucao: 'def busca_linear(lista, alvo):\n    for i in range(len(lista)):\n        if lista[i] == alvo:\n            return i\n    return -1\n\nprint(busca_linear([4, 7, 9], 7))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Ordene o array do maior para o menor e mostre os números separados por vírgula, sem espaço.', inicial: 'int[] v = { 4, 9, 1, 7 };\n', saida: '9,7,4,1', dicas: ['<code>Array.Sort(v)</code> ordena do menor para o maior; <code>Array.Reverse(v)</code> inverte.', 'Para mostrar: <code>Console.WriteLine(string.Join(",", v));</code>'], solucao: 'int[] v = { 4, 9, 1, 7 };\nArray.Sort(v);\nArray.Reverse(v);\nConsole.WriteLine(string.Join(",", v));' },
    ],
  },
  {
    id: 'orientacao-objetos',
    titulo: 'Orientação a objetos',
    ideia: `<p>Uma <strong>classe</strong> é um molde; um <strong>objeto</strong> é algo criado a partir dele. A classe <code>Conta</code> descreve o que toda conta tem; cada conta de verdade é um objeto.</p>
<ul><li><strong>Atributos:</strong> os dados do objeto (titular, saldo).</li><li><strong>Métodos:</strong> o que o objeto sabe fazer (depositar).</li><li><strong>Construtor:</strong> o método que prepara o objeto na criação (<code>__init__</code> no Python; método com o nome da classe no C#).</li><li><strong>Encapsulamento:</strong> proteger os dados, para que só os métodos da classe mudem o saldo.</li></ul>
<p>Dentro da classe, o próprio objeto é <code>self</code> no Python e <code>this</code> no C#.</p>`,
    analogia: 'A classe é a planta de uma casa; os objetos são as casas construídas com ela. Todas têm porta e janelas, mas cada uma tem sua cor e seus moradores.',
    py: `class Conta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def depositar(self, valor):
        self.saldo += valor

conta = Conta("Ana")
conta.depositar(50)
print(conta.titular, conta.saldo)`,
    cs: `var conta = new Conta("Ana");
conta.Depositar(50);
Console.WriteLine($"{conta.Titular} {conta.Saldo}");

class Conta
{
    public string Titular { get; }
    public decimal Saldo { get; private set; }

    public Conta(string titular)
    {
        Titular = titular;
    }

    public void Depositar(decimal valor)
    {
        Saldo += valor;
    }
}`,
    diferencas: [
      ['Python', '<code>self</code> é o primeiro parâmetro de todo método; os atributos nascem no <code>__init__</code>; tudo é público (um <code>_</code> no nome só sinaliza "uso interno").'],
      ['C#', '<code>new</code> cria o objeto; propriedades com <code>{ get; private set; }</code> deixam ler de fora, mas só mudar por dentro.'],
    ],
    erros: [
      ['self', 'no Python, esquecer o <code>self</code> no método ou no atributo (<code>saldo = 0</code> em vez de <code>self.saldo = 0</code>).'],
      ['new', 'no C#, esquecer o <code>new</code> ao criar o objeto.'],
      ['=', 'achar que <code>b = a</code> copia o objeto: as duas variáveis passam a apontar para o mesmo.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'class Gato:\n    def __init__(self, nome):\n        self.nome = nome\n\na = Gato("Mia")\nb = Gato("Tom")\nprint(a.nome)', opcoes: ['Mia', 'Tom', 'nome', 'dá erro'], certa: 0, porque: 'Cada objeto guarda o próprio <code>nome</code>. Criar o <code>b</code> não muda o <code>a</code>.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var a = new Ponto { X = 1 };\nvar b = a;\nb.X = 5;\nConsole.WriteLine(a.X);\n\nclass Ponto\n{\n    public int X { get; set; }\n}', opcoes: ['1', '5', '0', 'dá erro'], certa: 1, porque: '<code>b = a</code> não copia o objeto: as duas variáveis apontam para o mesmo ponto. Mudar por <code>b</code> muda o que <code>a</code> vê. No Python acontece o mesmo.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'var c = new Conta();\nc.saldo = 100;\n\nclass Conta\n{\n    decimal saldo;\n}', certa: 1, porque: 'Sem modificador, o campo é <code>private</code>: só a própria classe mexe nele. O C# mostraria <code>error CS0122: \'Conta.saldo\' is inaccessible due to its protection level</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete o construtor.', linguagem: 'python', codigo: 'class Livro:\n    def [[1]](self, titulo):\n        self.titulo = titulo\n\nprint(Livro("Duna").titulo)', respostas: [['__init__']], porque: 'O construtor do Python é o <code>__init__</code>, com dois sublinhados de cada lado.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'p = Pessoa("Ana")', alvo: 'csharp', opcoes: ['var p = new Pessoa("Ana");', 'var p = Pessoa("Ana");', 'Pessoa p = Pessoa.new("Ana");', 'new p = Pessoa("Ana");'], certa: 0, compila: 'var p = new Pessoa("Ana");\n\nclass Pessoa\n{\n    public Pessoa(string nome) { }\n}', porque: 'Em C#, criar objeto pede <code>new</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a diferença entre classe e objeto?', linguagem: 'python', opcoes: ['a classe é o molde; o objeto é algo criado a partir dele', 'são a mesma coisa', 'o objeto é o molde; a classe é a cópia', 'classe é do Python e objeto é do C#'], certa: 0, porque: 'De uma classe <code>Conta</code> saem quantos objetos forem precisos, cada um com seus próprios dados.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Complete a classe <code>Retangulo</code>: guarde <code>largura</code> e <code>altura</code> e faça <code>area()</code> devolver a área.', inicial: 'class Retangulo:\n    def __init__(self, largura, altura):\n        pass\n\n    def area(self):\n        pass\n\nprint(Retangulo(3, 4).area())', testes: [['Retangulo(3, 4).area()', '12'], ['Retangulo(2, 2.5).area()', '5.0']], dicas: ['No <code>__init__</code>: <code>self.largura = largura</code> e o mesmo para a altura.', 'Em <code>area</code>: <code>return self.largura * self.altura</code>.'], solucao: 'class Retangulo:\n    def __init__(self, largura, altura):\n        self.largura = largura\n        self.altura = altura\n\n    def area(self):\n        return self.largura * self.altura\n\nprint(Retangulo(3, 4).area())' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Complete o método <code>Sacar</code>: ele só tira o valor se houver saldo suficiente.', inicial: 'var conta = new Conta();\nconta.Depositar(100);\nconta.Sacar(30);\nconta.Sacar(500);\nConsole.WriteLine(conta.Saldo);\n\nclass Conta\n{\n    public decimal Saldo { get; private set; }\n\n    public void Depositar(decimal valor)\n    {\n        Saldo += valor;\n    }\n\n    public void Sacar(decimal valor)\n    {\n        \n    }\n}', saida: '70', dicas: ['Confira antes: <code>if (valor &lt;= Saldo)</code>.', 'Dentro do if: <code>Saldo -= valor;</code>. O saque de 500 não passa no if e não muda nada.'], solucao: 'var conta = new Conta();\nconta.Depositar(100);\nconta.Sacar(30);\nconta.Sacar(500);\nConsole.WriteLine(conta.Saldo);\n\nclass Conta\n{\n    public decimal Saldo { get; private set; }\n\n    public void Depositar(decimal valor)\n    {\n        Saldo += valor;\n    }\n\n    public void Sacar(decimal valor)\n    {\n        if (valor <= Saldo)\n        {\n            Saldo -= valor;\n        }\n    }\n}' },
    ],
  },
  {
    id: 'excecoes',
    titulo: 'Exceções',
    ideia: `<p>Uma <strong>exceção</strong> é um erro que acontece com o programa rodando: dividir por zero, converter "abc" em número, abrir um arquivo que não existe.</p>
<ul><li><code>try</code>: o trecho que pode dar errado.</li><li><code>except</code> (Python) / <code>catch</code> (C#): o que fazer se der aquele erro.</li><li><code>finally</code>: roda sempre, com erro ou sem.</li><li><code>raise</code> (Python) / <code>throw</code> (C#): lança um erro de propósito, quando um valor é inválido.</li></ul>
<p>Capture o tipo específico de erro que você sabe tratar. Capturar tudo e não fazer nada esconde problemas.</p>`,
    analogia: 'É a rede de segurança do trapezista: o número (try) acontece normalmente; se ele cair, a rede (catch) segura; e no fim o palco é arrumado de qualquer jeito (finally).',
    py: `def dividir(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("Não dá para dividir por zero")
        return None
    finally:
        print("conta encerrada")

print(dividir(10, 2))
print(dividir(1, 0))
try:
    int("abc")
except ValueError as erro:
    print("Erro:", erro)`,
    cs: `Console.WriteLine(Dividir(10, 2));
Console.WriteLine(Dividir(1, 0));
try
{
    int.Parse("abc");
}
catch (FormatException erro)
{
    Console.WriteLine($"Erro: {erro.Message}");
}

static int? Dividir(int a, int b)
{
    try
    {
        return a / b;
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("Não dá para dividir por zero");
        return null;
    }
    finally
    {
        Console.WriteLine("conta encerrada");
    }
}`,
    diferencas: [
      ['Python', '<code>try / except Tipo as erro / finally</code>; lançar com <code>raise ValueError("...")</code>.'],
      ['C#', '<code>try / catch (Tipo erro) / finally</code>, com chaves; lançar com <code>throw new ArgumentException("...")</code>; a mensagem fica em <code>erro.Message</code>.'],
    ],
    erros: [
      ['∅', '<code>except:</code> ou <code>catch { }</code> vazio: o erro some e ninguém fica sabendo.'],
      ['↕', 'pôr no <code>try</code> o programa inteiro, em vez de só a linha que pode falhar.'],
      ['Tipo', 'capturar o tipo errado: <code>ValueError</code> não pega <code>ZeroDivisionError</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'python', codigo: 'try:\n    print("a")\n    x = 1 / 0\n    print("b")\nexcept ZeroDivisionError:\n    print("c")', opcoes: ['a, c', 'a, b, c', 'c', 'a, b'], certa: 0, porque: 'Mostra "a"; a divisão dá erro e o resto do <code>try</code> é pulado (o "b" não aparece); o <code>except</code> mostra "c".' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'csharp', codigo: 'try\n{\n    Console.WriteLine("1");\n    throw new Exception("x");\n}\ncatch (Exception)\n{\n    Console.WriteLine("2");\n}\nfinally\n{\n    Console.WriteLine("3");\n}', opcoes: ['1, 2, 3', '1, 3', '1, 2', '2, 3'], certa: 0, porque: 'Mostra 1, o <code>throw</code> desvia para o <code>catch</code> (2), e o <code>finally</code> roda sempre (3).' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Capture o erro de conversão.', linguagem: 'python', codigo: 'try:\n    n = int("dez")\n[[1]] ValueError:\n    n = 0\nprint(n)', respostas: [['except']], porque: 'No Python, o bloco que trata o erro é o <code>except</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'raise ValueError("idade inválida")', alvo: 'csharp', opcoes: ['throw new ArgumentException("idade inválida");', 'raise new Exception("idade inválida");', 'throw ArgumentException("idade inválida")', 'catch new Exception("idade inválida");'], certa: 0, porque: 'Em C#, lança-se com <code>throw new</code>. Para valor inválido recebido, o tipo comum é <code>ArgumentException</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para que serve o <code>finally</code>?', linguagem: 'python', opcoes: ['roda sempre, com erro ou sem: bom para fechar arquivos e conexões', 'roda só quando dá erro', 'roda só quando não dá erro', 'esconde o erro'], certa: 0, porque: 'O <code>finally</code> garante a limpeza, aconteça o que acontecer no <code>try</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não roda. Toque na linha com o erro.', linguagem: 'python', codigo: 'try:\n    x = 1\nexcept ZeroDivisionError\n    print("zero")', certa: 2, porque: 'Falta o <code>:</code> no fim do <code>except</code>. Python mostraria <code>SyntaxError: expected \':\'</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>converter(texto)</code>: devolve o número inteiro do texto, ou 0 se não for número.', inicial: 'def converter(texto):\n    \n\nprint(converter("42"))', testes: [['converter("42")', '42'], ['converter("abc")', '0'], ['converter("7")', '7']], dicas: ['Tente <code>return int(texto)</code> dentro de um <code>try</code>.', 'No <code>except ValueError:</code>, <code>return 0</code>.'], solucao: 'def converter(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return 0\n\nprint(converter("42"))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Converta <code>texto</code> com <code>int.Parse</code> dentro de um try/catch: se der certo, mostre o número; se der <code>FormatException</code>, mostre <code>inválido</code>.', inicial: 'string texto = "12a";\n', saida: 'inválido', dicas: ['<code>try { Console.WriteLine(int.Parse(texto)); }</code>', '<code>catch (FormatException) { Console.WriteLine("inválido"); }</code>'], solucao: 'string texto = "12a";\ntry\n{\n    Console.WriteLine(int.Parse(texto));\n}\ncatch (FormatException)\n{\n    Console.WriteLine("inválido");\n}' },
    ],
  },
  {
    id: 'arquivos',
    titulo: 'Arquivos',
    ideia: `<p>Ler e gravar arquivos de texto segue sempre a mesma ideia: <strong>abrir</strong>, <strong>ler ou escrever</strong>, <strong>fechar</strong>.</p>
<ul><li>Modos de abertura no Python: <code>"r"</code> lê (o padrão), <code>"w"</code> escreve do zero (apaga o que havia), <code>"a"</code> acrescenta no fim.</li><li><code>with</code> (Python) e <code>using</code> (C#) fecham o arquivo sozinhos, mesmo se der erro.</li><li>No C#, os atalhos de <code>File</code> abrem e fecham numa linha só: <code>File.ReadAllText</code>, <code>File.ReadAllLines</code>, <code>File.WriteAllText</code>, <code>File.AppendAllText</code>.</li></ul>
<p>Sempre que o texto tiver acento, diga a codificação: <code>encoding="utf-8"</code>.</p>`,
    analogia: 'Um arquivo é um caderno na gaveta: você abre, lê ou escreve e guarda de volta. O with é a mola que fecha a gaveta sozinha quando você termina.',
    py: `with open("notas.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("Ana;8\\n")
    arquivo.write("Bia;9\\n")

with open("notas.txt", encoding="utf-8") as arquivo:
    for linha in arquivo:
        nome, nota = linha.strip().split(";")
        print(nome, nota)`,
    cs: `File.WriteAllText("notas.txt", "Ana;8\\nBia;9\\n");
File.AppendAllText("notas.txt", "Caio;7\\n");
foreach (var linha in File.ReadAllLines("notas.txt"))
{
    var partes = linha.Split(';');
    Console.WriteLine($"{partes[0]} {partes[1]}");
}
Console.WriteLine(File.Exists("notas.txt"));`,
    diferencas: [
      ['Python', '<code>open(caminho, modo)</code> dentro de <code>with</code>; percorrer o arquivo entrega uma linha por vez, com o <code>\\n</code> no fim (<code>strip()</code> tira).'],
      ['C#', 'a classe <code>File</code> resolve os casos simples numa linha; <code>ReadAllLines</code> já devolve as linhas sem o <code>\\n</code>.'],
    ],
    erros: [
      ['w', 'abrir com <code>"w"</code> quando queria acrescentar: o conteúdo antigo é apagado.'],
      ['?', 'caminho errado ou pasta errada: <code>FileNotFoundError</code> no Python, <code>FileNotFoundException</code> no C#.'],
      ['é', 'esquecer o <code>encoding="utf-8"</code> e ver os acentos virarem símbolos estranhos.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual modo do <code>open</code> acrescenta no fim sem apagar o que já existe?', linguagem: 'python', opcoes: ['"a"', '"w"', '"r"', '"x"'], certa: 0, porque: '<code>"a"</code> vem de append (acrescentar). O <code>"w"</code> começa o arquivo do zero.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'with open("t.txt", "w") as f:\n    f.write("oi")\nwith open("t.txt", "w") as f:\n    f.write("tchau")\nprint(open("t.txt").read())', opcoes: ['oi', 'tchau', 'oitchau', 'dá erro'], certa: 1, porque: 'O segundo <code>open</code> com <code>"w"</code> apaga o "oi" e escreve "tchau" do zero.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'with open("nao_existe.txt") as f:\n    print(f.read())', certa: 0, porque: 'Abrir para leitura um arquivo que não existe dá <code>FileNotFoundError: [Errno 2] No such file or directory: \'nao_existe.txt\'</code>, já na linha do <code>open</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Abra o arquivo de um jeito que ele feche sozinho.', linguagem: 'python', codigo: '[[1]] open("dados.txt", "w") as f:\n    f.write("ok")', respostas: [['with']], porque: 'O bloco <code>with</code> fecha o arquivo ao terminar, mesmo se acontecer um erro no meio.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'texto = open("a.txt").read()', alvo: 'csharp', opcoes: ['string texto = File.ReadAllText("a.txt");', 'string texto = open("a.txt").Read();', 'string texto = File.Open("a.txt").read();', 'var texto = ReadAllText("a.txt");'], certa: 0, porque: '<code>File.ReadAllText</code> abre, lê tudo e fecha numa chamada só.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'File.WriteAllText("x.txt", "a\\nb\\nc");\nConsole.WriteLine(File.ReadAllLines("x.txt").Length);', opcoes: ['3', '1', '5', 'dá erro'], certa: 0, porque: 'O texto tem duas quebras de linha, então são 3 linhas: a, b e c.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>contar_linhas(caminho)</code>, que devolve quantas linhas o arquivo tem. O começo do código já cria dois arquivos de teste.', inicial: 'with open("lista.txt", "w") as f:\n    f.write("a\\nb\\nc\\n")\nwith open("vazio.txt", "w") as f:\n    f.write("")\n\ndef contar_linhas(caminho):\n    \n\nprint(contar_linhas("lista.txt"))', testes: [['contar_linhas("lista.txt")', '3'], ['contar_linhas("vazio.txt")', '0']], dicas: ['Abra com <code>with open(caminho) as f:</code>.', '<code>f.readlines()</code> devolve a lista de linhas: <code>return len(f.readlines())</code>.'], solucao: 'with open("lista.txt", "w") as f:\n    f.write("a\\nb\\nc\\n")\nwith open("vazio.txt", "w") as f:\n    f.write("")\n\ndef contar_linhas(caminho):\n    with open(caminho) as f:\n        return len(f.readlines())\n\nprint(contar_linhas("lista.txt"))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Some as notas gravadas no arquivo (uma por linha) e mostre o total.', inicial: 'File.WriteAllText("notas.txt", "8\\n9\\n7\\n");\n', saida: '24', dicas: ['<code>File.ReadAllLines("notas.txt")</code> devolve as linhas; percorra com <code>foreach</code>.', 'Some com <code>total += int.Parse(linha);</code> e mostre no fim.'], solucao: 'File.WriteAllText("notas.txt", "8\\n9\\n7\\n");\nint total = 0;\nforeach (var linha in File.ReadAllLines("notas.txt"))\n{\n    total += int.Parse(linha);\n}\nConsole.WriteLine(total);' },
    ],
  },
];
