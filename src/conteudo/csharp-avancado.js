export const CSHARP_AVANCADO = [
  {
    id: 'cs-async',
    titulo: 'async/await',
    ideia: `<p>Em C#, operações demoradas (internet, banco, arquivo) devolvem uma <code>Task</code>: a promessa de um resultado futuro.</p>
<ul><li><code>async Task</code>: método assíncrono que não devolve valor; <code>async Task&lt;T&gt;</code>: devolve um <code>T</code>.</li><li><code>await</code>: espera a tarefa sem travar a thread e entrega o resultado.</li><li><code>Task.WhenAll</code>: espera várias juntas; <code>Task.WhenAny</code>: a primeira que terminar.</li><li>Erros dentro de uma <code>Task</code> aparecem no <code>await</code>, e o <code>try/catch</code> funciona normalmente.</li></ul>
<p>Por convenção, o nome do método assíncrono termina em <code>Async</code> (<code>BuscarAsync</code>). Evite <code>.Result</code> e <code>.Wait()</code>: eles travam a thread e podem congelar o programa.</p>`,
    analogia: 'A Task é a senha de um restaurante de pedido no balcão: você recebe a senha (Task), vai fazer outra coisa e, quando o número é chamado (await), pega o prato (o resultado).',
    cs: `var relogio = System.Diagnostics.Stopwatch.StartNew();
var tarefas = new[] { Baixar("fotos", 300), Baixar("musica", 200), Baixar("doc", 100) };
int[] tamanhos = await Task.WhenAll(tarefas);
Console.WriteLine(string.Join(", ", tamanhos));
Console.WriteLine(relogio.ElapsedMilliseconds < 550);

try
{
    await Falhar();
}
catch (InvalidOperationException e)
{
    Console.WriteLine($"capturado: {e.Message}");
}

static async Task<int> Baixar(string nome, int ms)
{
    await Task.Delay(ms);
    return nome.Length;
}

static async Task Falhar()
{
    await Task.Delay(10);
    throw new InvalidOperationException("serviço fora do ar");
}`,
    diferencas: [
      ['Task<T>', 'quem chama sem <code>await</code> recebe a tarefa; com <code>await</code>, recebe o <code>T</code>.'],
      ['WhenAll', 'as três esperas acontecem juntas: o tempo total é o da mais longa (300 ms), não a soma (600 ms).'],
      ['async void', 'só em eventos de tela; em qualquer outro lugar, use <code>async Task</code>, ou os erros se perdem.'],
    ],
    erros: [
      ['await', 'usar <code>await</code> num método que não é <code>async</code>.'],
      ['.Result', 'trocar o <code>await</code> por <code>.Result</code> ou <code>.Wait()</code> e travar o programa.'],
      ['∅', 'chamar um método async sem <code>await</code> e seguir antes de ele terminar.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var t = Task.FromResult(5);\nConsole.WriteLine(await t + 1);', opcoes: ['6', '5', '51', 'dá erro'], certa: 0, porque: '<code>await t</code> entrega o 5 que estava na tarefa; somando 1, dá 6.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'csharp', codigo: 'var a = Esperar("A", 80);\nvar b = Esperar("B", 20);\nawait Task.WhenAll(a, b);\n\nstatic async Task Esperar(string n, int ms)\n{\n    await Task.Delay(ms);\n    Console.WriteLine(n);\n}', opcoes: ['B, A', 'A, B', 'A', 'B'], certa: 0, porque: 'As duas começam juntas; a B espera menos e termina primeiro.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'Console.WriteLine(Ler());\n\nstatic string Ler()\n{\n    await Task.Delay(10);\n    return "ok";\n}', certa: 4, porque: 'Só método <code>async</code> pode usar <code>await</code>. O C# mostraria <code>error CS4032: The \'await\' operator can only be used within an async method</code>. A correção: <code>static async Task&lt;string&gt; Ler()</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete a assinatura do método assíncrono.', linguagem: 'csharp', codigo: 'Console.WriteLine(await Calcular());\n\nstatic [[1]] Task<int> Calcular()\n{\n    await Task.Delay(10);\n    return 42;\n}', respostas: [['async']], porque: '<code>async</code> libera o uso de <code>await</code> dentro do método, que devolve <code>Task&lt;int&gt;</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Um método <code>async Task&lt;string&gt;</code> chamado sem <code>await</code> devolve o quê?', linguagem: 'csharp', opcoes: ['uma Task<string>, que terá o texto quando terminar', 'o texto direto', 'null', 'nada: não compila'], certa: 0, porque: 'Sem <code>await</code>, você fica com a "senha" (a tarefa). Para o texto, é preciso esperar.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'resultados = await asyncio.gather(a(), b())', alvo: 'csharp', opcoes: ['var resultados = await Task.WhenAll(A(), B());', 'var resultados = await asyncio.gather(A(), B());', 'var resultados = Task.WaitAll(A(), B());', 'var resultados = await Task.WhenAny(A(), B());'], certa: 0, compila: 'var resultados = await Task.WhenAll(A(), B());\nConsole.WriteLine(resultados.Length);\n\nstatic Task<int> A() => Task.FromResult(1);\nstatic Task<int> B() => Task.FromResult(2);', porque: '<code>Task.WhenAll</code> devolve um array com os resultados, na ordem das tarefas, como o <code>gather</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Rode as três consultas ao mesmo tempo com <code>Task.WhenAll</code> e mostre a soma dos resultados.', inicial: '\n\nstatic async Task<int> Consultar(int valor)\n{\n    await Task.Delay(20);\n    return valor;\n}', saida: '60', dicas: ['<code>var valores = await Task.WhenAll(Consultar(10), Consultar(20), Consultar(30));</code>', 'O resultado é um <code>int[]</code>: <code>Console.WriteLine(valores.Sum());</code>'], solucao: 'var valores = await Task.WhenAll(Consultar(10), Consultar(20), Consultar(30));\nConsole.WriteLine(valores.Sum());\n\nstatic async Task<int> Consultar(int valor)\n{\n    await Task.Delay(20);\n    return valor;\n}' },
    ],
  },
  {
    id: 'cs-ef',
    titulo: 'Entity Framework',
    ideia: `<p>O <strong>Entity Framework Core</strong> (EF) é o ORM do .NET: ele liga classes C# a tabelas do banco.</p>
<ul><li>Cada classe (<code>Produto</code>) vira uma tabela; cada propriedade, uma coluna; <code>Id</code> vira a chave primária.</li><li>O <code>DbContext</code> representa a conexão; cada <code>DbSet&lt;Produto&gt;</code> representa uma tabela.</li><li>Consultas são LINQ (<code>Where</code>, <code>OrderBy</code>), e o EF traduz para SQL.</li><li><code>Add</code>, <code>Remove</code> e mudanças nas propriedades só vão para o banco no <code>SaveChanges()</code>.</li><li><strong>Migrations</strong> guardam a evolução das tabelas: <code>dotnet ef migrations add Nome</code> e <code>dotnet ef database update</code>.</li></ul>
<p>O EF precisa de um banco de verdade, que o editor do Arcano não tem. Na prática daqui, uma lista em memória faz o papel do <code>DbSet</code>: as consultas LINQ são as mesmas.</p>`,
    analogia: 'O EF é um tradutor simultâneo: você fala C# (classes e LINQ), e ele conversa com o banco em SQL. O SaveChanges é o momento em que ele entrega a mensagem.',
    csIlustrativo: true,
    cs: `using Microsoft.EntityFrameworkCore;

using var db = new LojaContext();
db.Produtos.Add(new Produto { Nome = "Café", Preco = 12.5m });
await db.SaveChangesAsync();

var baratos = await db.Produtos
    .Where(p => p.Preco < 20)
    .OrderBy(p => p.Nome)
    .ToListAsync();

foreach (var p in baratos)
{
    Console.WriteLine($"{p.Nome}: {p.Preco}");
}

public class Produto
{
    public int Id { get; set; }
    public string Nome { get; set; } = "";
    public decimal Preco { get; set; }
}

public class LojaContext : DbContext
{
    public DbSet<Produto> Produtos => Set<Produto>();

    protected override void OnConfiguring(DbContextOptionsBuilder opcoes)
        => opcoes.UseSqlite("Data Source=loja.db");
}`,
    diferencas: [
      ['DbSet', 'parece uma lista, mas cada consulta vira SQL e roda no banco.'],
      ['SaveChanges', 'grava tudo o que mudou de uma vez, numa transação.'],
      ['Include', 'carrega dados relacionados (<code>.Include(p =&gt; p.Categoria)</code>); sem ele, a relação vem vazia.'],
    ],
    erros: [
      ['💾', 'esquecer o <code>SaveChanges</code> e achar que gravou.'],
      ['N+1', 'buscar a relação dentro de um laço, fazendo uma consulta por item; use <code>Include</code>.'],
      ['ToList', 'chamar <code>ToList()</code> antes do <code>Where</code>: traz a tabela inteira para filtrar na memória.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que é um ORM como o Entity Framework?', linguagem: 'csharp', opcoes: ['uma camada que liga classes a tabelas e traduz LINQ para SQL', 'um banco de dados', 'um servidor web', 'uma linguagem nova'], certa: 0, porque: 'O banco continua sendo o mesmo (SQL Server, PostgreSQL, SQLite); o EF só faz a ponte.' },
      { tipo: 'ordenar', titulo: 'Ordenar os comandos', enunciado: 'Monte a sequência: instalar o EF com SQLite, criar a primeira migration e aplicar no banco.', linguagem: 'terminal', linhas: ['dotnet add package Microsoft.EntityFrameworkCore.Sqlite', 'dotnet ef migrations add Inicial', 'dotnet ef database update'], porque: 'Primeiro o pacote; a migration descreve as tabelas a partir das classes; o <code>database update</code> cria as tabelas de fato.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Depois de <code>db.Produtos.Add(...)</code>, o que grava de fato no banco?', linguagem: 'csharp', opcoes: ['SaveChanges() ou SaveChangesAsync()', 'o próprio Add', 'fechar o programa', 'ToList()'], certa: 0, porque: 'O <code>Add</code> só marca o objeto como novo. O <code>SaveChanges</code> gera o <code>INSERT</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete a tabela de produtos no DbContext (exemplo de projeto real).', linguagem: 'csharp', ilustrativo: true, codigo: 'public DbSet<[[1]]> Produtos => Set<Produto>();', respostas: [['Produto']], porque: 'O <code>DbSet</code> leva o tipo da classe que a tabela guarda.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'No EF, esta consulta viraria SQL. Com uma lista em memória no lugar do banco, o que aparece?', linguagem: 'csharp', codigo: 'var produtos = new List<(string Nome, decimal Preco)> { ("Café", 12.5m), ("Pão", 1.5m), ("Bolo", 25m) };\nvar consulta = produtos.Where(p => p.Preco < 20).OrderBy(p => p.Nome).Select(p => p.Nome);\nConsole.WriteLine(string.Join(", ", consulta));', opcoes: ['Café, Pão', 'Pão, Café', 'Bolo, Café, Pão', 'Café'], certa: 0, porque: 'Filtra os menores que 20 (Café e Pão) e ordena por nome. No banco, seria <code>SELECT Nome ... WHERE Preco &lt; 20 ORDER BY Nome</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Que SQL o EF gera para <code>db.Produtos.Where(p =&gt; p.Preco &lt; 20).ToList()</code>?', linguagem: 'csharp', opcoes: ['SELECT ... FROM Produtos WHERE Preco < 20', 'DELETE FROM Produtos', 'UPDATE Produtos SET Preco = 20', 'nenhum: o EF não usa SQL'], certa: 0, porque: 'O <code>Where</code> vira <code>WHERE</code>, e o <code>ToList</code> é o momento em que a consulta roda.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Usando a lista como se fosse o DbSet, mostre o valor em estoque (Preço × Quantidade) dos produtos da categoria "bebida". Escreva na linha em branco.', inicial: 'var produtos = new List<Produto>\n{\n    new("Café", "bebida", 12m, 3),\n    new("Pão", "padaria", 1.5m, 10),\n    new("Suco", "bebida", 8m, 2),\n};\n\n\nrecord Produto(string Nome, string Categoria, decimal Preco, int Quantidade);', saida: '52', dicas: ['Filtre com <code>Where(p =&gt; p.Categoria == "bebida")</code>.', 'Some com <code>.Sum(p =&gt; p.Preco * p.Quantidade)</code> e mostre com <code>Console.WriteLine</code>.'], solucao: 'var produtos = new List<Produto>\n{\n    new("Café", "bebida", 12m, 3),\n    new("Pão", "padaria", 1.5m, 10),\n    new("Suco", "bebida", 8m, 2),\n};\nConsole.WriteLine(produtos.Where(p => p.Categoria == "bebida").Sum(p => p.Preco * p.Quantidade));\n\nrecord Produto(string Nome, string Categoria, decimal Preco, int Quantidade);' },
    ],
  },
  {
    id: 'cs-webapi',
    titulo: 'Web API',
    ideia: `<p>Com o <strong>ASP.NET Core</strong>, um projeto C# vira uma API: recebe pedidos HTTP e responde em JSON.</p>
<ul><li>Projeto novo: <code>dotnet new webapi -n MinhaApi</code>.</li><li><strong>Minimal API:</strong> <code>app.MapGet("/tarefas", ...)</code>, <code>MapPost</code>, <code>MapPut</code>, <code>MapDelete</code> ligam rota e verbo a uma função.</li><li>Parâmetros da rota: <code>"/tarefas/{id:int}"</code>; corpo JSON: um parâmetro do tipo da classe.</li><li>Respostas: <code>Results.Ok(x)</code> (200), <code>Results.Created(...)</code> (201), <code>Results.NotFound()</code> (404), <code>Results.BadRequest()</code> (400).</li></ul>
<p>Projetos maiores costumam usar <strong>controllers</strong> (classes com <code>[HttpGet]</code>), com a mesma ideia. O servidor não roda no navegador; a prática aqui simula a lógica de cada rota.</p>`,
    analogia: 'A API é a recepção de um prédio: cada rota é um balcão (GET /tarefas, POST /tarefas), e cada resposta vem com um código (200 deu certo, 404 não encontrei).',
    csIlustrativo: true,
    cs: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var tarefas = new List<Tarefa> { new(1, "Estudar C#", false) };

app.MapGet("/tarefas", () => tarefas);

app.MapGet("/tarefas/{id:int}", (int id) =>
    tarefas.FirstOrDefault(t => t.Id == id) is { } tarefa
        ? Results.Ok(tarefa)
        : Results.NotFound());

app.MapPost("/tarefas", (Tarefa nova) =>
{
    tarefas.Add(nova);
    return Results.Created($"/tarefas/{nova.Id}", nova);
});

app.Run();

record Tarefa(int Id, string Titulo, bool Feita);`,
    diferencas: [
      ['JSON automático', 'o que a função devolve vira JSON; o corpo do pedido vira objeto C# sozinho.'],
      ['{id:int}', 'a rota só combina se o pedaço for número inteiro, e o valor chega no parâmetro <code>id</code>.'],
      ['Results', 'deixa explícito o status de cada caminho: encontrado, criado, não encontrado.'],
    ],
    erros: [
      ['200', 'devolver 200 com corpo vazio quando o item não existe: o certo é 404.'],
      ['🔒', 'expor dados sem conferir login e permissão.'],
      ['✓', 'aceitar o corpo sem validar campos obrigatórios: responda 400 com o motivo.'],
    ],
    exercicios: [
      { tipo: 'ordenar', titulo: 'Ordenar os comandos', enunciado: 'Monte a sequência: criar a API, entrar na pasta e executar.', linguagem: 'terminal', linhas: ['dotnet new webapi -n MinhaApi', 'cd MinhaApi', 'dotnet run'], porque: 'O <code>dotnet run</code> sobe o servidor e mostra o endereço local (como <code>http://localhost:5000</code>).' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual método registra uma rota que responde a GET?', linguagem: 'csharp', opcoes: ['app.MapGet', 'app.MapPost', 'app.Get', 'app.Route'], certa: 0, porque: 'Cada verbo tem o seu: <code>MapGet</code>, <code>MapPost</code>, <code>MapPut</code>, <code>MapDelete</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Um pedido para <code>/tarefas/99</code> e a tarefa não existe. Qual resposta?', linguagem: 'csharp', opcoes: ['Results.NotFound(), status 404', 'Results.Ok(null), status 200', 'uma exceção, status 500', 'Results.Created, status 201'], certa: 0, porque: '404 diz exatamente o que aconteceu: o recurso não existe.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Registre a rota que cria uma tarefa nova (exemplo de projeto real).', linguagem: 'csharp', ilustrativo: true, codigo: 'app.[[1]]("/tarefas", (Tarefa nova) =>\n{\n    tarefas.Add(nova);\n    return Results.Created($"/tarefas/{nova.Id}", nova);\n});', respostas: [['MapPost']], porque: 'Criar é <code>POST</code>, então a rota usa <code>MapPost</code> e responde 201 (Created).' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'Simulando o status de uma rota: o que aparece na tela?', linguagem: 'csharp', codigo: 'int Status(bool existe) => existe ? 200 : 404;\nConsole.WriteLine($"{Status(true)} {Status(false)}");', opcoes: ['200 404', '404 200', '200 200', 'True False'], certa: 0, porque: 'Encontrou: 200 (ok). Não encontrou: 404.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Na rota <code>"/tarefas/{id:int}"</code>, o que o <code>:int</code> faz?', linguagem: 'csharp', opcoes: ['só aceita a rota se o id for número inteiro', 'converte o id em texto', 'limita a 1 tarefa', 'torna o id opcional'], certa: 0, porque: 'É uma restrição de rota: <code>/tarefas/abc</code> nem chega na função.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Simule a rota GET por id: complete <code>Buscar(int id)</code>, que devolve <code>"200 Estudar C#"</code> quando a tarefa existe e <code>"404"</code> quando não.', inicial: 'var tarefas = new List<Tarefa> { new(1, "Estudar C#"), new(2, "Revisar LINQ") };\nConsole.WriteLine(Buscar(1));\nConsole.WriteLine(Buscar(9));\n\nstring Buscar(int id)\n{\n    \n}\n\nrecord Tarefa(int Id, string Titulo);', saida: '200 Estudar C#\n404', dicas: ['<code>var tarefa = tarefas.FirstOrDefault(x =&gt; x.Id == id);</code>', '<code>return tarefa is null ? "404" : $"200 {tarefa.Titulo}";</code>'], solucao: 'var tarefas = new List<Tarefa> { new(1, "Estudar C#"), new(2, "Revisar LINQ") };\nConsole.WriteLine(Buscar(1));\nConsole.WriteLine(Buscar(9));\n\nstring Buscar(int id)\n{\n    var tarefa = tarefas.FirstOrDefault(x => x.Id == id);\n    return tarefa is null ? "404" : $"200 {tarefa.Titulo}";\n}\n\nrecord Tarefa(int Id, string Titulo);' },
    ],
  },
  {
    id: 'cs-di',
    titulo: 'Injeção de dependência',
    ideia: `<p><strong>Injeção de dependência</strong> é uma classe receber o que precisa (as dependências) pelo construtor, em vez de criar com <code>new</code> lá dentro.</p>
<ul><li>A classe depende de uma <strong>interface</strong> (<code>INotificador</code>), não de uma implementação específica.</li><li>Quem monta tudo decide qual implementação entregar: e-mail em produção, uma falsa nos testes.</li><li>No ASP.NET Core, o contêiner faz essa montagem: <code>builder.Services.AddScoped&lt;INotificador, NotificadorEmail&gt;();</code>.</li><li>Tempos de vida: <code>Singleton</code> (uma instância para sempre), <code>Scoped</code> (uma por requisição), <code>Transient</code> (uma nova a cada pedido).</li></ul>`,
    analogia: 'Uma luminária com tomada, em vez de fiada direto na parede: dá para trocar a lâmpada ou ligar em outro lugar sem quebrar a parede. A interface é o formato da tomada.',
    cs: `INotificador notificador = new NotificadorEmail();
var servico = new CadastroService(notificador);
servico.Cadastrar("Ana");

var teste = new CadastroService(new NotificadorFalso());
teste.Cadastrar("Bia");

interface INotificador
{
    void Enviar(string mensagem);
}

class NotificadorEmail : INotificador
{
    public void Enviar(string mensagem) => Console.WriteLine($"[e-mail] {mensagem}");
}

class NotificadorFalso : INotificador
{
    public void Enviar(string mensagem) => Console.WriteLine($"[teste] {mensagem}");
}

class CadastroService(INotificador notificador)
{
    public void Cadastrar(string nome) => notificador.Enviar($"Bem-vinda, {nome}!");
}`,
    diferencas: [
      ['construtor', 'as dependências aparecem na assinatura: só de olhar, dá para saber do que a classe precisa.'],
      ['interface', 'a classe não sabe se fala com e-mail, SMS ou um falso de teste, e não precisa saber.'],
      ['contêiner', 'no ASP.NET Core, o <code>builder.Services</code> cria e entrega as instâncias sozinho.'],
    ],
    erros: [
      ['new', 'criar a dependência com <code>new</code> dentro da classe: fica impossível trocar nos testes.'],
      ['⏳', 'registrar como Singleton algo que guarda dados de uma requisição (como o DbContext).'],
      ['∞', 'duas classes que dependem uma da outra: o contêiner não consegue montar.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var s = new Saudacao(new Formal());\nConsole.WriteLine(s.Ola("Ana"));\n\ninterface IEstilo { string Formatar(string n); }\nclass Formal : IEstilo { public string Formatar(string n) => $"Prezada {n}"; }\nclass Saudacao(IEstilo estilo) { public string Ola(string n) => estilo.Formatar(n); }', opcoes: ['Prezada Ana', 'Ana', 'Oi, Ana', 'dá erro'], certa: 0, porque: 'A <code>Saudacao</code> usa o estilo que recebeu. Entregando outro <code>IEstilo</code>, o texto muda sem mexer nela.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a ideia central da injeção de dependência?', linguagem: 'csharp', opcoes: ['a classe recebe o que precisa pelo construtor, em vez de criar com new lá dentro', 'toda classe deve ser static', 'usar herança em tudo', 'guardar tudo em variáveis globais'], certa: 0, porque: 'Quem usa a classe decide as peças; a classe só declara do que precisa.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Por que <code>CadastroService</code> depende de <code>INotificador</code>, e não de <code>NotificadorEmail</code>?', linguagem: 'csharp', opcoes: ['para trocar a implementação (por uma falsa nos testes, por exemplo) sem mudar a classe', 'porque interfaces são mais rápidas', 'porque classes não podem ser parâmetro', 'não há diferença'], certa: 0, porque: 'Nos testes, o falso só registra a mensagem, e nenhum e-mail de verdade é enviado.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Registre o notificador com uma instância por requisição (exemplo de projeto real).', linguagem: 'csharp', ilustrativo: true, codigo: 'builder.Services.[[1]]<INotificador, NotificadorEmail>();', respostas: [['AddScoped']], porque: '<code>AddScoped</code>: uma instância por requisição HTTP. <code>AddSingleton</code> seria uma só para sempre; <code>AddTransient</code>, uma nova a cada uso.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'No ASP.NET Core, qual tempo de vida cria uma instância por requisição HTTP?', linguagem: 'csharp', opcoes: ['Scoped', 'Singleton', 'Transient', 'Static'], certa: 0, porque: 'Scoped é o padrão para o DbContext e para serviços que usam dados da requisição.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'var s = new Servico("texto");\n\ninterface ILog { }\nclass Servico(ILog log) { }', certa: 0, porque: 'O construtor espera um <code>ILog</code>, e recebeu um texto. O C# mostraria <code>error CS1503: Argument 1: cannot convert from \'string\' to \'ILog\'</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Crie <code>RelogioFixo</code>, que cumpre <code>IRelogio</code> e devolve sempre 9, para testar a saudação da manhã.', inicial: 'var s = new Saudacao(new RelogioFixo());\nConsole.WriteLine(s.Texto());\n\ninterface IRelogio\n{\n    int Hora();\n}\n\nclass Saudacao(IRelogio relogio)\n{\n    public string Texto() => relogio.Hora() < 12 ? "Bom dia" : "Boa tarde";\n}\n', saida: 'Bom dia', dicas: ['<code>class RelogioFixo : IRelogio</code>, no fim do arquivo.', 'Dentro: <code>public int Hora() =&gt; 9;</code>'], solucao: 'var s = new Saudacao(new RelogioFixo());\nConsole.WriteLine(s.Texto());\n\ninterface IRelogio\n{\n    int Hora();\n}\n\nclass Saudacao(IRelogio relogio)\n{\n    public string Texto() => relogio.Hora() < 12 ? "Bom dia" : "Boa tarde";\n}\n\nclass RelogioFixo : IRelogio\n{\n    public int Hora() => 9;\n}' },
    ],
  },
  {
    id: 'cs-solid',
    titulo: 'SOLID',
    ideia: `<p><strong>SOLID</strong> são cinco princípios para um código fácil de mudar:</p>
<ul><li><strong>S</strong>, responsabilidade única: cada classe tem um só motivo para mudar.</li><li><strong>O</strong>, aberto/fechado: dá para acrescentar comportamento novo (uma classe nova) sem editar o que já funciona.</li><li><strong>L</strong>, substituição de Liskov: uma classe filha precisa funcionar em qualquer lugar onde a mãe funciona.</li><li><strong>I</strong>, segregação de interfaces: interfaces pequenas, para ninguém implementar o que não usa.</li><li><strong>D</strong>, inversão de dependência: depender de interfaces, não de classes concretas (é o que a injeção de dependência aplica).</li></ul>`,
    analogia: 'Uma cozinha bem organizada: cada pessoa cuida de uma estação (S), um prato novo entra sem refazer o cardápio (O), qualquer cozinheiro substitui outro na mesma estação (L), ninguém recebe ferramentas que não usa (I) e as receitas pedem "uma panela", não "a panela da marca X" (D).',
    cs: `var calculadora = new CalculadoraFrete(new List<IRegraFrete> { new FreteGratisAcima(200), new FretePadrao(15) });
Console.WriteLine(calculadora.Calcular(250));
Console.WriteLine(calculadora.Calcular(80));

interface IRegraFrete
{
    decimal? Aplicar(decimal valor);
}

class FreteGratisAcima(decimal limite) : IRegraFrete
{
    public decimal? Aplicar(decimal valor) => valor >= limite ? 0 : null;
}

class FretePadrao(decimal preco) : IRegraFrete
{
    public decimal? Aplicar(decimal valor) => preco;
}

class CalculadoraFrete(List<IRegraFrete> regras)
{
    public decimal Calcular(decimal valor) => regras.Select(r => r.Aplicar(valor)).First(f => f is not null)!.Value;
}`,
    diferencas: [
      ['O na prática', 'uma regra de frete nova é uma classe nova na lista; a calculadora não muda.'],
      ['D na prática', 'a calculadora conhece só <code>IRegraFrete</code>, nunca as classes concretas.'],
      ['equilíbrio', 'princípio é guia, não lei: num programa de 30 linhas, cinco interfaces atrapalham mais que ajudam.'],
    ],
    erros: [
      ['if', 'cada regra nova vira mais um <code>if</code> dentro da mesma classe gigante.'],
      ['God', 'uma classe que faz tudo (lê, calcula, grava, envia e-mail).'],
      ['throw', 'uma filha que lança "não suportado" num método da mãe: fere o L.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que diz o S do SOLID (responsabilidade única)?', linguagem: 'csharp', opcoes: ['cada classe deve ter um só motivo para mudar', 'cada classe deve ter um único método', 'só pode existir uma classe por projeto', 'cada método deve ter uma linha'], certa: 0, porque: 'Uma classe que calcula e também envia e-mail muda por dois motivos diferentes: melhor separar.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'No exemplo do frete, o que é preciso para acrescentar uma regra nova?', linguagem: 'csharp', opcoes: ['só criar uma classe que cumpre IRegraFrete e pô-la na lista', 'reescrever a CalculadoraFrete', 'mudar todas as regras existentes', 'criar um if novo dentro de Calcular'], certa: 0, porque: 'É o aberto/fechado: aberto para extensão (classe nova), fechado para modificação (a calculadora fica como está).' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Uma interface <code>IArquivo</code> com Ler, Gravar, Imprimir e EnviarEmail obriga quem só lê a implementar tudo. Qual princípio isso fere?', linguagem: 'csharp', opcoes: ['I: segregação de interfaces', 'O: aberto/fechado', 'L: substituição de Liskov', 'nenhum'], certa: 0, porque: 'Melhor separar em interfaces pequenas: <code>ILeitor</code>, <code>IGravador</code>...' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'As regras são testadas em ordem e vale a primeira que responde. O que aparece?', linguagem: 'csharp', codigo: 'var regras = new List<Func<int, int?>> { v => v > 100 ? 0 : null, v => 10 };\nConsole.WriteLine(regras.Select(r => r(150)).First(x => x is not null));', opcoes: ['0', '10', '150', 'dá erro'], certa: 0, porque: '150 passa de 100, então a primeira regra responde 0 (frete grátis) e as outras nem contam.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'var p = new Pato();\n\nclass Ave\n{\n    public void Voar() { }\n}\n\nclass Pato : Ave\n{\n    public override void Voar() { }\n}', certa: 9, porque: 'O método da mãe não é <code>virtual</code>, então não pode ser substituído. O C# mostraria <code>error CS0506: \'Pato.Voar()\': cannot override inherited member \'Ave.Voar()\' because it is not marked virtual, abstract, or override</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Aplique o D: o relatório depende da interface, não de uma saída concreta.', linguagem: 'csharp', codigo: 'class Relatorio\n{\n    private readonly [[1]] _saida;\n    public Relatorio(ISaida saida) => _saida = saida;\n}\n\ninterface ISaida { }', respostas: [['ISaida']], compila: 'Console.WriteLine("ok");\n{{codigo}}', porque: 'O campo guarda a interface recebida; quem cria o relatório decide se a saída é tela, arquivo ou e-mail.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Crie a regra <code>FreteRegional</code>, que cobra 5 quando o valor passa de 100 (e não responde nos outros casos), sem mexer na calculadora.', inicial: 'var calc = new CalculadoraFrete(new List<IRegraFrete> { new FreteRegional(), new FretePadrao(15) });\nConsole.WriteLine(calc.Calcular(120));\nConsole.WriteLine(calc.Calcular(50));\n\ninterface IRegraFrete\n{\n    decimal? Aplicar(decimal valor);\n}\n\nclass FretePadrao(decimal preco) : IRegraFrete\n{\n    public decimal? Aplicar(decimal valor) => preco;\n}\n\nclass CalculadoraFrete(List<IRegraFrete> regras)\n{\n    public decimal Calcular(decimal valor) => regras.Select(r => r.Aplicar(valor)).First(f => f is not null)!.Value;\n}\n', saida: '5\n15', dicas: ['<code>class FreteRegional : IRegraFrete</code>, com o método <code>public decimal? Aplicar(decimal valor)</code>.', 'Dentro: <code>=&gt; valor &gt; 100 ? 5 : null;</code> (null quer dizer "não é comigo", e a próxima regra responde).'], solucao: 'var calc = new CalculadoraFrete(new List<IRegraFrete> { new FreteRegional(), new FretePadrao(15) });\nConsole.WriteLine(calc.Calcular(120));\nConsole.WriteLine(calc.Calcular(50));\n\ninterface IRegraFrete\n{\n    decimal? Aplicar(decimal valor);\n}\n\nclass FretePadrao(decimal preco) : IRegraFrete\n{\n    public decimal? Aplicar(decimal valor) => preco;\n}\n\nclass CalculadoraFrete(List<IRegraFrete> regras)\n{\n    public decimal Calcular(decimal valor) => regras.Select(r => r.Aplicar(valor)).First(f => f is not null)!.Value;\n}\n\nclass FreteRegional : IRegraFrete\n{\n    public decimal? Aplicar(decimal valor) => valor > 100 ? 5 : null;\n}' },
    ],
  },
];
