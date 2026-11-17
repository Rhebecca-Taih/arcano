export const CSHARP_BASICO = [
  {
    id: 'cs-estrutura',
    titulo: 'Estrutura de um projeto',
    ideia: `<p>Um projeto C# nasce no terminal com <code>dotnet new console -n MeuApp</code>. Ele cria uma pasta com:</p>
<ul><li><code>MeuApp.csproj</code>: a ficha do projeto (versão do .NET, pacotes usados).</li><li><code>Program.cs</code>: o código, por onde o programa começa.</li></ul>
<p>O programa começa no método <code>Main</code>, dentro de uma classe. Nos projetos novos, dá para escrever o código direto no arquivo, sem classe nem <code>Main</code> (as <strong>instruções de nível superior</strong>): o C# monta o <code>Main</code> por baixo.</p>
<p><code>dotnet run</code> compila e executa; <code>dotnet build</code> só compila.</p>`,
    analogia: 'O .csproj é a capa do caderno, com o nome e a lista de materiais; o Program.cs é a primeira página; o Main é a primeira linha que o professor lê em voz alta.',
    cs: `namespace MeuApp;

class Program
{
    static void Main()
    {
        Console.WriteLine("Olá do Main!");
        Saudar("Ana");
    }

    static void Saudar(string nome)
    {
        Console.WriteLine($"Oi, {nome}");
    }
}`,
    diferencas: [
      ['namespace', 'agrupa as classes do projeto, como uma pasta de nomes; evita conflito com classes de mesmo nome.'],
      ['static void Main()', 'é o ponto de partida: <code>static</code> porque roda sem criar objeto, <code>void</code> porque não devolve nada.'],
      ['{ }', 'chaves delimitam cada bloco (classe, método, if); o recuo é só para leitura.'],
    ],
    erros: [
      [';', 'esquecer o <code>;</code> no fim de uma instrução.'],
      ['{ }', 'chave aberta sem fechar: o erro costuma aparecer só no fim do arquivo.'],
      ['Aa', '<code>main</code> com minúscula não é o ponto de partida: o nome é <code>Main</code>.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual comando cria um projeto de console novo?', linguagem: 'terminal', opcoes: ['dotnet new console', 'dotnet run', 'dotnet build console', 'new Program()'], certa: 0, porque: '<code>dotnet new console</code> cria a pasta com o <code>.csproj</code> e o <code>Program.cs</code>. Com <code>-n MeuApp</code>, escolhe o nome.' },
      { tipo: 'ordenar', titulo: 'Ordenar os comandos', enunciado: 'Monte a sequência no terminal: criar o projeto, entrar na pasta, compilar e executar.', linguagem: 'terminal', linhas: ['dotnet new console -n MeuApp', 'cd MeuApp', 'dotnet build', 'dotnet run'], porque: 'Primeiro o projeto existe, depois você entra na pasta dele; <code>build</code> compila e <code>run</code> executa.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'csharp', codigo: 'class Program\n{\n    static void Main()\n    {\n        Console.WriteLine("A");\n        Mostrar();\n        Console.WriteLine("C");\n    }\n\n    static void Mostrar()\n    {\n        Console.WriteLine("B");\n    }\n}', opcoes: ['A, B, C', 'A, C, B', 'B, A, C', 'A, C'], confere: 'A, B, C', certa: 0, porque: 'O <code>Main</code> roda de cima para baixo: mostra A, chama <code>Mostrar</code> (que mostra B), volta e mostra C.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'class Program\n{\n    static void Main()\n    {\n        Console.WriteLine("Oi")\n    }\n}', certa: 4, porque: 'Falta o <code>;</code> no fim da linha 5. O C# mostraria <code>error CS1002: ; expected</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete com o nome do método por onde o programa começa.', linguagem: 'csharp', codigo: 'class Program\n{\n    static void [[1]]()\n    {\n        Console.WriteLine("começou");\n    }\n}', respostas: [['Main']], compila: '{{codigo}}', porque: 'O ponto de partida se chama <code>Main</code>, com M maiúsculo.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma função em C#?', linguagem: 'python', codigo: 'def ola():\n    print("Olá")', alvo: 'csharp', opcoes: ['static void Ola()\n{\n    Console.WriteLine("Olá");\n}', 'def Ola()\n{\n    Console.WriteLine("Olá");\n}', 'void Ola() => print("Olá");', 'static Ola()\n{\n    Console.WriteLine("Olá")\n}'], certa: 0, porque: 'Em C# o método diz o que devolve (<code>void</code>: nada), usa chaves e termina cada instrução com <code>;</code>. Por convenção, o nome começa com maiúscula.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Crie o método <code>Dobro(int n)</code>, que devolve o dobro do número. O <code>Main</code> já mostra <code>Dobro(21)</code>.', inicial: 'class Program\n{\n    static void Main()\n    {\n        Console.WriteLine(Dobro(21));\n    }\n\n}', saida: '42', dicas: ['O método fica dentro da classe, fora do <code>Main</code>, e devolve <code>int</code>: <code>static int Dobro(int n)</code>.', 'Dentro dele: <code>return n * 2;</code>'], solucao: 'class Program\n{\n    static void Main()\n    {\n        Console.WriteLine(Dobro(21));\n    }\n\n    static int Dobro(int n)\n    {\n        return n * 2;\n    }\n}' },
    ],
  },
  {
    id: 'cs-tipos-console',
    titulo: 'Tipos e Console',
    ideia: `<p>Em C#, toda variável tem um tipo fixo:</p>
<ul><li><code>int</code> (inteiro), <code>long</code> (inteiro grande), <code>double</code> (decimal para contas em geral), <code>decimal</code> (dinheiro, com <code>m</code> no fim: <code>19.90m</code>).</li><li><code>bool</code> (true/false), <code>char</code> (uma letra, entre aspas simples: <code>'A'</code>), <code>string</code> (texto, entre aspas duplas).</li><li><code>var</code> deixa o C# descobrir o tipo pelo valor, mas o tipo continua fixo.</li></ul>
<p><code>Console.WriteLine</code> mostra e pula linha; <code>Console.Write</code> mostra sem pular. <code>Console.ReadLine()</code> lê o que foi digitado, sempre como texto: para virar número, <code>int.Parse(texto)</code>.</p>
<p>Interpolação: <code>$"Oi, {nome}"</code>, igual à f-string do Python.</p>`,
    analogia: 'Cada tipo é um pote com formato próprio: o pote de inteiros não aceita líquido com vírgula, e o de texto não aceita número sem aspas. O C# confere o encaixe antes de rodar.',
    cs: `int idade = 20;
double altura = 1.65;
decimal preco = 19.90m;
char inicial = 'A';
var nome = "Ana";
Console.Write("Nome: ");
Console.WriteLine(nome);
int numero = int.Parse("42");
Console.WriteLine($"{nome} ({inicial}) tem {idade} anos e {altura} m");
Console.WriteLine(preco * 2);
Console.WriteLine(numero + 1);`,
    diferencas: [
      ['decimal', 'para dinheiro: guarda 0.10 exato, enquanto <code>double</code> pode virar 0.1000000001 nas contas.'],
      ["'A' e \"A\"", 'aspas simples são <code>char</code> (um caractere); aspas duplas são <code>string</code>.'],
      ['int.Parse', 'converte texto em número; <code>int.TryParse</code> faz o mesmo sem dar erro quando o texto não é número.'],
    ],
    erros: [
      ['=', 'guardar texto em variável <code>int</code> (ou o contrário) sem converter.'],
      ['m', 'esquecer o <code>m</code> em <code>decimal preco = 19.90;</code>: o C# trata 19.90 como double.'],
      ['/', 'esperar decimal de <code>7 / 2</code>: entre inteiros, dá 3.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'Console.Write("A");\nConsole.Write("B");\nConsole.WriteLine("C");', opcoes: ['ABC', 'A B C', 'A, B, C', 'CBA'], certa: 0, porque: '<code>Write</code> não pula linha, então A, B e C saem colados.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'int a = 7;\ndouble b = 2;\nConsole.WriteLine(a / b);', opcoes: ['3', '3.5', '4', 'dá erro'], certa: 1, porque: 'Basta um dos lados ser <code>double</code> para a divisão ter casas decimais: 3.5.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Converta o texto em número inteiro.', linguagem: 'csharp', codigo: 'string texto = "42";\nint numero = int.[[1]](texto);', respostas: [['Parse']], porque: '<code>int.Parse("42")</code> devolve o inteiro 42.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'int idade = 20;\nstring texto = idade;\nConsole.WriteLine(texto);', certa: 1, porque: 'Número não vira texto sozinho. O C# mostraria <code>error CS0029: Cannot implicitly convert type \'int\' to \'string\'</code>. A correção é <code>idade.ToString()</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para guardar valores em dinheiro, qual tipo é o mais indicado?', linguagem: 'csharp', opcoes: ['decimal', 'double', 'int', 'string'], certa: 0, porque: '<code>decimal</code> guarda casas decimais exatas. <code>double</code> é rápido, mas acumula pequenos erros de arredondamento.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'idade = int(input())', alvo: 'csharp', opcoes: ['int idade = int.Parse(Console.ReadLine());', 'int idade = Console.ReadLine();', 'int idade = int(Console.ReadLine());', 'var idade = input();'], certa: 0, porque: '<code>Console.ReadLine()</code> lê o texto e <code>int.Parse</code> converte. <code>int(...)</code> como função não existe em C#.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre a conta no formato <code>3 + 4 = 7</code>, usando as variáveis.', inicial: 'int a = 3;\nint b = 4;\n', saida: '3 + 4 = 7', dicas: ['Use interpolação: <code>$"..."</code> com as variáveis entre <code>{ }</code>.', 'Fica assim: <code>Console.WriteLine($"{a} + {b} = {a + b}");</code>'], solucao: 'int a = 3;\nint b = 4;\nConsole.WriteLine($"{a} + {b} = {a + b}");' },
    ],
  },
  {
    id: 'cs-if-switch',
    titulo: 'if e switch',
    ideia: `<p><code>if</code>, <code>else if</code> e <code>else</code> escolhem um caminho. A condição vai entre parênteses e o bloco entre chaves.</p>
<p>Quando a escolha é entre vários valores fixos, o <code>switch</code> fica mais limpo:</p>
<ul><li><strong>switch clássico:</strong> cada <code>case</code> termina com <code>break</code>; <code>default</code> pega o resto.</li><li><strong>switch expression:</strong> <code>valor switch { 1 => "seg", _ => "outro" }</code> devolve um valor direto; <code>_</code> é o "qualquer outro".</li></ul>
<p>Para uma escolha curta entre dois valores: <code>condicao ? seVerdade : seFalso</code> (operador ternário).</p>`,
    analogia: 'O switch é o painel de um elevador: cada botão (case) leva a um andar, e o break é a porta que fecha para o elevador não seguir para o andar de baixo.',
    cs: `int nota = 7;
if (nota >= 9)
{
    Console.WriteLine("Excelente");
}
else if (nota >= 6)
{
    Console.WriteLine("Aprovada");
}
else
{
    Console.WriteLine("Reprovada");
}

string dia = "sab";
switch (dia)
{
    case "sab":
    case "dom":
        Console.WriteLine("Fim de semana");
        break;
    default:
        Console.WriteLine("Dia útil");
        break;
}

string faixa = nota switch
{
    >= 9 => "A",
    >= 6 => "B",
    _ => "C",
};
Console.WriteLine(faixa);
Console.WriteLine(nota % 2 == 0 ? "par" : "ímpar");`,
    diferencas: [
      ['( )', 'a condição do <code>if</code> vai sempre entre parênteses.'],
      ['break', 'cada <code>case</code> com código precisa terminar em <code>break</code>; dois <code>case</code> seguidos sem código dividem o mesmo bloco.'],
      ['=> e _', 'na switch expression, cada braço é <code>padrão => valor</code> e o <code>_</code> cobre o resto.'],
    ],
    erros: [
      ['break', 'esquecer o <code>break</code> no fim de um <code>case</code>.'],
      ['=', '<code>if (x = 5)</code> não compila em C#: comparação é <code>==</code>.'],
      [';', 'pôr <code>;</code> logo depois do <code>if (...)</code>: o bloco seguinte roda sempre.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'int x = 5;\nConsole.WriteLine(x > 3 ? "grande" : "pequeno");', opcoes: ['grande', 'pequeno', 'True', 'dá erro'], certa: 0, porque: '<code>x > 3</code> é verdade, então o ternário devolve o valor antes dos dois-pontos.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'int dia = 3;\nstring nome = dia switch\n{\n    1 => "seg",\n    2 => "ter",\n    _ => "outro",\n};\nConsole.WriteLine(nome);', opcoes: ['seg', 'ter', 'outro', 'dá erro'], certa: 2, porque: '3 não é 1 nem 2, então cai no <code>_</code>, que cobre qualquer outro valor.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha que o compilador aponta.', linguagem: 'csharp', codigo: 'int n = 1;\nswitch (n)\n{\n    case 1:\n        Console.WriteLine("um");\n    case 2:\n        Console.WriteLine("dois");\n        break;\n}', certa: 3, porque: 'O <code>case 1</code> tem código e não termina em <code>break</code>. O C# mostraria <code>error CS0163: Control cannot fall through from one case label (\'case 1:\') to another</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete o caso que pega todos os outros valores.', linguagem: 'csharp', codigo: 'string cor = "verde";\nswitch (cor)\n{\n    case "azul":\n        Console.WriteLine("frio");\n        break;\n    [[1]]:\n        Console.WriteLine("outra");\n        break;\n}', respostas: [['default']], porque: '<code>default</code> roda quando nenhum <code>case</code> combinou.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é o mesmo código em C#?', linguagem: 'python', codigo: 'if nota >= 6:\n    print("ok")\nelse:\n    print("não")', alvo: 'csharp', opcoes: ['if (nota >= 6)\n{\n    Console.WriteLine("ok");\n}\nelse\n{\n    Console.WriteLine("não");\n}', 'if nota >= 6:\n{\n    Console.WriteLine("ok");\n}\nelse:\n{\n    Console.WriteLine("não");\n}', 'if (nota >= 6)\n    Console.WriteLine("ok")\nelse\n    Console.WriteLine("não")', 'if (nota >= 6) { print("ok"); } else { print("não"); }'], certa: 0, compila: 'int nota = 7;\nif (nota >= 6)\n{\n    Console.WriteLine("ok");\n}\nelse\n{\n    Console.WriteLine("não");\n}', porque: 'Em C#: condição entre parênteses, sem <code>:</code>, blocos entre chaves e <code>;</code> no fim de cada instrução.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Numa switch expression, o que faz o <code>_</code>?', linguagem: 'csharp', opcoes: ['pega qualquer valor que não combinou com os braços de cima', 'ignora o switch inteiro', 'representa o valor zero', 'marca um braço vazio'], certa: 0, porque: 'O <code>_</code> é o descarte: combina com qualquer valor, como o <code>default</code> do switch clássico.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre <code>positivo</code>, <code>negativo</code> ou <code>zero</code> conforme o número.', inicial: 'int numero = -4;\n', saida: 'negativo', dicas: ['São três caminhos: <code>if</code>, <code>else if</code> e <code>else</code>.', '<code>if (numero > 0) { ... } else if (numero < 0) { ... } else { ... }</code>, com um <code>Console.WriteLine</code> em cada.'], solucao: 'int numero = -4;\nif (numero > 0)\n{\n    Console.WriteLine("positivo");\n}\nelse if (numero < 0)\n{\n    Console.WriteLine("negativo");\n}\nelse\n{\n    Console.WriteLine("zero");\n}' },
    ],
  },
  {
    id: 'cs-arrays-list',
    titulo: 'Arrays e List',
    ideia: `<p>C# tem dois jeitos principais de guardar vários valores do mesmo tipo:</p>
<ul><li><strong>Array</strong> <code>int[] notas = { 7, 8, 10 };</code>: tamanho fixo, definido na criação. Tamanho: <code>.Length</code>.</li><li><strong>List</strong> <code>var nomes = new List&lt;string&gt;();</code>: cresce e diminui. <code>Add</code>, <code>Remove</code>, <code>Contains</code>; tamanho: <code>.Count</code>.</li></ul>
<p>Os dois começam na posição 0 e são percorridos com <code>foreach (var item in lista)</code>. O tipo entre <code>&lt; &gt;</code> diz o que a lista aceita.</p>`,
    analogia: 'O array é uma caixa de ovos: 12 lugares, nem mais nem menos. A List é uma sacola: cabe o quanto precisar, mas só do tipo combinado.',
    cs: `int[] notas = { 7, 8, 10 };
Console.WriteLine(notas.Length);
Console.WriteLine(notas[0]);

var nomes = new List<string> { "Ana", "Bia" };
nomes.Add("Caio");
nomes.Remove("Ana");
Console.WriteLine(nomes.Count);
Console.WriteLine(nomes.Contains("Bia"));
foreach (var nome in nomes)
{
    Console.WriteLine(nome);
}`,
    diferencas: [
      ['Length e Count', 'array usa <code>.Length</code>; List usa <code>.Count</code>.'],
      ['List<T>', 'o <code>T</code> é o tipo dos itens: <code>List&lt;int&gt;</code> só aceita inteiros.'],
      ['foreach', 'percorre sem índice; para saber a posição, use <code>for (int i = 0; i &lt; lista.Count; i++)</code>.'],
    ],
    erros: [
      ['[ ]', 'acessar uma posição que não existe: <code>notas[3]</code> num array de 3 itens.'],
      ['T', 'pôr um valor de outro tipo na lista: <code>List&lt;string&gt;</code> não aceita <code>10</code>.'],
      ['Add', 'tentar <code>Add</code> num array: só a List cresce.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'int[] v = { 4, 5, 6 };\nConsole.WriteLine(v.Length);', opcoes: ['3', '2', '6', '4'], certa: 0, porque: '<code>Length</code> é a quantidade de itens: 3. O último índice é que vale 2.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var lista = new List<int> { 1, 2 };\nlista.Add(3);\nlista.Remove(1);\nConsole.WriteLine(lista.Count);', opcoes: ['1', '2', '3', '4'], certa: 1, porque: 'Começa com 2 itens, ganha o 3 (fica com 3) e perde o 1 (fica com 2).' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'var nomes = new List<string>();\nnomes.Add(10);\nConsole.WriteLine(nomes.Count);', certa: 1, porque: 'A lista é de <code>string</code> e recebeu um <code>int</code>. O C# mostraria <code>error CS1503: Argument 1: cannot convert from \'int\' to \'string\'</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Mostre quantos itens a lista tem.', linguagem: 'csharp', codigo: 'var compras = new List<string> { "pão", "leite" };\nConsole.WriteLine(compras.[[1]]);', respostas: [['Count']], porque: 'Em List, o tamanho é <code>Count</code>, sem parênteses.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual propriedade dá o tamanho de um array? E de uma List?', linguagem: 'csharp', opcoes: ['Length no array, Count na List', 'Count nos dois', 'Length nos dois', 'Size nos dois'], certa: 0, porque: 'Array: <code>Length</code>. List: <code>Count</code>. É uma das confusões mais comuns no começo.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é o mesmo código em C#?', linguagem: 'python', codigo: 'frutas = ["uva"]\nfrutas.append("kiwi")', alvo: 'csharp', opcoes: ['var frutas = new List<string> { "uva" };\nfrutas.Add("kiwi");', 'string[] frutas = { "uva" };\nfrutas.Add("kiwi");', 'var frutas = ["uva"];\nfrutas.append("kiwi");', 'List frutas = new List();\nfrutas.Add("kiwi");'], certa: 0, porque: 'A lista do Python que cresce vira <code>List&lt;string&gt;</code>, e <code>append</code> vira <code>Add</code>. Array não tem <code>Add</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Some todos os números da lista e mostre o total.', inicial: 'var numeros = new List<int> { 3, 5, 9 };\n', saida: '17', dicas: ['Crie <code>int total = 0;</code> e percorra com <code>foreach (var n in numeros)</code>.', 'Dentro do foreach: <code>total += n;</code>. Depois: <code>Console.WriteLine(total);</code>'], solucao: 'var numeros = new List<int> { 3, 5, 9 };\nint total = 0;\nforeach (var n in numeros)\n{\n    total += n;\n}\nConsole.WriteLine(total);' },
    ],
  },
  {
    id: 'cs-strings',
    titulo: 'Strings',
    ideia: `<p>Uma <code>string</code> é um texto que <strong>não muda</strong>: todo método devolve um texto novo e deixa o original igual.</p>
<ul><li><code>Trim()</code> tira espaços das pontas; <code>ToUpper()</code> e <code>ToLower()</code> trocam maiúsculas.</li><li><code>Contains("x")</code>, <code>StartsWith</code>, <code>IndexOf</code> procuram.</li><li><code>Replace("a", "b")</code> troca; <code>Split(' ')</code> quebra em partes; <code>string.Join("-", partes)</code> junta.</li><li><code>Substring(inicio, quantidade)</code> recorta um pedaço.</li></ul>
<p><code>@"C:\\pasta"</code> (verbatim) ignora as barras especiais, útil para caminhos de arquivo.</p>`,
    analogia: 'Uma string é como um texto impresso: para corrigir, você imprime uma folha nova com a correção. A folha antiga continua igual na mesa.',
    cs: `string nome = "  Ana Lima  ";
string limpo = nome.Trim();
Console.WriteLine(limpo.ToUpper());
Console.WriteLine(limpo.Length);
Console.WriteLine(limpo.Contains("Lima"));
Console.WriteLine(limpo.Replace("Lima", "Souza"));
string[] partes = limpo.Split(' ');
Console.WriteLine(partes[0]);
Console.WriteLine(limpo.Substring(0, 3));
Console.WriteLine(string.Join("-", partes));`,
    diferencas: [
      ['imutável', '<code>s.ToUpper();</code> sozinho não muda <code>s</code>: guarde o resultado, <code>s = s.ToUpper();</code>.'],
      ['Substring(i, n)', 'o segundo número é a quantidade de letras, não a posição final (diferente do fatiamento do Python).'],
      ['s[0]', 'lê um <code>char</code>; não dá para trocar uma letra por índice.'],
    ],
    erros: [
      ['=', 'chamar um método e esquecer de guardar o texto novo.'],
      ['[ ]', 'tentar <code>nome[0] = \'B\'</code>: string é só leitura.'],
      ['Aa', '<code>Contains</code> diferencia maiúscula de minúscula.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'string s = "Arcano";\nConsole.WriteLine(s.Substring(1, 3));', opcoes: ['Arc', 'rca', 'rcan', 'rc'], certa: 1, porque: 'Começa na posição 1 (r) e pega 3 letras: r, c, a.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'string s = "  oi  ";\nConsole.WriteLine(s.Trim().Length);', opcoes: ['6', '2', '4', '0'], certa: 1, porque: '<code>Trim</code> tira os espaços das pontas e sobra "oi", com 2 letras.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'string[] letras = { "a", "b", "c" };\nConsole.WriteLine(string.Join(" | ", letras));', opcoes: ['a | b | c', 'abc', 'a b c', 'a | b | c |'], certa: 0, porque: '<code>Join</code> põe o separador só entre os itens, nunca no fim.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'string nome = "Ana";\nnome[0] = \'B\';\nConsole.WriteLine(nome);', certa: 1, porque: 'Não dá para trocar uma letra da string por índice. O C# mostraria <code>error CS0200: Property or indexer \'string.this[int]\' cannot be assigned to -- it is read only</code>. Use <code>"B" + nome.Substring(1)</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Mostre o texto todo em maiúsculas.', linguagem: 'csharp', codigo: 'string s = "arcano";\nConsole.WriteLine(s.[[1]]());', respostas: [['ToUpper']], porque: '<code>ToUpper()</code> devolve uma cópia em maiúsculas: ARCANO.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'partes = "a;b".split(";")', alvo: 'csharp', opcoes: ['string[] partes = "a;b".Split(\';\');', 'var partes = "a;b".split(";");', 'string partes = "a;b".Split(";");', 'var partes = Split("a;b", ";");'], certa: 0, porque: '<code>Split</code> com S maiúsculo devolve um array de strings (<code>string[]</code>).' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre as iniciais de <code>nome</code> em maiúsculas: para "ana lima", <code>AL</code>.', inicial: 'string nome = "ana lima";\n', saida: 'AL', dicas: ['<code>nome.Split(\' \')</code> separa as palavras; <code>palavra[0]</code> é a primeira letra.', 'Junte as letras numa string com <code>foreach</code> e <code>+=</code>, e mostre com <code>.ToUpper()</code>.'], solucao: 'string nome = "ana lima";\nstring iniciais = "";\nforeach (var parte in nome.Split(\' \'))\n{\n    iniciais += parte[0];\n}\nConsole.WriteLine(iniciais.ToUpper());' },
    ],
  },
];
