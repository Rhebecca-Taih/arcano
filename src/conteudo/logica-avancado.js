export const LOGICA_AVANCADO = [
  {
    id: 'big-o',
    titulo: 'Complexidade (Big O)',
    ideia: `<p><strong>Big O</strong> descreve como o trabalho de um algoritmo cresce quando a entrada cresce. Não mede segundos: mede a tendência.</p>
<ul><li><code>O(1)</code>: constante. Acessar <code>lista[5]</code>, procurar chave num dicionário.</li><li><code>O(log n)</code>: corta o problema pela metade a cada passo (busca binária).</li><li><code>O(n)</code>: olha cada item uma vez (busca linear, somar uma lista).</li><li><code>O(n log n)</code>: as boas ordenações (<code>sorted</code>, <code>Array.Sort</code>).</li><li><code>O(n²)</code>: um laço dentro de outro sobre a mesma lista.</li></ul>
<p>Com 1.000 itens, O(n) faz uns 1.000 passos; O(n²) faz 1.000.000. Trocar uma lista por um set ou um dicionário costuma ser a melhoria mais simples.</p>`,
    analogia: 'Procurar um nome numa pilha de papéis soltos é O(n): papel por papel. Numa agenda com abas de A a Z é quase O(1): você vai direto à letra.',
    py: `def contem_lista(lista, alvo):
    passos = 0
    for item in lista:
        passos += 1
        if item == alvo:
            break
    return passos

numeros = list(range(1000))
print(contem_lista(numeros, 999))
conjunto = set(numeros)
print(999 in conjunto)
pares = 0
for a in range(100):
    for b in range(100):
        pares += 1
print(pares)`,
    cs: `var numeros = Enumerable.Range(0, 1000).ToList();
int passos = 0;
foreach (var n in numeros)
{
    passos++;
    if (n == 999) break;
}
Console.WriteLine(passos);
var conjunto = new HashSet<int>(numeros);
Console.WriteLine(conjunto.Contains(999));
int pares = 0;
for (int a = 0; a < 100; a++)
{
    for (int b = 0; b < 100; b++)
    {
        pares++;
    }
}
Console.WriteLine(pares);`,
    diferencas: [
      ['Python', '<code>in</code> numa lista é O(n); <code>in</code> num set ou dicionário é O(1) na média.'],
      ['C#', '<code>List.Contains</code> é O(n); <code>HashSet.Contains</code> e <code>Dictionary.ContainsKey</code> são O(1) na média.'],
    ],
    erros: [
      ['n²', 'procurar numa lista dentro de um laço: vira O(n²) sem perceber.'],
      ['1', 'achar que O(1) é sempre "rápido": é constante, mas a constante pode ser grande.'],
      ['≈', 'otimizar antes de medir: com poucos itens, qualquer solução serve.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a complexidade de procurar um item numa lista olhando um por um?', linguagem: 'python', opcoes: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], certa: 0, porque: 'No pior caso, olha todos os n itens: O(n).' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a complexidade deste trecho?', linguagem: 'python', codigo: 'for a in lista:\n    for b in lista:\n        print(a, b)', opcoes: ['O(n²)', 'O(n)', 'O(2n)', 'O(log n)'], certa: 0, porque: 'Para cada um dos n itens, o laço de dentro roda n vezes: n × n.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'Quantas vezes dá para dividir 8 por 2 até chegar a 1?', linguagem: 'python', codigo: 'n = 8\npassos = 0\nwhile n > 1:\n    n = n // 2\n    passos += 1\nprint(passos)', opcoes: ['3', '8', '4', '2'], certa: 0, porque: '8 → 4 → 2 → 1: 3 passos. É o log₂ de 8, a mesma conta da busca binária: O(log n).' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'int c = 0;\nfor (int i = 0; i < 10; i++)\n{\n    for (int j = 0; j < 10; j++)\n    {\n        c++;\n    }\n}\nConsole.WriteLine(c);', opcoes: ['100', '20', '10', '1000'], certa: 0, porque: 'Laço dentro de laço: 10 × 10 = 100. Com 1.000 itens seriam 1.000.000.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual estrutura responde "este item existe?" em O(1), na média?', linguagem: 'csharp', opcoes: ['set no Python / HashSet no C#', 'lista', 'array ordenado', 'string'], certa: 0, porque: 'Set e HashSet calculam onde o item estaria (hash) e vão direto lá.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Troque a lista por uma estrutura com busca O(1).', linguagem: 'python', codigo: 'proibidos = [[1]](["spam", "golpe"])\nprint("spam" in proibidos)', respostas: [['set']], porque: 'Com <code>set(...)</code>, o <code>in</code> deixa de olhar item por item.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>tem_repetido(lista)</code> em O(n), usando um set dos itens já vistos.', inicial: 'def tem_repetido(lista):\n    \n\nprint(tem_repetido([1, 2, 3, 2]))', testes: [['tem_repetido([1, 2, 3, 2])', 'True'], ['tem_repetido([1, 2, 3])', 'False'], ['tem_repetido([])', 'False']], dicas: ['Comece com <code>vistos = set()</code> e percorra a lista uma vez só.', 'Se <code>x in vistos</code>, devolva True; senão, <code>vistos.add(x)</code>. Depois do laço, devolva False.'], solucao: 'def tem_repetido(lista):\n    vistos = set()\n    for x in lista:\n        if x in vistos:\n            return True\n        vistos.add(x)\n    return False\n\nprint(tem_repetido([1, 2, 3, 2]))' },
    ],
  },
  {
    id: 'arvores-grafos',
    titulo: 'Árvores e grafos',
    ideia: `<p>Um <strong>grafo</strong> é um conjunto de pontos (nós) ligados por conexões (arestas): cidades e estradas, pessoas e amizades, páginas e links. Costuma ser guardado como um dicionário: cada nó aponta para a lista dos vizinhos.</p>
<p>Uma <strong>árvore</strong> é um grafo sem ciclos, com uma raiz no topo. Na <strong>árvore binária de busca</strong>, cada nó tem até dois filhos: os menores à esquerda e os maiores à direita.</p>
<ul><li><strong>Busca em largura (BFS):</strong> visita por camadas, usando uma <strong>fila</strong> (primeiro a entrar, primeiro a sair). Encontra o caminho mais curto.</li><li><strong>Busca em profundidade (DFS):</strong> vai fundo num caminho antes de voltar, usando uma <strong>pilha</strong> ou recursão.</li></ul>`,
    analogia: 'A árvore genealógica é uma árvore: cada pessoa tem pais e filhos, sem voltar ao começo. O mapa do metrô é um grafo: estações ligadas de vários jeitos, com caminhos que se cruzam.',
    py: `grafo = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D"],
    "D": [],
}

def largura(grafo, inicio):
    visitados = [inicio]
    fila = [inicio]
    while fila:
        atual = fila.pop(0)
        for vizinho in grafo[atual]:
            if vizinho not in visitados:
                visitados.append(vizinho)
                fila.append(vizinho)
    return visitados

print(largura(grafo, "A"))

arvore = {"valor": 8, "esq": {"valor": 3, "esq": None, "dir": None}, "dir": {"valor": 10, "esq": None, "dir": None}}

def soma(no):
    if no is None:
        return 0
    return no["valor"] + soma(no["esq"]) + soma(no["dir"])

print(soma(arvore))`,
    cs: `var grafo = new Dictionary<string, List<string>>
{
    ["A"] = new() { "B", "C" },
    ["B"] = new() { "D" },
    ["C"] = new() { "D" },
    ["D"] = new(),
};
Console.WriteLine(string.Join(" ", Largura(grafo, "A")));

var raiz = new No(8, new No(3, null, null), new No(10, null, null));
Console.WriteLine(Soma(raiz));

static List<string> Largura(Dictionary<string, List<string>> grafo, string inicio)
{
    var visitados = new List<string> { inicio };
    var fila = new Queue<string>();
    fila.Enqueue(inicio);
    while (fila.Count > 0)
    {
        var atual = fila.Dequeue();
        foreach (var vizinho in grafo[atual])
        {
            if (!visitados.Contains(vizinho))
            {
                visitados.Add(vizinho);
                fila.Enqueue(vizinho);
            }
        }
    }
    return visitados;
}

static int Soma(No? no) => no is null ? 0 : no.Valor + Soma(no.Esq) + Soma(no.Dir);

record No(int Valor, No? Esq, No? Dir);`,
    diferencas: [
      ['Python', 'fila com <code>collections.deque</code> (ou lista, para exemplos pequenos); pilha com lista (<code>append</code> e <code>pop</code>).'],
      ['C#', 'estruturas prontas: <code>Queue&lt;T&gt;</code> (<code>Enqueue</code>/<code>Dequeue</code>) e <code>Stack&lt;T&gt;</code> (<code>Push</code>/<code>Pop</code>).'],
    ],
    erros: [
      ['↻', 'esquecer de marcar os visitados num grafo com ciclo: a busca roda para sempre.'],
      ['None', 'não tratar o filho vazio (<code>None</code>/<code>null</code>) na recursão da árvore.'],
      ['⇅', 'usar pilha quando queria fila: a ordem de visita muda.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Numa árvore binária de busca, onde ficam os valores menores que o nó?', linguagem: 'python', opcoes: ['à esquerda', 'à direita', 'na raiz', 'em qualquer lado'], certa: 0, porque: 'Menores à esquerda, maiores à direita. É isso que permite buscar descartando metade da árvore a cada passo.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'Em que ordem a busca em largura visita os nós?', linguagem: 'python', codigo: 'grafo = {1: [2, 3], 2: [4], 3: [], 4: []}\nvisitados, fila = [1], [1]\nwhile fila:\n    atual = fila.pop(0)\n    for v in grafo[atual]:\n        if v not in visitados:\n            visitados.append(v)\n            fila.append(v)\nprint(visitados)', opcoes: ['[1, 2, 3, 4]', '[1, 2, 4, 3]', '[4, 3, 2, 1]', '[1, 3, 2, 4]'], certa: 0, porque: 'Por camadas: primeiro o 1, depois os vizinhos dele (2 e 3), depois os vizinhos do 2 (4).' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'var fila = new Queue<string>();\nfila.Enqueue("a");\nfila.Enqueue("b");\nfila.Dequeue();\nConsole.WriteLine(fila.Peek());', opcoes: ['b', 'a', 'ab', 'dá erro'], certa: 0, porque: 'Na fila, sai primeiro quem entrou primeiro: o "a" saiu, e o próximo da vez é o "b".' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a diferença entre fila e pilha?', linguagem: 'csharp', opcoes: ['fila: o primeiro a entrar sai primeiro; pilha: o último a entrar sai primeiro', 'são iguais', 'a pilha só guarda números', 'a fila não tem ordem'], certa: 0, porque: 'Fila é a do banco; pilha é a de pratos: você tira o de cima, que foi o último colocado.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Tire da pilha o último item colocado.', linguagem: 'python', codigo: 'pilha = [1, 2, 3]\ntopo = pilha.[[1]]()\nprint(topo)', respostas: [['pop']], porque: '<code>pop()</code> sem argumento tira e devolve o último item: 3.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Numa <code>Queue&lt;string&gt;</code>, qual é o jeito de pôr "x" no fim da fila?', linguagem: 'python', codigo: 'fila.append("x")', alvo: 'csharp', opcoes: ['fila.Enqueue("x");', 'fila.Append("x");', 'fila.Push("x");', 'fila.Add("x");'], certa: 0, compila: 'var fila = new Queue<string>();\nfila.Enqueue("x");', porque: 'A <code>Queue</code> entra com <code>Enqueue</code> e sai com <code>Dequeue</code>. <code>Push</code> é da <code>Stack</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>altura(no)</code>: a quantidade de níveis da árvore. Cada nó é um dicionário com "esq" e "dir"; nó vazio é <code>None</code> e tem altura 0.', inicial: 'def altura(no):\n    \n\nprint(altura({"esq": {"esq": None, "dir": None}, "dir": None}))', testes: [['altura(None)', '0'], ['altura({"esq": None, "dir": None})', '1'], ['altura({"esq": {"esq": None, "dir": None}, "dir": None})', '2']], dicas: ['Caso base: <code>if no is None: return 0</code>.', 'Passo: <code>return 1 + max(altura(no["esq"]), altura(no["dir"]))</code>.'], solucao: 'def altura(no):\n    if no is None:\n        return 0\n    return 1 + max(altura(no["esq"]), altura(no["dir"]))\n\nprint(altura({"esq": {"esq": None, "dir": None}, "dir": None}))' },
    ],
  },
  {
    id: 'assincrono',
    titulo: 'Assíncrono',
    ideia: `<p>Muitas tarefas passam a maior parte do tempo <strong>esperando</strong>: a resposta de uma API, a leitura de um arquivo, uma consulta ao banco. Código <strong>assíncrono</strong> aproveita essa espera para adiantar outras tarefas, em vez de ficar parado.</p>
<ul><li><code>async</code> marca uma função que pode esperar.</li><li><code>await</code> é o ponto em que ela espera, liberando o programa para fazer outra coisa.</li><li>Para rodar várias ao mesmo tempo e esperar todas: <code>asyncio.gather</code> no Python, <code>Task.WhenAll</code> no C#.</li></ul>
<p>Assíncrono não deixa contas mais rápidas: ajuda quando o tempo é de espera, não de cálculo.</p>`,
    analogia: 'Na cozinha, você põe a água para ferver e, enquanto espera, corta os legumes. Ficar olhando a panela até ferver é o código síncrono.',
    py: `import asyncio

async def preparar(nome, segundos):
    await asyncio.sleep(segundos)
    return f"{nome} pronto"

async def main():
    resultados = await asyncio.gather(
        preparar("café", 0.2),
        preparar("pão", 0.1),
    )
    print(resultados)

asyncio.run(main())`,
    cs: `var resultados = await Task.WhenAll(
    Preparar("café", 200),
    Preparar("pão", 100));
Console.WriteLine(string.Join(", ", resultados));

static async Task<string> Preparar(string nome, int ms)
{
    await Task.Delay(ms);
    return $"{nome} pronto";
}`,
    diferencas: [
      ['Python', '<code>async def</code> e <code>await</code>; o programa começa com <code>asyncio.run(main())</code>; esperar sem travar é <code>await asyncio.sleep(...)</code>.'],
      ['C#', 'o método devolve <code>Task</code> ou <code>Task&lt;T&gt;</code>; o próprio <code>Main</code> pode ser assíncrono; esperar é <code>await Task.Delay(...)</code>.'],
    ],
    erros: [
      ['await', 'esquecer o <code>await</code>: a tarefa é criada, mas o resultado não é esperado.'],
      ['sleep', 'usar <code>time.sleep</code> ou <code>Thread.Sleep</code> dentro de código assíncrono: trava tudo.'],
      ['async', 'usar <code>await</code> numa função que não é <code>async</code>.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Quando o assíncrono ajuda de verdade?', linguagem: 'python', opcoes: ['quando o programa passa tempo esperando internet, disco ou banco', 'em qualquer conta matemática pesada', 'sempre que houver um laço for', 'só em jogos'], certa: 0, porque: 'O ganho vem de aproveitar a espera. Conta pesada ocupa o processador o tempo todo, e não há espera para aproveitar.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'python', codigo: 'import asyncio\n\nasync def tarefa(nome, s):\n    await asyncio.sleep(s)\n    print(nome)\n\nasync def main():\n    await asyncio.gather(tarefa("A", 0.2), tarefa("B", 0.1))\n\nasyncio.run(main())', opcoes: ['B, A', 'A, B', 'A', 'B'], certa: 0, porque: 'As duas começam juntas. B espera menos (0,1 s) e termina primeiro.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'csharp', codigo: 'Console.WriteLine("1");\nvar t = Esperar();\nConsole.WriteLine("2");\nawait t;\nConsole.WriteLine("4");\n\nstatic async Task Esperar()\n{\n    await Task.Delay(50);\n    Console.WriteLine("3");\n}', opcoes: ['1, 2, 3, 4', '1, 3, 2, 4', '1, 2, 4, 3', '1, 4'], certa: 0, porque: '<code>Esperar()</code> começa e, no <code>await Task.Delay</code>, devolve o controle: o "2" aparece. O <code>await t</code> espera o "3", e só depois vem o "4".' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Espere a tarefa terminar e pegue o texto.', linguagem: 'csharp', codigo: 'string texto = [[1]] Buscar();\nConsole.WriteLine(texto);\n\nstatic async Task<string> Buscar()\n{\n    await Task.Delay(10);\n    return "ok";\n}', respostas: [['await']], porque: 'Sem <code>await</code>, <code>Buscar()</code> devolve a tarefa (<code>Task&lt;string&gt;</code>), não o texto.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não roda. Toque na linha com o erro.', linguagem: 'python', codigo: 'import asyncio\n\ndef main():\n    await asyncio.sleep(1)\n\nasyncio.run(main())', certa: 3, porque: '<code>await</code> só pode aparecer dentro de <code>async def</code>. Python mostraria <code>SyntaxError: \'await\' outside async function</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'await asyncio.gather(a(), b())', alvo: 'csharp', opcoes: ['await Task.WhenAll(A(), B());', 'await asyncio.gather(A(), B());', 'Task.WaitAll(A(), B());', 'await Task.WhenAny(A(), B());'], certa: 0, compila: 'await Task.WhenAll(A(), B());\n\nstatic Task A() => Task.CompletedTask;\nstatic Task B() => Task.CompletedTask;', porque: '<code>WhenAll</code> espera todas. <code>WhenAny</code> para na primeira; <code>WaitAll</code> trava a thread enquanto espera.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Complete <code>Dobrar</code>: espere 10 ms com <code>Task.Delay</code> e devolva o dobro do número.', inicial: 'Console.WriteLine(await Dobrar(21));\n\nstatic async Task<int> Dobrar(int n)\n{\n    \n}', saida: '42', dicas: ['Primeiro: <code>await Task.Delay(10);</code>', 'Depois: <code>return n * 2;</code>'], solucao: 'Console.WriteLine(await Dobrar(21));\n\nstatic async Task<int> Dobrar(int n)\n{\n    await Task.Delay(10);\n    return n * 2;\n}' },
    ],
  },
  {
    id: 'apis-json',
    titulo: 'APIs e JSON',
    ideia: `<p>Uma <strong>API</strong> é um jeito de um programa pedir dados ou ações a outro, geralmente pela internet, usando <strong>HTTP</strong>:</p>
<ul><li><strong>Métodos:</strong> <code>GET</code> (buscar), <code>POST</code> (criar), <code>PUT</code>/<code>PATCH</code> (alterar), <code>DELETE</code> (apagar).</li><li><strong>Status da resposta:</strong> 200 (ok), 201 (criado), 400 (pedido inválido), 401 (sem login), 404 (não encontrado), 500 (erro no servidor).</li><li><strong>Corpo:</strong> quase sempre em <strong>JSON</strong>.</li></ul>
<p>No Python, o pacote <code>requests</code> faz o pedido (<code>requests.get(url).json()</code>); no C#, o <code>HttpClient</code> (<code>await cliente.GetFromJsonAsync&lt;T&gt;(url)</code>). O trabalho maior costuma ser ler o JSON que volta.</p>`,
    analogia: 'A API é o garçom: você não entra na cozinha, faz o pedido no formato do cardápio (a requisição) e recebe o prato pronto (a resposta em JSON).',
    py: `import json

resposta = '{"cidade": "São Paulo", "temperatura": 24.5, "dias": [{"dia": "seg", "max": 27}, {"dia": "ter", "max": 22}]}'
dados = json.loads(resposta)
print(dados["cidade"])
print(max(d["max"] for d in dados["dias"]))
pedido = {"produto": "café", "quantidade": 2}
print(json.dumps(pedido, ensure_ascii=False))`,
    cs: `using System.Text.Json;

string resposta = """{"cidade": "Recife", "temperatura": 29.5}""";
var opcoes = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
var clima = JsonSerializer.Deserialize<Clima>(resposta, opcoes)!;
Console.WriteLine(clima.Cidade);
Console.WriteLine(clima.Temperatura);
Console.WriteLine(JsonSerializer.Serialize(new Pedido("livro", 2)));

record Clima(string Cidade, double Temperatura);
record Pedido(string Produto, int Quantidade);`,
    diferencas: [
      ['Python', 'o JSON vira dicionários e listas comuns (<code>json.loads</code>); o acesso é por chave: <code>dados["cidade"]</code>.'],
      ['C#', 'o JSON costuma virar uma classe ou record com os mesmos campos (<code>JsonSerializer.Deserialize&lt;T&gt;</code>), e o compilador confere os tipos.'],
    ],
    erros: [
      ['200', 'ler a resposta sem conferir o status: um 404 também tem corpo.'],
      ['Aa', 'no C#, o JSON vem em minúsculas (<code>cidade</code>) e a propriedade em maiúsculas (<code>Cidade</code>): use <code>PropertyNameCaseInsensitive</code>.'],
      ['🔑', 'deixar chave de API no código: ela vai no <code>.env</code>.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual status HTTP significa "não encontrado"?', linguagem: 'python', opcoes: ['404', '200', '500', '201'], certa: 0, porque: '4xx são erros do pedido (404: o recurso não existe); 5xx são erros do servidor.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para criar um cadastro novo numa API, qual método HTTP é o padrão?', linguagem: 'python', opcoes: ['POST', 'GET', 'DELETE', 'HEAD'], certa: 0, porque: '<code>POST</code> cria; <code>GET</code> só busca, sem alterar nada.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import json\ndados = json.loads(\'{"itens": [{"n": 2}, {"n": 5}]}\')\nprint(dados["itens"][1]["n"])', opcoes: ['5', '2', '{"n": 5}', 'dá erro'], certa: 0, porque: '"itens" é uma lista; a posição 1 é o segundo objeto, e o "n" dele é 5.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'csharp', codigo: 'using System.Text.Json;\n\nvar doc = JsonDocument.Parse("""{"nota": 9}""");\nConsole.WriteLine(doc.RootElement.GetProperty("nota").GetInt32() + 1);', opcoes: ['10', '9', '91', 'dá erro'], certa: 0, porque: '<code>GetInt32()</code> lê o 9 como número inteiro, e a soma dá 10.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o pedido a uma API com o pacote requests (exemplo de projeto real).', linguagem: 'python', ilustrativo: true, linhas: ['import requests', 'resposta = requests.get("https://api.exemplo.com/clima")', 'resposta.raise_for_status()', 'dados = resposta.json()', 'print(dados["temperatura"])'], porque: 'Importa, faz o pedido, confere se o status foi de sucesso (senão lança erro), lê o JSON e usa o dado.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Transforme o texto da resposta em dicionário.', linguagem: 'python', codigo: 'import json\ntexto = \'{"ok": true}\'\ndados = json.[[1]](texto)\nprint(dados["ok"])', respostas: [['loads']], porque: '<code>loads</code> lê um texto JSON e devolve o dicionário.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>nomes_ativos(resposta)</code>: recebe o texto JSON de uma lista de usuários e devolve os nomes de quem tem <code>"ativo": true</code>.', inicial: 'import json\n\ndef nomes_ativos(resposta):\n    \n\nprint(nomes_ativos(\'[{"nome": "Ana", "ativo": true}, {"nome": "Bia", "ativo": false}]\'))', testes: [["nomes_ativos('[{\"nome\": \"Ana\", \"ativo\": true}, {\"nome\": \"Bia\", \"ativo\": false}]')", "['Ana']"], ["nomes_ativos('[]')", '[]']], dicas: ['Primeiro: <code>usuarios = json.loads(resposta)</code>.', 'Depois: <code>return [u["nome"] for u in usuarios if u["ativo"]]</code>.'], solucao: 'import json\n\ndef nomes_ativos(resposta):\n    usuarios = json.loads(resposta)\n    return [u["nome"] for u in usuarios if u["ativo"]]\n\nprint(nomes_ativos(\'[{"nome": "Ana", "ativo": true}, {"nome": "Bia", "ativo": false}]\'))' },
    ],
  },
  {
    id: 'sql',
    titulo: 'SQL',
    ideia: `<p><strong>SQL</strong> é a linguagem dos bancos de dados relacionais (PostgreSQL, SQL Server, MySQL, SQLite). Os dados ficam em <strong>tabelas</strong>, com colunas e linhas.</p>
<ul><li><code>SELECT colunas FROM tabela WHERE condição ORDER BY coluna</code>: buscar.</li><li><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>: criar, alterar e apagar linhas.</li><li><code>GROUP BY</code> com <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>: totais por grupo.</li><li><code>JOIN</code>: junta tabelas pela coluna que as relaciona.</li></ul>
<p>Do Python ou do C#, o SQL é enviado como texto, sempre com <strong>parâmetros</strong> (<code>?</code> ou <code>@nome</code>) no lugar dos valores, nunca colando valores no texto.</p>`,
    analogia: 'Uma tabela é uma planilha com regras. O SQL é o jeito de fazer perguntas a ela: "me mostre o nome de quem tirou mais de 7, do maior para o menor".',
    exemplo: { linguagem: 'sql', codigo: `CREATE TABLE alunos (id INTEGER PRIMARY KEY, nome TEXT, curso TEXT, nota REAL);

INSERT INTO alunos (nome, curso, nota) VALUES
  ('Ana', 'ADS', 9.0),
  ('Bia', 'ADS', 7.5),
  ('Caio', 'SI', 6.0);

SELECT nome, nota FROM alunos WHERE nota >= 7 ORDER BY nota DESC;

SELECT curso, COUNT(*) AS total, AVG(nota) AS media
FROM alunos
GROUP BY curso;

UPDATE alunos SET nota = 8.0 WHERE nome = 'Caio';
DELETE FROM alunos WHERE id = 2;` },
    diferencas: [
      ['WHERE', 'filtra as linhas antes de agrupar; <code>HAVING</code> filtra depois do <code>GROUP BY</code>.'],
      ['JOIN', '<code>FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id</code> junta as linhas relacionadas.'],
      ['Python e C#', '<code>sqlite3</code> já vem com o Python; no C#, <code>Microsoft.Data.Sqlite</code>, Dapper ou Entity Framework. Em todos, valores vão como parâmetro.'],
    ],
    erros: [
      ['∅', '<code>UPDATE</code> ou <code>DELETE</code> sem <code>WHERE</code>: muda ou apaga a tabela inteira.'],
      ["'", 'montar o SQL colando o que a pessoa digitou: abre espaço para SQL injection.'],
      ['NULL', 'comparar com <code>= NULL</code>: o certo é <code>IS NULL</code>.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que esta consulta devolve?', linguagem: 'sql', codigo: 'SELECT nome FROM alunos WHERE nota > 8;', opcoes: ['o nome dos alunos com nota acima de 8', 'todas as colunas dos alunos com nota 8', 'a quantidade de alunos', 'muda as notas para 8'], certa: 0, porque: '<code>SELECT nome</code> escolhe a coluna e <code>WHERE nota &gt; 8</code> filtra as linhas.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte a consulta da média por curso, só com notas preenchidas, em ordem de curso.', linguagem: 'sql', linhas: ['SELECT curso, AVG(nota)', 'FROM alunos', 'WHERE nota IS NOT NULL', 'GROUP BY curso', 'ORDER BY curso;'], porque: 'A ordem das cláusulas é fixa: SELECT, FROM, WHERE, GROUP BY, ORDER BY.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual comando apaga linhas de uma tabela, mantendo a tabela?', linguagem: 'sql', opcoes: ['DELETE', 'DROP', 'REMOVE', 'ERASE'], certa: 0, porque: '<code>DELETE FROM ... WHERE ...</code> apaga linhas; <code>DROP TABLE</code> apaga a tabela inteira, com estrutura e tudo.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que acontece com este comando?', linguagem: 'sql', codigo: 'UPDATE alunos SET nota = 0;', opcoes: ['todas as linhas ficam com nota 0', 'só a primeira linha muda', 'dá erro', 'nada muda'], certa: 0, porque: 'Sem <code>WHERE</code>, o <code>UPDATE</code> vale para todas as linhas. Por isso se escreve o <code>WHERE</code> antes de rodar.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Busque só os alunos do curso ADS.', linguagem: 'sql', codigo: "SELECT nome FROM alunos [[1]] curso = 'ADS';", respostas: [['WHERE', 'where']], porque: '<code>WHERE</code> define a condição que cada linha precisa cumprir.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Por que usar parâmetros (<code>?</code>) em vez de montar o SQL juntando textos?', linguagem: 'python', opcoes: ['para evitar SQL injection: o valor nunca vira comando', 'para o SQL ficar mais curto', 'porque o banco não aceita textos', 'para ordenar os resultados'], certa: 0, porque: 'Se alguém digitar <code>\'; DROP TABLE alunos; --</code>, com parâmetro isso vira só um texto estranho, não um comando.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>media_curso(curso)</code>, que devolve a média das notas do curso com SQL e parâmetro. O banco (em memória) já está criado.', inicial: 'import sqlite3\n\nbanco = sqlite3.connect(":memory:")\nbanco.execute("CREATE TABLE alunos (nome TEXT, curso TEXT, nota REAL)")\nbanco.executemany("INSERT INTO alunos VALUES (?, ?, ?)", [("Ana", "ADS", 9), ("Bia", "ADS", 7), ("Caio", "SI", 6)])\n\ndef media_curso(curso):\n    \n\nprint(media_curso("ADS"))', testes: [['media_curso("ADS")', '8.0'], ['media_curso("SI")', '6.0']], dicas: ['A consulta: <code>"SELECT AVG(nota) FROM alunos WHERE curso = ?"</code>, com <code>(curso,)</code> como parâmetro.', '<code>cursor = banco.execute(consulta, (curso,))</code> e <code>return cursor.fetchone()[0]</code>.'], solucao: 'import sqlite3\n\nbanco = sqlite3.connect(":memory:")\nbanco.execute("CREATE TABLE alunos (nome TEXT, curso TEXT, nota REAL)")\nbanco.executemany("INSERT INTO alunos VALUES (?, ?, ?)", [("Ana", "ADS", 9), ("Bia", "ADS", 7), ("Caio", "SI", 6)])\n\ndef media_curso(curso):\n    cursor = banco.execute("SELECT AVG(nota) FROM alunos WHERE curso = ?", (curso,))\n    return cursor.fetchone()[0]\n\nprint(media_curso("ADS"))' },
    ],
  },
  {
    id: 'git',
    titulo: 'Git',
    ideia: `<p><strong>Git</strong> guarda o histórico de um projeto: cada <strong>commit</strong> é uma foto das mudanças, com uma mensagem que explica o que mudou.</p>
<ul><li><code>git status</code>: o que mudou desde o último commit.</li><li><code>git add</code>: escolhe o que entra no próximo commit (área de preparação).</li><li><code>git commit -m "mensagem"</code>: grava no histórico do seu computador.</li><li><code>git push</code> / <code>git pull</code>: envia para o repositório remoto (GitHub) e traz de lá.</li><li><strong>Branch</strong> (<code>git switch -c nome</code>): uma linha paralela para trabalhar sem mexer na principal; <code>git merge</code> junta de volta.</li></ul>
<p>O arquivo <code>.gitignore</code> lista o que nunca entra no repositório, como o <code>.env</code> e as pastas geradas.</p>`,
    analogia: 'O Git é um álbum de fotos do projeto: o add escolhe quem entra na foto, o commit tira a foto com uma legenda e o push manda o álbum para a nuvem. Uma branch é um álbum paralelo para testar ideias.',
    exemplo: { linguagem: 'terminal', codigo: `git init
git add .
git commit -m "Primeira versão"
git switch -c nova-tela
git add src/tela.js
git commit -m "Nova tela de progresso"
git switch main
git merge nova-tela
git push origin main` },
    diferencas: [
      ['commit e push', 'commit grava no seu computador; push publica no remoto. Dá para fazer vários commits e um push só.'],
      ['branch', 'cada mudança grande em sua branch; a <code>main</code> fica sempre funcionando.'],
      ['pull', 'traz e junta o que outras pessoas enviaram; rode antes de começar a trabalhar.'],
    ],
    erros: [
      ['.env', 'subir senha ou chave: depois que entra no histórico, é preciso trocá-la.'],
      ['msg', 'mensagem vaga como "ajustes": dali a um mês ninguém sabe o que mudou.'],
      ['⚔', 'conflito no merge: duas mudanças na mesma linha, que alguém precisa resolver escolhendo o conteúdo final.'],
    ],
    exercicios: [
      { tipo: 'ordenar', titulo: 'Ordenar os comandos', enunciado: 'Monte o caminho de uma mudança: ver o que mudou, preparar, gravar e enviar.', linguagem: 'terminal', linhas: ['git status', 'git add .', 'git commit -m "Ajusta o menu"', 'git push'], porque: 'status mostra, add prepara, commit grava no seu computador e push envia para o GitHub.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que o <code>git add</code> faz?', linguagem: 'terminal', opcoes: ['coloca as mudanças na área de preparação do próximo commit', 'envia para o GitHub', 'cria um repositório', 'desfaz mudanças'], certa: 0, porque: 'O add escolhe o que vai entrar; quem grava é o commit.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a diferença entre commit e push?', linguagem: 'terminal', opcoes: ['commit grava no histórico do seu computador; push envia para o repositório remoto', 'são a mesma coisa', 'push grava e commit envia', 'commit apaga o histórico'], certa: 0, porque: 'Por isso dá para trabalhar sem internet e enviar tudo depois.' },
      { tipo: 'prever', titulo: 'Prever o resultado', enunciado: 'Depois destes comandos, quantos commits existem no histórico?', linguagem: 'terminal', codigo: 'git init\ngit add .\ngit commit -m "Primeira versão"\ngit add .\ngit commit -m "Corrige o login"', opcoes: ['2', '1', '4', '0'], certa: 0, porque: 'Cada <code>git commit</code> cria um commit; os <code>add</code> só preparam.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Um destes comandos está escrito errado. Toque nele.', linguagem: 'terminal', codigo: 'git add .\ngit comit -m "Ajusta o menu"\ngit push', certa: 1, porque: 'O comando é <code>commit</code>, com dois m. O Git responderia <code>git: \'comit\' is not a git command</code> e sugeriria o certo.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete a opção que leva a mensagem do commit.', linguagem: 'terminal', codigo: 'git commit [[1]] "Corrige o login"', respostas: [['-m']], porque: '<code>-m</code> (message) leva a mensagem entre aspas.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual arquivo diz ao Git o que nunca deve entrar no repositório, como o <code>.env</code>?', linguagem: 'terminal', opcoes: ['.gitignore', '.env', 'README.md', 'package.json'], certa: 0, porque: 'Cada linha do <code>.gitignore</code> é um arquivo ou pasta que o Git ignora.' },
    ],
  },
];
