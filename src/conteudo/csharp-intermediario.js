export const CSHARP_INTERMEDIARIO = [
  {
    id: 'cs-classes',
    titulo: 'Classes e propriedades',
    ideia: `<p>Em C#, os dados de uma classe ficam em <strong>propriedades</strong>, com regras de leitura e escrita:</p>
<ul><li><code>public string Nome { get; set; }</code>: lê e muda de fora.</li><li><code>{ get; private set; }</code>: lê de fora, muda só por dentro.</li><li><code>{ get; init; }</code>: define só na criação.</li><li>Propriedade calculada: <code>public decimal Total =&gt; Preco * Quantidade;</code></li></ul>
<p>O <strong>construtor</strong> tem o nome da classe e prepara o objeto. O <strong>inicializador</strong> <code>new Produto { Nome = "Café" }</code> preenche propriedades na criação. Para classes que só guardam dados, o <code>record</code> gera tudo numa linha.</p>`,
    analogia: 'Uma propriedade é um balcão de atendimento: get é poder ver o produto, set é poder trocá-lo. Com private set, o cliente vê, mas só o funcionário troca.',
    cs: `var p = new Produto("Café", 12.50m) { Quantidade = 2 };
Console.WriteLine(p.Total);
p.Quantidade = 3;
Console.WriteLine(p);

var ponto = new Ponto(1, 2);
Console.WriteLine(ponto);
Console.WriteLine(ponto == new Ponto(1, 2));

class Produto
{
    public string Nome { get; }
    public decimal Preco { get; private set; }
    public int Quantidade { get; set; } = 1;
    public decimal Total => Preco * Quantidade;

    public Produto(string nome, decimal preco)
    {
        Nome = nome;
        Preco = preco;
    }

    public override string ToString() => $"{Quantidade}x {Nome} = {Total}";
}

record Ponto(int X, int Y);`,
    diferencas: [
      ['{ get; set; }', 'a propriedade automática cria o campo escondido sozinha.'],
      ['=>', 'em propriedade ou método, é a forma curta de "devolve isto".'],
      ['record', 'compara por valor (dois pontos iguais são <code>==</code>) e já tem um <code>ToString</code> legível.'],
    ],
    erros: [
      ['set', 'tentar mudar de fora uma propriedade com <code>private set</code> ou só <code>get</code>.'],
      ['new', 'usar um objeto antes de criá-lo: <code>NullReferenceException</code>.'],
      ['ToString', 'esquecer o <code>override</code> e ver o nome da classe no <code>Console.WriteLine</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var c = new Caixa { Largura = 3, Altura = 4 };\nConsole.WriteLine(c.Area);\n\nclass Caixa\n{\n    public int Largura { get; set; }\n    public int Altura { get; set; }\n    public int Area => Largura * Altura;\n}', opcoes: ['12', '7', '0', 'dá erro'], certa: 0, porque: '<code>Area</code> é calculada na hora em que é lida: 3 × 4 = 12.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var a = new Cor("roxo");\nvar b = new Cor("roxo");\nConsole.WriteLine(a == b);\n\nrecord Cor(string Nome);', opcoes: ['True', 'False', 'roxo', 'dá erro'], certa: 0, porque: '<code>record</code> compara pelo conteúdo: os dois têm o mesmo nome, então são iguais. Com <code>class</code>, daria False.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'var conta = new Conta();\nconta.Saldo = 1000;\n\nclass Conta\n{\n    public decimal Saldo { get; private set; }\n}', certa: 1, porque: 'O <code>set</code> é privado: de fora, só dá para ler. O C# mostraria <code>error CS0272: The property or indexer \'Conta.Saldo\' cannot be used in this context because the set accessor is inaccessible</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Deixe ler de fora, mas mudar só dentro da classe.', linguagem: 'csharp', codigo: 'class Pedido\n{\n    public string Status { get; [[1]] set; }\n}', respostas: [['private']], compila: 'Console.WriteLine("ok");\n{{codigo}}', porque: '<code>{ get; private set; }</code>: leitura pública, escrita só nos métodos da própria classe.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma classe em C#?', linguagem: 'python', codigo: '@dataclass\nclass Ponto:\n    x: int\n    y: int', alvo: 'csharp', opcoes: ['record Ponto(int X, int Y);', 'class Ponto(x: int, y: int);', 'dataclass Ponto { int x; int y; }', 'struct Ponto = (int, int);'], certa: 0, compila: 'Console.WriteLine(new Ponto(1, 2));\nrecord Ponto(int X, int Y);', porque: 'O <code>record</code> do C# faz o papel da <code>@dataclass</code>: construtor, comparação por valor e texto legível prontos.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que significa <code>{ get; init; }</code>?', linguagem: 'csharp', opcoes: ['só dá para definir o valor na criação do objeto', 'só dá para ler, nunca definir', 'dá para mudar a qualquer momento', 'o valor começa sempre em zero'], certa: 0, porque: '<code>init</code> aceita valor no construtor ou no inicializador <code>new X { ... }</code>; depois, fica só leitura.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Complete a classe <code>Aluno</code> com a propriedade calculada <code>Media</code> (média de <code>Nota1</code> e <code>Nota2</code>).', inicial: 'var a = new Aluno { Nota1 = 7, Nota2 = 9 };\nConsole.WriteLine(a.Media);\n\nclass Aluno\n{\n    public double Nota1 { get; set; }\n    public double Nota2 { get; set; }\n}', saida: '8', dicas: ['Uma propriedade calculada usa <code>=&gt;</code>.', '<code>public double Media =&gt; (Nota1 + Nota2) / 2;</code>'], solucao: 'var a = new Aluno { Nota1 = 7, Nota2 = 9 };\nConsole.WriteLine(a.Media);\n\nclass Aluno\n{\n    public double Nota1 { get; set; }\n    public double Nota2 { get; set; }\n    public double Media => (Nota1 + Nota2) / 2;\n}' },
    ],
  },
  {
    id: 'cs-heranca',
    titulo: 'Herança e interfaces',
    ideia: `<p><strong>Herança</strong> (<code>class Gerente : Funcionario</code>): a classe filha recebe tudo da mãe e pode trocar comportamentos. Para isso, o método da mãe é <code>virtual</code> e o da filha usa <code>override</code>. <code>base.Metodo()</code> chama a versão da mãe.</p>
<p><code>abstract</code>: classe que não pode ser criada direto, só servir de mãe; um método <code>abstract</code> obriga as filhas a implementar.</p>
<p><strong>Interface</strong> (<code>interface IPagamento</code>): um contrato com o que a classe precisa saber fazer, sem dizer como. Uma classe herda de uma mãe só, mas pode cumprir várias interfaces. Por convenção, o nome começa com <code>I</code>.</p>`,
    analogia: 'Herança é "é um": todo gerente é um funcionário. Interface é "sabe fazer": cartão e Pix são coisas diferentes, mas os dois sabem pagar.',
    cs: `var pagamentos = new List<IPagamento> { new Pix(), new Cartao(3) };
foreach (var p in pagamentos)
{
    Console.WriteLine(p.Descrever(100));
}

Funcionario f = new Gerente { Salario = 5000 };
Console.WriteLine(f.Bonus());

interface IPagamento
{
    string Descrever(decimal valor);
}

class Pix : IPagamento
{
    public string Descrever(decimal valor) => $"Pix de {valor}";
}

class Cartao(int parcelas) : IPagamento
{
    public string Descrever(decimal valor) => $"{parcelas}x de {valor / parcelas:F2}";
}

class Funcionario
{
    public decimal Salario { get; set; }
    public virtual decimal Bonus() => Salario * 0.1m;
}

class Gerente : Funcionario
{
    public override decimal Bonus() => base.Bonus() + 500;
}`,
    diferencas: [
      [': Mae', 'depois dos dois-pontos vem a classe mãe (uma só) e as interfaces (quantas forem).'],
      ['virtual / override', 'a mãe autoriza a troca com <code>virtual</code>; a filha troca com <code>override</code>.'],
      ['interface', 'só declara os métodos; quem implementa precisa escrever todos, como <code>public</code>.'],
    ],
    erros: [
      ['override', 'escrever <code>override</code> num método que não é <code>virtual</code> nem <code>abstract</code> na mãe.'],
      ['I', 'esquecer de implementar um método da interface: a classe não compila.'],
      ['new', 'tentar <code>new</code> numa classe <code>abstract</code> ou numa interface.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'Animal a = new Gato();\nConsole.WriteLine(a.Som());\n\nclass Animal\n{\n    public virtual string Som() => "...";\n}\n\nclass Gato : Animal\n{\n    public override string Som() => "miau";\n}', opcoes: ['miau', '...', 'Animal', 'dá erro'], certa: 0, porque: 'A variável é do tipo <code>Animal</code>, mas o objeto é um <code>Gato</code>. Com <code>virtual</code>/<code>override</code>, vale a versão do objeto de verdade (polimorfismo).' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var g = new Gerente();\nConsole.WriteLine(g.Bonus());\n\nclass Funcionario\n{\n    public virtual int Bonus() => 100;\n}\n\nclass Gerente : Funcionario\n{\n    public override int Bonus() => base.Bonus() * 2;\n}', opcoes: ['200', '100', '2', 'dá erro'], certa: 0, porque: '<code>base.Bonus()</code> chama a versão da mãe (100), e o gerente dobra: 200.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha que o compilador aponta.', linguagem: 'csharp', codigo: 'interface IForma\n{\n    double Area();\n}\n\nclass Quadrado : IForma\n{\n    public double Lado { get; set; }\n}', certa: 5, porque: '<code>Quadrado</code> promete cumprir <code>IForma</code>, mas não tem o método <code>Area</code>. O C# mostraria <code>error CS0535: \'Quadrado\' does not implement interface member \'IForma.Area()\'</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Troque o comportamento herdado da mãe.', linguagem: 'csharp', codigo: 'class Ave\n{\n    public virtual string Mover() => "voa";\n}\n\nclass Pinguim : Ave\n{\n    public [[1]] string Mover() => "nada";\n}', respostas: [['override']], compila: 'Console.WriteLine(new Pinguim().Mover());\n{{codigo}}', porque: 'A filha substitui um método <code>virtual</code> da mãe com <code>override</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Quando usar interface em vez de herança?', linguagem: 'csharp', opcoes: ['quando classes diferentes precisam saber fazer a mesma coisa, sem serem do mesmo tipo', 'sempre que a classe tiver mais de 3 métodos', 'só em programas grandes', 'nunca: interface é coisa do Java'], certa: 0, porque: 'Pix e Cartão não são "o mesmo tipo de coisa", mas os dois pagam: a interface descreve essa capacidade comum.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma declaração em C#?', linguagem: 'python', codigo: 'class Gerente(Funcionario):\n    pass', alvo: 'csharp', opcoes: ['class Gerente : Funcionario { }', 'class Gerente(Funcionario) { }', 'class Gerente extends Funcionario { }', 'class Gerente inherits Funcionario { }'], certa: 0, compila: 'Console.WriteLine(new Gerente());\nclass Funcionario { }\nclass Gerente : Funcionario { }', porque: 'Em C#, a herança usa dois-pontos. <code>extends</code> é do Java; <code>(Mae)</code> é do Python.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Crie a classe <code>Circulo</code>, que cumpre a interface <code>IForma</code>. Use <code>Math.PI</code> e arredonde a área para 2 casas (<code>Math.Round(valor, 2)</code>).', inicial: 'IForma f = new Circulo { Raio = 2 };\nConsole.WriteLine(f.Area());\n\ninterface IForma\n{\n    double Area();\n}\n', saida: '12.57', dicas: ['<code>class Circulo : IForma</code>, com a propriedade <code>public double Raio { get; set; }</code>.', '<code>public double Area() =&gt; Math.Round(Math.PI * Raio * Raio, 2);</code>'], solucao: 'IForma f = new Circulo { Raio = 2 };\nConsole.WriteLine(f.Area());\n\ninterface IForma\n{\n    double Area();\n}\n\nclass Circulo : IForma\n{\n    public double Raio { get; set; }\n    public double Area() => Math.Round(Math.PI * Raio * Raio, 2);\n}' },
    ],
  },
  {
    id: 'cs-linq',
    titulo: 'LINQ',
    ideia: `<p><strong>LINQ</strong> são métodos para consultar coleções como se fossem uma tabela:</p>
<ul><li><code>Where(x =&gt; condição)</code>: filtra.</li><li><code>Select(x =&gt; transformação)</code>: transforma cada item.</li><li><code>OrderBy</code>, <code>OrderByDescending</code>: ordenam.</li><li><code>First</code>, <code>FirstOrDefault</code>, <code>Any</code>, <code>All</code>, <code>Count</code>, <code>Sum</code>, <code>Average</code>, <code>Max</code>.</li><li><code>GroupBy</code>: agrupa por um critério.</li></ul>
<p>O <code>x =&gt; ...</code> é uma <strong>lambda</strong>: uma função pequena, sem nome, escrita no lugar. Os métodos se encadeiam e no fim <code>ToList()</code> gera a lista.</p>`,
    analogia: 'LINQ é a peneira, a faca e a balança da cozinha: Where peneira, Select corta no formato, OrderBy arruma na bandeja e Sum pesa tudo.',
    cs: `var produtos = new List<(string Nome, string Tipo, decimal Preco)>
{
    ("Café", "bebida", 12m),
    ("Pão", "padaria", 1.5m),
    ("Suco", "bebida", 8m),
};
var bebidas = produtos.Where(p => p.Tipo == "bebida").Select(p => p.Nome).ToList();
Console.WriteLine(string.Join(", ", bebidas));
Console.WriteLine(produtos.Sum(p => p.Preco));
Console.WriteLine(produtos.OrderBy(p => p.Preco).First().Nome);
Console.WriteLine(produtos.Any(p => p.Preco > 10));
foreach (var grupo in produtos.GroupBy(p => p.Tipo))
{
    Console.WriteLine($"{grupo.Key}: {grupo.Count()}");
}`,
    diferencas: [
      ['x => ...', 'a lambda recebe cada item (aqui chamado <code>x</code> ou <code>p</code>) e devolve o resultado da expressão.'],
      ['ToList()', 'o LINQ só executa quando o resultado é usado; <code>ToList()</code> força a execução e guarda.'],
      ['First e FirstOrDefault', '<code>First</code> dá erro se não houver item; <code>FirstOrDefault</code> devolve o valor padrão (<code>null</code>, 0).'],
    ],
    erros: [
      ['=', '<code>Where(p =&gt; p.Tipo = "x")</code>: na comparação é <code>==</code>.'],
      ['∅', '<code>First()</code> numa coleção vazia ou sem nenhum item que combine: <code>InvalidOperationException</code>.'],
      ['ToList', 'esquecer o <code>ToList()</code> e ver o tipo estranho do LINQ no <code>Console.WriteLine</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var nums = new List<int> { 1, 2, 3, 4, 5 };\nConsole.WriteLine(nums.Where(n => n % 2 == 1).Sum());', opcoes: ['9', '15', '6', '3'], certa: 0, porque: 'O <code>Where</code> fica com os ímpares (1, 3, 5) e o <code>Sum</code> soma: 9.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var nomes = new List<string> { "bia", "ana", "caio" };\nConsole.WriteLine(string.Join(",", nomes.OrderBy(n => n).Select(n => n.ToUpper())));', opcoes: ['ANA,BIA,CAIO', 'BIA,ANA,CAIO', 'ana,bia,caio', 'CAIO,BIA,ANA'], certa: 0, porque: 'Primeiro ordena (ana, bia, caio), depois transforma cada um em maiúsculas.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var v = new List<int> { 4, 8, 15 };\nConsole.WriteLine(v.FirstOrDefault(n => n > 100));', opcoes: ['0', '4', '15', 'dá erro'], certa: 0, porque: 'Nenhum número passa de 100; <code>FirstOrDefault</code> devolve o padrão de <code>int</code>, que é 0. Com <code>First</code>, daria erro.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Fique só com as notas maiores ou iguais a 7.', linguagem: 'csharp', codigo: 'var notas = new List<double> { 5, 7.5, 9 };\nvar aprovadas = notas.[[1]](n => n >= 7).ToList();\nConsole.WriteLine(aprovadas.Count);', respostas: [['Where']], porque: '<code>Where</code> filtra pela condição da lambda.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'dobros = [n * 2 for n in numeros]', alvo: 'csharp', opcoes: ['var dobros = numeros.Select(n => n * 2).ToList();', 'var dobros = numeros.Where(n => n * 2).ToList();', 'var dobros = [n * 2 for n in numeros];', 'var dobros = numeros.Map(n * 2);'], certa: 0, compila: 'var numeros = new List<int> { 1, 2 };\nvar dobros = numeros.Select(n => n * 2).ToList();', porque: 'Transformar cada item é <code>Select</code>. A list comprehension com <code>if</code> no fim seria <code>Where</code> + <code>Select</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que é <code>p =&gt; p.Preco &gt; 10</code>?', linguagem: 'csharp', opcoes: ['uma lambda: recebe p e devolve se o preço passa de 10', 'uma comparação de ponteiros', 'uma atribuição de preço', 'um laço for abreviado'], certa: 0, porque: 'A lambda é uma função sem nome: o que vem antes de <code>=&gt;</code> é o parâmetro, o que vem depois é o resultado.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre a média das notas acima de 6, com 1 casa decimal (<code>:F1</code>).', inicial: 'var notas = new List<double> { 4, 7, 8, 9.5 };\n', saida: '8.2', dicas: ['Filtre com <code>Where(n =&gt; n &gt; 6)</code> e calcule com <code>Average()</code>.', '<code>Console.WriteLine($"{notas.Where(n =&gt; n &gt; 6).Average():F1}");</code>'], solucao: 'var notas = new List<double> { 4, 7, 8, 9.5 };\nConsole.WriteLine($"{notas.Where(n => n > 6).Average():F1}");' },
    ],
  },
  {
    id: 'cs-excecoes',
    titulo: 'Exceções',
    ideia: `<p>Em C#, exceções são objetos da classe <code>Exception</code> (ou de uma filha dela). As mais comuns: <code>ArgumentException</code>, <code>InvalidOperationException</code>, <code>FormatException</code>, <code>NullReferenceException</code>, <code>KeyNotFoundException</code>.</p>
<ul><li>Vários <code>catch</code> seguidos: do mais específico para o mais geral.</li><li><code>catch (Exception e) when (condição)</code>: filtro.</li><li><code>throw;</code> sozinho, dentro de um catch, relança o mesmo erro sem perder a origem.</li><li>Exceção própria: <code>class SaldoInsuficienteException : Exception</code>.</li></ul>
<p>Para conversões, prefira <code>int.TryParse(texto, out var n)</code>: devolve true ou false em vez de lançar erro.</p>`,
    analogia: 'Cada catch é um balcão especializado: o primeiro atende só problemas de formato, o seguinte só divisões por zero e o último atende o resto. Ordem do específico para o geral, ou o balcão geral atende todo mundo.',
    cs: `try
{
    Sacar(100, 500);
}
catch (SaldoInsuficienteException e)
{
    Console.WriteLine($"Recusado: {e.Message}");
}

if (int.TryParse("12a", out var numero))
{
    Console.WriteLine(numero);
}
else
{
    Console.WriteLine("não é número");
}

static void Sacar(decimal saldo, decimal valor)
{
    if (valor > saldo)
    {
        throw new SaldoInsuficienteException(saldo, valor);
    }
}

class SaldoInsuficienteException(decimal saldo, decimal valor)
    : Exception($"saldo {saldo}, pedido {valor}");`,
    diferencas: [
      ['ordem dos catch', 'o primeiro <code>catch</code> que combina é o que roda; <code>catch (Exception)</code> no topo esconde todos os de baixo.'],
      ['throw;', 'relança mantendo de onde o erro veio; <code>throw e;</code> apaga essa informação.'],
      ['TryParse', 'é o caminho para entrada de usuário: errar a digitação não deveria ser exceção.'],
    ],
    erros: [
      ['∅', 'catch vazio: o erro desaparece e o bug fica escondido.'],
      ['↕', '<code>catch (Exception)</code> antes de um mais específico: não compila.'],
      ['null', 'usar um objeto <code>null</code>: <code>NullReferenceException</code>, a exceção mais comum do C#.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'try\n{\n    int.Parse("x");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("formato");\n}\ncatch (Exception)\n{\n    Console.WriteLine("geral");\n}', opcoes: ['formato', 'geral', 'formato e geral', 'nada'], certa: 0, porque: 'Só o primeiro <code>catch</code> que combina roda. <code>FormatException</code> vem antes e pega o erro.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'bool ok = int.TryParse("42", out var n);\nConsole.WriteLine($"{ok} {n}");', opcoes: ['True 42', 'False 0', '42', 'dá erro'], certa: 0, porque: '"42" é número: <code>TryParse</code> devolve true e guarda 42 em <code>n</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha que o compilador aponta.', linguagem: 'csharp', codigo: 'try\n{\n    int.Parse("x");\n}\ncatch (Exception)\n{\n    Console.WriteLine("geral");\n}\ncatch (FormatException)\n{\n    Console.WriteLine("formato");\n}', certa: 8, porque: 'O <code>catch (Exception)</code> já pega tudo, então o de baixo nunca rodaria. O C# mostraria <code>error CS0160: A previous catch clause already catches all exceptions of this or of a super type (\'Exception\')</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Lance o erro quando a idade for negativa.', linguagem: 'csharp', codigo: 'int idade = 5;\nif (idade < 0)\n{\n    [[1]] new ArgumentException("idade negativa");\n}', respostas: [['throw']], porque: '<code>throw new ...</code> lança a exceção.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'A pessoa digitou a idade num campo de texto. Qual é o melhor jeito de converter?', linguagem: 'csharp', opcoes: ['int.TryParse, tratando o false', 'int.Parse dentro de um catch vazio', 'Convert.ToInt32 sem tratar nada', '(int)texto'], certa: 0, porque: 'Digitar errado é esperado, não excepcional: <code>TryParse</code> devolve false e o programa pede de novo.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é o mesmo código em C#?', linguagem: 'python', codigo: 'try:\n    dividir()\nexcept ZeroDivisionError as e:\n    print(e)', alvo: 'csharp', opcoes: ['try\n{\n    Dividir();\n}\ncatch (DivideByZeroException e)\n{\n    Console.WriteLine(e.Message);\n}', 'try:\n    Dividir();\ncatch DivideByZeroException as e:\n    Console.WriteLine(e);', 'try { Dividir(); } except (DivideByZeroException e) { Console.WriteLine(e); }', 'catch (DivideByZeroException e)\n{\n    Dividir();\n}'], certa: 0, compila: 'try\n{\n    Dividir();\n}\ncatch (DivideByZeroException e)\n{\n    Console.WriteLine(e.Message);\n}\n\nstatic void Dividir() { }', porque: '<code>except</code> vira <code>catch</code>, com o tipo e o nome entre parênteses; a mensagem fica em <code>e.Message</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Some só os textos que são números válidos, usando <code>int.TryParse</code>.', inicial: 'var textos = new List<string> { "10", "abc", "5", "7x" };\n', saida: '15', dicas: ['<code>int total = 0;</code> e um <code>foreach</code> pelos textos.', 'Dentro: <code>if (int.TryParse(t, out var n)) total += n;</code>'], solucao: 'var textos = new List<string> { "10", "abc", "5", "7x" };\nint total = 0;\nforeach (var t in textos)\n{\n    if (int.TryParse(t, out var n)) total += n;\n}\nConsole.WriteLine(total);' },
    ],
  },
  {
    id: 'cs-generics',
    titulo: 'Generics',
    ideia: `<p><strong>Generics</strong> permitem escrever uma classe ou método uma vez só, para qualquer tipo. O tipo vira um parâmetro, geralmente chamado <code>T</code>.</p>
<ul><li>Você já usa: <code>List&lt;int&gt;</code>, <code>Dictionary&lt;string, decimal&gt;</code>.</li><li>Método genérico: <code>static T Primeiro&lt;T&gt;(List&lt;T&gt; lista)</code>.</li><li>Classe genérica: <code>class Caixa&lt;T&gt; { public T Conteudo { get; set; } }</code>.</li><li>Restrições com <code>where</code>: <code>where T : IComparable&lt;T&gt;</code> exige que o tipo saiba se comparar.</li></ul>
<p>A vantagem sobre usar <code>object</code>: o compilador continua conferindo os tipos, e não é preciso converter na hora de usar.</p>`,
    analogia: 'Generics são formas de bolo de silicone com o recheio em aberto: a mesma forma serve para bolo de chocolate ou de cenoura, mas cada bolo sai de um sabor só.',
    cs: `var caixaDeTexto = new Caixa<string>("presente");
var caixaDeNumero = new Caixa<int>(42);
Console.WriteLine(caixaDeTexto.Conteudo.ToUpper());
Console.WriteLine(caixaDeNumero.Conteudo + 1);
Console.WriteLine(Maior(3, 9));
Console.WriteLine(Maior("ana", "bia"));

static T Maior<T>(T a, T b) where T : IComparable<T>
{
    return a.CompareTo(b) >= 0 ? a : b;
}

class Caixa<T>(T conteudo)
{
    public T Conteudo { get; } = conteudo;
}`,
    diferencas: [
      ['<T>', 'aparece depois do nome do método ou da classe; dentro, <code>T</code> é usado como um tipo qualquer.'],
      ['where', 'restringe quais tipos são aceitos e libera os métodos daquela restrição (como <code>CompareTo</code>).'],
      ['inferência', 'no método, o C# costuma descobrir o <code>T</code> pelos argumentos: <code>Maior(3, 9)</code> já é <code>Maior&lt;int&gt;</code>.'],
    ],
    erros: [
      ['T', 'chamar em <code>T</code> um método que nem todo tipo tem, sem a restrição <code>where</code>.'],
      ['object', 'usar <code>object</code> ou listas sem tipo: perde a conferência do compilador.'],
      ['<>', 'misturar tipos: <code>Caixa&lt;int&gt;</code> não aceita texto.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'Console.WriteLine(Repetir("ab", 3));\n\nstatic string Repetir<T>(T valor, int vezes)\n{\n    return string.Concat(Enumerable.Repeat(valor, vezes));\n}', opcoes: ['ababab', 'ab3', 'ab', 'dá erro'], certa: 0, porque: '<code>Enumerable.Repeat</code> repete o valor 3 vezes e <code>Concat</code> junta: ababab.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var par = new Par<string, int>("idade", 20);\nConsole.WriteLine($"{par.A}={par.B}");\n\nclass Par<TA, TB>(TA a, TB b)\n{\n    public TA A { get; } = a;\n    public TB B { get; } = b;\n}', opcoes: ['idade=20', 'A=B', 'idade=idade', 'dá erro'], certa: 0, porque: 'A classe tem dois parâmetros de tipo: <code>TA</code> vira <code>string</code> e <code>TB</code> vira <code>int</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'var nomes = new List<string>();\nnomes.Add("Ana");\nint primeiro = nomes[0];\nConsole.WriteLine(primeiro);', certa: 2, porque: 'A lista é de <code>string</code>, então <code>nomes[0]</code> é texto e não cabe num <code>int</code>. O C# mostraria <code>error CS0029: Cannot implicitly convert type \'string\' to \'int\'</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete o método genérico que devolve o último item.', linguagem: 'csharp', codigo: 'Console.WriteLine(Ultimo(new List<int> { 1, 2, 3 }));\n\nstatic T Ultimo<T>(List<[[1]]> lista)\n{\n    return lista[lista.Count - 1];\n}', respostas: [['T']], porque: 'A lista recebida é de <code>T</code>, o mesmo tipo devolvido.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Por que <code>List&lt;int&gt;</code> é melhor que uma lista de <code>object</code>?', linguagem: 'csharp', opcoes: ['o compilador garante que só entram inteiros e não é preciso converter ao ler', 'ocupa sempre metade da memória', 'só ela tem o método Add', 'não há diferença'], certa: 0, porque: 'Com o tipo definido, erros aparecem na compilação, e cada item já sai como <code>int</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma variável em C#, com os tipos declarados?', linguagem: 'python', codigo: 'precos: dict[str, float] = {}', alvo: 'csharp', opcoes: ['var precos = new Dictionary<string, double>();', 'var precos = new Dictionary();', 'Dictionary precos<string, double> = {};', 'var precos = new Dictionary(string, double);'], certa: 0, porque: 'Os tipos da chave e do valor vão entre <code>&lt; &gt;</code>: <code>Dictionary&lt;string, double&gt;</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Crie o método genérico <code>Trocar&lt;T&gt;</code>, que devolve os dois valores invertidos numa tupla.', inicial: 'var (a, b) = Trocar("x", "y");\nConsole.WriteLine(a + b);\nvar (c, d) = Trocar(1, 2);\nConsole.WriteLine($"{c}{d}");\n', saida: 'yx\n21', dicas: ['A assinatura: <code>static (T, T) Trocar&lt;T&gt;(T primeiro, T segundo)</code>.', 'O corpo: <code>return (segundo, primeiro);</code>'], solucao: 'var (a, b) = Trocar("x", "y");\nConsole.WriteLine(a + b);\nvar (c, d) = Trocar(1, 2);\nConsole.WriteLine($"{c}{d}");\n\nstatic (T, T) Trocar<T>(T primeiro, T segundo)\n{\n    return (segundo, primeiro);\n}' },
    ],
  },
];
