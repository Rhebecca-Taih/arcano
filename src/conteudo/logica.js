export const LOGICA_BASICO = [
  {
    id: 'algoritmo',
    titulo: 'Algoritmo: pensar passo a passo',
    ideia: `<p>Um <strong>algoritmo</strong> é uma lista de passos, em ordem, para resolver um problema. Todo programa é um algoritmo escrito numa linguagem que o computador entende.</p>
<p>Quase todo programa tem três partes:</p>
<ul><li><strong>Entrada:</strong> o que o programa recebe (duas notas).</li><li><strong>Processamento:</strong> o que ele faz com isso (soma e divide por 2).</li><li><strong>Saída:</strong> o que ele mostra no fim (a média).</li></ul>
<p>Antes de escrever código, escreva os passos em português. Se dá para explicar em passos, dá para programar.</p>`,
    analogia: 'Uma receita de bolo é um algoritmo: ingredientes (entrada), modo de preparo na ordem certa (processamento) e o bolo pronto (saída). Trocar a ordem dos passos estraga o resultado.',
    py: `nota1 = 8
nota2 = 6
media = (nota1 + nota2) / 2
print(media)`,
    cs: `double nota1 = 8;
double nota2 = 6;
double media = (nota1 + nota2) / 2;
Console.WriteLine(media);`,
    diferencas: [
      ['Python', 'escreve direto, linha por linha; <code>print</code> mostra na tela.'],
      ['C#', 'diz o tipo de cada valor (<code>double</code> é número com vírgula), termina cada linha com <code>;</code> e usa <code>Console.WriteLine</code> para mostrar.'],
    ],
    erros: [
      ['↕', 'passos fora de ordem: usar um valor antes de ele existir.'],
      ['Aa', 'nome escrito diferente: <code>media</code> e <code>Media</code> são nomes diferentes para o computador.'],
      ['?', 'pular o rascunho em português e travar no meio do código.'],
    ],
    exercicios: [
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa que calcula o preço com 10% de desconto.', linguagem: 'python', linhas: ['preco = 50', 'desconto = preco * 0.1', 'final = preco - desconto', 'print(final)'], porque: 'Cada linha usa um valor criado na linha de cima: primeiro o preço, depois o desconto (que usa o preço), depois o final (que usa os dois) e, por último, mostrar.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print((8 + 6) / 2)', opcoes: ['7', '7.0', '14', 'dá erro'], certa: 1, porque: 'Em Python, a divisão com <code>/</code> sempre dá número com casa decimal (<code>float</code>): 14 / 2 = <code>7.0</code>.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'E em C#, o que aparece?', linguagem: 'csharp', codigo: 'Console.WriteLine((8 + 6) / 2);', opcoes: ['7', '7.0', '7,0', 'dá erro'], certa: 0, porque: 'Em C#, inteiro dividido por inteiro dá inteiro: <code>14 / 2</code> é <code>7</code>, sem casa decimal. É uma diferença importante entre as duas linguagens.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'nota1 = 8\nnota2 = 6\nmedia = (nota1 + nota2) / 2\nprint(mdia)', certa: 3, porque: '<code>mdia</code> não existe: o nome criado foi <code>media</code>. Python mostraria <code>NameError: name \'mdia\' is not defined</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva a função <code>media(a, b)</code>, que devolve a média dos dois números.', inicial: 'def media(a, b):\n    \n\nprint(media(8, 6))', testes: [['media(8, 6)', '7.0'], ['media(10, 5)', '7.5'], ['media(0, 0)', '0.0']], dicas: ['A média é a soma dividida por 2.', 'Dentro da função, use <code>return</code> com a conta: some <code>a</code> e <code>b</code> entre parênteses e divida por 2.'], solucao: 'def media(a, b):\n    return (a + b) / 2\n\nprint(media(8, 6))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre na tela o triplo de <code>numero</code>.', inicial: 'int numero = 7;\n', saida: '21', dicas: ['Triplo é multiplicar por 3: <code>*</code>.', 'Use <code>Console.WriteLine(...)</code> com a conta dentro dos parênteses.'], solucao: 'int numero = 7;\nConsole.WriteLine(numero * 3);' },
    ],
  },
  {
    id: 'variaveis',
    titulo: 'Variáveis e tipos',
    ideia: `<p>Uma <strong>variável</strong> é um nome que guarda um valor para usar depois. O <code>=</code> significa "guarde isto aqui", não "é igual".</p>
<p>Todo valor tem um <strong>tipo</strong>:</p>
<ul><li><strong>Inteiro</strong> (<code>int</code>): 20, -3</li><li><strong>Decimal</strong> (<code>float</code> no Python, <code>double</code> no C#): 1.65</li><li><strong>Texto</strong> (<code>str</code> / <code>string</code>): "Ana", sempre entre aspas</li><li><strong>Verdadeiro ou falso</strong> (<code>bool</code>): True / False no Python, true / false no C#</li></ul>
<p>O tipo decide o que dá para fazer: somar números soma; "somar" textos cola um no outro.</p>`,
    analogia: 'Uma variável é uma caixa com etiqueta. A etiqueta é o nome; dentro vai o valor. Dá para trocar o que está dentro, mas a etiqueta continua a mesma.',
    py: `nome = "Ana"
idade = 20
altura = 1.65
estuda = True
print(nome, idade)`,
    cs: `string nome = "Ana";
int idade = 20;
double altura = 1.65;
bool estuda = true;
Console.WriteLine($"{nome} {idade}");`,
    diferencas: [
      ['Python', 'descobre o tipo sozinho pelo valor; <code>True</code> e <code>False</code> com letra maiúscula.'],
      ['C#', 'o tipo vem antes do nome (<code>int idade</code>) ou <code>var</code>, que deixa o C# descobrir; <code>true</code> e <code>false</code> com minúscula; depois de criada, a variável não muda de tipo.'],
    ],
    erros: [
      ['" "', 'esquecer as aspas no texto: <code>nome = Ana</code> procura uma variável chamada Ana.'],
      ['+', 'juntar texto com número: <code>"idade: " + 20</code> dá erro no Python.'],
      [';', 'esquecer o <code>;</code> no fim da linha em C#.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'x = 5\nx = x + 2\nprint(x)', opcoes: ['5', '7', '52', 'dá erro'], certa: 1, porque: '<code>x = x + 2</code> pega o valor atual (5), soma 2 e guarda de volta em <code>x</code>: 7.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'E agora, com textos?', linguagem: 'python', codigo: 'print("5" + "2")', opcoes: ['7', '52', '5 + 2', 'dá erro'], certa: 1, porque: 'Entre aspas, 5 e 2 são textos. O <code>+</code> entre textos cola um no outro: <code>"52"</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete com o tipo certo de cada variável em C#.', linguagem: 'csharp', codigo: '[[1]] idade = 20;\n[[2]] nome = "Ana";', respostas: [['int', 'var'], ['string', 'var']], porque: '20 é inteiro: <code>int</code>. "Ana" é texto: <code>string</code>. <code>var</code> também vale nos dois, porque o C# descobre o tipo pelo valor.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não compila. Toque na linha com o erro.', linguagem: 'csharp', codigo: 'int idade = 20;\nstring nome = "Ana"\nConsole.WriteLine(nome);', certa: 1, porque: 'Falta o <code>;</code> no fim da linha 2. O C# mostraria <code>error CS1002: ; expected</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma linha em C#?', linguagem: 'python', codigo: 'ativo = True', alvo: 'csharp', opcoes: ['bool ativo = true;', 'bool ativo = True;', 'string ativo = "true";', 'ativo = true'], certa: 0, porque: 'Em C#: tipo <code>bool</code>, <code>true</code> com minúscula e <code>;</code> no fim. A opção 3 guarda um texto, não um verdadeiro/falso.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>apresentar(nome, idade)</code>, que devolve o texto <code>"Ana tem 20 anos"</code> com os valores recebidos.', inicial: 'def apresentar(nome, idade):\n    \n\nprint(apresentar("Ana", 20))', testes: [['apresentar("Ana", 20)', 'Ana tem 20 anos'], ['apresentar("Bia", 7)', 'Bia tem 7 anos']], dicas: ['Uma f-string junta texto e variáveis: <code>f"..."</code> com as variáveis entre <code>{ }</code>.', 'Fica assim: <code>return f"{nome} tem ... anos"</code>, completando com a idade.'], solucao: 'def apresentar(nome, idade):\n    return f"{nome} tem {idade} anos"\n\nprint(apresentar("Ana", 20))' },
    ],
  },
  {
    id: 'operadores',
    titulo: 'Operadores',
    ideia: `<p>Operadores são os sinais que fazem contas e comparações.</p>
<ul><li><strong>Matemáticos:</strong> <code>+</code> <code>-</code> <code>*</code> (vezes) <code>/</code> (dividir) <code>%</code> (resto da divisão)</li><li><strong>Comparação</strong> (dão verdadeiro ou falso): <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code> <code>==</code> <code>!=</code></li><li><strong>Lógicos</strong> (juntam comparações): <strong>e</strong>, <strong>ou</strong>, <strong>não</strong></li></ul>
<p>O <code>%</code> parece estranho, mas é muito usado: <code>n % 2</code> dá 0 quando o número é par.</p>`,
    analogia: '"Posso entrar se tiver 18 anos E documento": as duas coisas precisam ser verdade. "Pago com cartão OU dinheiro": basta uma.',
    py: `a = 7
b = 2
print(a / b)
print(a // b)
print(a % b)
print(a > b and b > 0)`,
    cs: `int a = 7;
int b = 2;
Console.WriteLine(a / b);
Console.WriteLine(a % b);
Console.WriteLine(a > b && b > 0);`,
    diferencas: [
      ['Python', '<code>/</code> sempre dá decimal (3.5) e <code>//</code> é a divisão inteira (3); lógicos em palavras: <code>and</code>, <code>or</code>, <code>not</code>.'],
      ['C#', '<code>/</code> entre inteiros já é divisão inteira (3); lógicos em símbolos: <code>&amp;&amp;</code> (e), <code>||</code> (ou), <code>!</code> (não).'],
    ],
    erros: [
      ['=', '<code>=</code> guarda valor; <code>==</code> compara.'],
      ['/', 'esperar 3.5 de <code>7 / 2</code> em C#: com dois inteiros, o resultado é 3.'],
      ['&&', 'escrever <code>and</code> em C# ou <code>&amp;&amp;</code> em Python.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print(7 // 2)', opcoes: ['3.5', '3', '4', '1'], certa: 1, porque: '<code>//</code> é a divisão inteira: quantas vezes o 2 cabe inteiro no 7. Resposta: 3 (a parte decimal é descartada).' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'E o resto da divisão?', linguagem: 'python', codigo: 'print(10 % 3)', opcoes: ['3', '1', '0', '3.33'], certa: 1, porque: '10 dividido por 3 dá 3 e sobra 1. O <code>%</code> devolve o que sobra: 1.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'Em C#, o que aparece?', linguagem: 'csharp', codigo: 'Console.WriteLine(7 / 2);', opcoes: ['3.5', '3', '4', '3,5'], certa: 1, porque: '7 e 2 são inteiros, então o C# faz divisão inteira: 3. Para ter 3.5, um dos números precisa ser decimal: <code>7.0 / 2</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Pode votar quem tem 18 anos ou mais e tem título. Complete.', linguagem: 'python', codigo: 'idade = 20\ntem_titulo = True\nif idade >= 18 [[1]] tem_titulo:\n    print("pode votar")', respostas: [['and']], porque: 'As duas condições precisam ser verdadeiras ao mesmo tempo: <code>and</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir C# → Python', enunciado: 'Qual é a mesma condição em Python?', linguagem: 'csharp', codigo: 'if (a > 0 && b > 0)', alvo: 'python', opcoes: ['if a > 0 and b > 0:', 'if a > 0 && b > 0:', 'if (a > 0 and b > 0)', 'if a > 0 or b > 0:'], certa: 0, porque: 'Em Python, <code>&amp;&amp;</code> vira <code>and</code>, sem parênteses obrigatórios e com <code>:</code> no fim. A opção 4 troca o sentido: <code>or</code> é "ou".' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>eh_par(n)</code>: devolve <code>True</code> se o número for par e <code>False</code> se for ímpar.', inicial: 'def eh_par(n):\n    \n\nprint(eh_par(4))', testes: [['eh_par(4)', 'True'], ['eh_par(7)', 'False'], ['eh_par(0)', 'True']], dicas: ['Número par tem resto 0 quando dividido por 2.', 'A comparação já é verdadeiro ou falso: <code>return n % 2 == 0</code> resolve numa linha.'], solucao: 'def eh_par(n):\n    return n % 2 == 0\n\nprint(eh_par(4))' },
    ],
  },
  {
    id: 'condicionais',
    titulo: 'Condicionais (if/else)',
    ideia: `<p>Um programa nem sempre faz a mesma coisa. Às vezes precisa <strong>escolher um caminho</strong>. É para isso que serve a condicional.</p>
<p>A estrutura é sempre a mesma: <strong>se</strong> a condição for verdadeira, faz uma coisa; <strong>senão</strong>, faz outra.</p>
<p>Com mais de dois caminhos, entra o <strong>senão se</strong>: o programa testa as condições de cima para baixo e para na primeira verdadeira.</p>`,
    analogia: 'Sair de casa: se estiver chovendo, leva o guarda-chuva; senão, vai sem. A condição é "está chovendo?", e a resposta só pode ser sim ou não.',
    py: `nota = 7

if nota >= 6:
    print("aprovada")
elif nota >= 4:
    print("recuperação")
else:
    print("reprovada")`,
    cs: `int nota = 7;

if (nota >= 6)
{
    Console.WriteLine("aprovada");
}
else if (nota >= 4)
{
    Console.WriteLine("recuperação");
}
else
{
    Console.WriteLine("reprovada");
}`,
    diferencas: [
      ['Python', 'usa <code>:</code> no fim da linha e a <strong>indentação</strong> (4 espaços) marca o que está dentro do if; <code>elif</code>.'],
      ['C#', 'usa <code>( )</code> em volta da condição e <code>{ }</code> para marcar o bloco; <code>else if</code>.'],
    ],
    erros: [
      ['=', 'usar <code>=</code> (guardar valor) no lugar de <code>==</code> (comparar).'],
      [':', 'esquecer os dois-pontos no fim do <code>if</code> em Python.'],
      ['⇥', 'indentação errada: em Python, a linha fora do recuo fica fora do if.'],
      ['↕', 'ordem das condições: testar <code>nota >= 4</code> antes de <code>nota >= 6</code> faz o 7 cair em "recuperação".'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'idade = 17\nif idade >= 18:\n    print("pode votar")\nelse:\n    print("ainda não")', opcoes: ['pode votar', 'ainda não', 'nada aparece', 'dá erro'], certa: 1, porque: '17 não é maior nem igual a 18, então a condição é falsa e o programa vai para o <code>else</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete para mostrar "aprovada" com nota 6 ou mais.', linguagem: 'python', codigo: 'nota = 7\nif nota [[1]] 6:\n    print("aprovada")', respostas: [['>=']], porque: '"6 ou mais" é maior ou igual: <code>&gt;=</code>. Com só <code>&gt;</code>, a nota 6 ficaria de fora.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não roda. Toque na linha com o erro.', linguagem: 'python', codigo: 'temperatura = 30\nif temperatura > 25\n    print("calor")\nelse:\n    print("agradável")', certa: 1, porque: 'Falta o <code>:</code> no fim do <code>if</code>. Python mostraria <code>SyntaxError: expected \':\'</code>.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa que diz se o número é par ou ímpar.', linguagem: 'python', linhas: ['numero = 4', 'if numero % 2 == 0:', '    print("par")', 'else:', '    print("ímpar")'], porque: 'Primeiro o valor, depois a condição, o que acontece se for verdadeira, o <code>else</code> e o que acontece se for falsa.' },
      { tipo: 'traduzir', titulo: 'Traduzir C# → Python', enunciado: 'Qual é o mesmo código em Python?', linguagem: 'csharp', codigo: 'if (saldo < 0)\n{\n    Console.WriteLine("negativo");\n}', alvo: 'python', opcoes: ['if saldo < 0:\n    print("negativo")', 'if (saldo < 0)\n{\n    print("negativo")\n}', 'if saldo < 0\n    print("negativo")', 'if saldo < 0:\nprint("negativo")'], certa: 0, porque: 'Em Python, sem chaves: <code>:</code> no fim e o bloco recuado. A opção 3 esquece o <code>:</code> e a 4 esquece o recuo.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>situacao(nota)</code>: devolve "aprovada" com 6 ou mais, "recuperação" com 4 ou mais e "reprovada" abaixo disso.', inicial: 'def situacao(nota):\n    \n\nprint(situacao(7))', testes: [['situacao(8)', 'aprovada'], ['situacao(6)', 'aprovada'], ['situacao(5)', 'recuperação'], ['situacao(4)', 'recuperação'], ['situacao(2)', 'reprovada']], dicas: ['São três caminhos: <code>if</code>, <code>elif</code> e <code>else</code>.', 'Teste a condição mais alta primeiro: <code>if nota >= 6:</code>. Dentro da função, use <code>return</code>, não <code>print</code>.'], solucao: 'def situacao(nota):\n    if nota >= 6:\n        return "aprovada"\n    elif nota >= 4:\n        return "recuperação"\n    else:\n        return "reprovada"\n\nprint(situacao(7))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre "calor" se a temperatura passar de 25 e "agradável" se não passar.', inicial: 'int temperatura = 30;\n', saida: 'calor', dicas: ['Em C#, a condição vai entre parênteses: <code>if (temperatura > 25)</code>.', 'Cada caminho entre <code>{ }</code>, com <code>Console.WriteLine("...");</code> dentro; o outro caminho fica no <code>else</code>.'], solucao: 'int temperatura = 30;\nif (temperatura > 25)\n{\n    Console.WriteLine("calor");\n}\nelse\n{\n    Console.WriteLine("agradável");\n}' },
    ],
  },
  {
    id: 'lacos',
    titulo: 'Laços (for e while)',
    ideia: `<p>Um <strong>laço</strong> repete um bloco de código. Existem dois jeitos principais:</p>
<ul><li><strong>for</strong>: quando se sabe quantas vezes repetir ("para cada número de 1 a 10").</li><li><strong>while</strong>: repete <em>enquanto</em> uma condição for verdadeira ("enquanto não acertar").</li></ul>
<p>No Python, <code>range(1, 4)</code> gera 1, 2 e 3: o último número fica de fora.</p>
<p>Cuidado com o <strong>laço infinito</strong>: se a condição do while nunca ficar falsa, o programa nunca para.</p>`,
    analogia: 'for é "dar 10 voltas na quadra": você sabe quantas. while é "correr enquanto tiver fôlego": para quando a condição muda.',
    py: `for i in range(1, 4):
    print(i)

contador = 3
while contador > 0:
    print(contador)
    contador = contador - 1`,
    cs: `for (int i = 1; i < 4; i++)
{
    Console.WriteLine(i);
}

int contador = 3;
while (contador > 0)
{
    Console.WriteLine(contador);
    contador--;
}`,
    diferencas: [
      ['Python', '<code>for i in range(início, fim):</code>, com o fim de fora; o bloco é o que está recuado.'],
      ['C#', '<code>for (início; condição; passo)</code>: <code>int i = 1; i &lt; 4; i++</code>; <code>i++</code> soma 1; o bloco fica entre <code>{ }</code>.'],
    ],
    erros: [
      ['∞', 'while sem mudar a variável da condição: laço infinito.'],
      ['±1', 'errar por um: <code>range(1, 10)</code> vai só até 9.'],
      ['⇥', 'linha do laço sem recuo: ela fica fora e roda uma vez só.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'Quais números aparecem (um por linha)?', linguagem: 'python', codigo: 'for i in range(3):\n    print(i)', opcoes: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '3'], certa: 1, porque: '<code>range(3)</code> começa no 0 e vai até 3 sem incluir o 3: 0, 1, 2.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'soma = 0\nfor n in range(1, 5):\n    soma = soma + n\nprint(soma)', opcoes: ['10', '15', '4', '6'], certa: 0, porque: '<code>range(1, 5)</code> dá 1, 2, 3 e 4. A soma vai acumulando: 1 + 2 + 3 + 4 = 10. O print está fora do laço, então aparece só uma vez.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não roda. Toque na linha com o erro.', linguagem: 'python', codigo: 'for i in range(3):\nprint(i)', certa: 1, porque: 'A linha de dentro do laço precisa de recuo (4 espaços). Python mostraria <code>IndentationError: expected an indented block</code>.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte a contagem regressiva 3, 2, 1 e depois "fim".', linguagem: 'python', linhas: ['n = 3', 'while n > 0:', '    print(n)', '    n = n - 1', 'print("fim")'], porque: 'Mostra o número antes de diminuir; o <code>print("fim")</code> fica fora do laço (sem recuo), para aparecer uma vez só no final.' },
      { tipo: 'traduzir', titulo: 'Traduzir C# → Python', enunciado: 'Qual laço em Python repete as mesmas vezes?', linguagem: 'csharp', codigo: 'for (int i = 0; i < 5; i++)', alvo: 'python', opcoes: ['for i in range(5):', 'for i in range(0, 4):', 'for i in range(1, 5):', 'for i < 5:'], certa: 0, porque: 'De 0 até 4 (cinco voltas) é <code>range(5)</code>. <code>range(0, 4)</code> e <code>range(1, 5)</code> dão só quatro voltas.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>soma_ate(n)</code>, que devolve a soma de 1 até n (com o n incluído).', inicial: 'def soma_ate(n):\n    \n\nprint(soma_ate(3))', testes: [['soma_ate(3)', '6'], ['soma_ate(10)', '55'], ['soma_ate(1)', '1']], dicas: ['Comece com <code>total = 0</code> e some cada número dentro de um <code>for</code>.', 'Para incluir o n, o range precisa ir até <code>n + 1</code>: <code>for i in range(1, n + 1):</code>. No fim, <code>return total</code>.'], solucao: 'def soma_ate(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n    return total\n\nprint(soma_ate(3))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre os números de 1 a 5, um por linha.', inicial: '', saida: '1\n2\n3\n4\n5', dicas: ['Use <code>for (int i = 1; ...; i++)</code>.', 'A condição para chegar até 5 é <code>i &lt;= 5</code>; dentro, <code>Console.WriteLine(i);</code>.'], solucao: 'for (int i = 1; i <= 5; i++)\n{\n    Console.WriteLine(i);\n}' },
    ],
  },
  {
    id: 'funcoes',
    titulo: 'Funções',
    ideia: `<p>Uma <strong>função</strong> é um pedaço de código com nome, que pode ser usado várias vezes. Ela recebe valores (<strong>parâmetros</strong>), faz alguma coisa e pode <strong>devolver</strong> um resultado com <code>return</code>.</p>
<p><code>return</code> e <code>print</code> são coisas diferentes: <code>print</code> só mostra na tela; <code>return</code> entrega o valor para quem chamou a função, que pode guardar, somar, comparar.</p>
<p>Uma função sem <code>return</code> devolve "nada": <code>None</code> no Python.</p>`,
    analogia: 'Uma função é uma máquina de suco: entra fruta (parâmetro), sai suco (return). Dá para usar a mesma máquina com laranja ou com uva.',
    py: `def dobro(n):
    return n * 2

resultado = dobro(5)
print(resultado)`,
    cs: `int Dobro(int n)
{
    return n * 2;
}

int resultado = Dobro(5);
Console.WriteLine(resultado);`,
    diferencas: [
      ['Python', '<code>def nome(parâmetros):</code> e o corpo recuado; não declara tipos.'],
      ['C#', 'o tipo do que volta vem antes do nome (<code>int Dobro</code>), cada parâmetro tem tipo (<code>int n</code>); <code>void</code> quando não devolve nada.'],
    ],
    erros: [
      ['print', 'usar <code>print</code> dentro da função esperando poder usar o resultado depois.'],
      ['()', 'esquecer os parênteses ao chamar: <code>dobro</code> sem <code>(5)</code> não executa a função.'],
      [':', 'esquecer o <code>:</code> no fim do <code>def</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'def f(x):\n    return x + 1\n\nprint(f(f(1)))', opcoes: ['2', '3', '1', 'dá erro'], certa: 1, porque: 'De dentro para fora: <code>f(1)</code> dá 2, e <code>f(2)</code> dá 3.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'def oi():\n    print("oi")\n\nr = oi()\nprint(r)', opcoes: ['oi', 'oi e depois None', 'None', 'dá erro'], certa: 1, porque: 'Chamar <code>oi()</code> mostra "oi". Como não tem <code>return</code>, ela devolve <code>None</code>, que vai para <code>r</code> e aparece no segundo print.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete para a função devolver a área.', linguagem: 'python', codigo: 'def area(base, altura):\n    [[1]] base * altura\n\nprint(area(3, 4))', respostas: [['return']], porque: '<code>return</code> devolve o resultado para quem chamou: assim o <code>print</code> recebe 12.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não roda. Toque na linha com o erro.', linguagem: 'python', codigo: 'def saudacao(nome)\n    return "Oi, " + nome\n\nprint(saudacao("Ana"))', certa: 0, porque: 'Falta o <code>:</code> no fim do <code>def</code>. Python mostraria <code>SyntaxError: expected \':\'</code>.' },
      { tipo: 'traduzir', titulo: 'Traduzir Python → C#', enunciado: 'Qual é a mesma função em C#?', linguagem: 'python', codigo: 'def triplo(n):\n    return n * 3', alvo: 'csharp', opcoes: ['int Triplo(int n)\n{\n    return n * 3;\n}', 'def Triplo(int n) { return n * 3; }', 'int Triplo(n)\n{\n    return n * 3;\n}', 'void Triplo(int n)\n{\n    return n * 3;\n}'], certa: 0, porque: 'Em C#, o tipo de volta (<code>int</code>) vem antes do nome e o parâmetro tem tipo. <code>void</code> é para função que não devolve nada, então não pode ter <code>return n * 3</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>maior(a, b)</code>, que devolve o maior dos dois, sem usar <code>max</code>.', inicial: 'def maior(a, b):\n    \n\nprint(maior(3, 9))', testes: [['maior(3, 9)', '9'], ['maior(10, 2)', '10'], ['maior(5, 5)', '5']], dicas: ['Compare com um <code>if</code>: se <code>a</code> for maior que <code>b</code>, devolva <code>a</code>.', 'No <code>else</code>, devolva <code>b</code>; o empate também cai ali e dá certo.'], solucao: 'def maior(a, b):\n    if a > b:\n        return a\n    else:\n        return b\n\nprint(maior(3, 9))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Escreva a função <code>Quadrado</code> (número vezes ele mesmo) e mostre <code>Quadrado(4)</code>.', inicial: '', saida: '16', dicas: ['A função recebe um <code>int</code> e devolve um <code>int</code>: <code>int Quadrado(int n) { ... }</code>.', 'Dentro: <code>return n * n;</code>. Depois, <code>Console.WriteLine(Quadrado(4));</code>.'], solucao: 'int Quadrado(int n)\n{\n    return n * n;\n}\n\nConsole.WriteLine(Quadrado(4));' },
    ],
  },
  {
    id: 'listas',
    titulo: 'Listas e textos',
    ideia: `<p>Uma <strong>lista</strong> guarda vários valores em ordem, numa variável só. Cada item tem uma posição, o <strong>índice</strong>, que começa no <strong>0</strong>.</p>
<ul><li><code>frutas[0]</code> é o primeiro item; <code>frutas[-1]</code>, no Python, é o último.</li><li><code>len(frutas)</code> diz quantos itens tem.</li><li><code>append</code> coloca um item no fim.</li></ul>
<p>Texto também é uma sequência: dá para pegar letras pelo índice e medir o tamanho.</p>`,
    analogia: 'Uma lista é uma fila numerada a partir do zero: quem está na frente é o número 0. Pedir a posição 5 numa fila de 3 pessoas dá erro.',
    py: `frutas = ["maçã", "banana", "uva"]
print(frutas[0])
frutas.append("kiwi")
print(len(frutas))`,
    cs: `var frutas = new List<string> { "maçã", "banana", "uva" };
Console.WriteLine(frutas[0]);
frutas.Add("kiwi");
Console.WriteLine(frutas.Count);`,
    diferencas: [
      ['Python', 'lista com <code>[ ]</code>, aceita qualquer tipo; <code>append</code>, <code>len()</code>, índice negativo.'],
      ['C#', '<code>List&lt;string&gt;</code> diz o tipo dos itens; <code>Add</code> e <code>.Count</code>; o array (<code>string[]</code>) tem tamanho fixo e usa <code>.Length</code>.'],
    ],
    erros: [
      ['0', 'esquecer que o índice começa no 0: o terceiro item é <code>[2]</code>.'],
      ['[ ]', 'pedir uma posição que não existe: <code>IndexError</code> / <code>ArgumentOutOfRangeException</code>.'],
      ['len', 'usar <code>len</code> em C# ou <code>.Count</code> em Python.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'nums = [10, 20, 30]\nprint(nums[1])', opcoes: ['10', '20', '30', 'dá erro'], certa: 1, porque: 'O índice começa no 0: <code>[0]</code> é 10 e <code>[1]</code> é 20.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'E com índice negativo?', linguagem: 'python', codigo: 'nums = [10, 20, 30]\nprint(nums[-1])', opcoes: ['10', '30', '-1', 'dá erro'], certa: 1, porque: 'No Python, índice negativo conta de trás para frente: <code>[-1]</code> é o último item.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'nome = "python"\nprint(nome.upper())', opcoes: ['python', 'PYTHON', 'Python', 'dá erro'], certa: 1, porque: '<code>upper()</code> devolve o texto todo em maiúsculas.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'cores = ["azul", "rosa"]\nprint(cores[2])', certa: 1, porque: 'A lista tem 2 itens, nas posições 0 e 1. A posição 2 não existe: <code>IndexError: list index out of range</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete para colocar "kiwi" no fim da lista.', linguagem: 'python', codigo: 'frutas = ["maçã", "uva"]\nfrutas.[[1]]("kiwi")\nprint(frutas)', respostas: [['append']], porque: '<code>append</code> coloca o item no fim da lista. Em C#, o equivalente é <code>Add</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>contar_maiores(lista, limite)</code>: devolve quantos itens da lista são maiores que o limite.', inicial: 'def contar_maiores(lista, limite):\n    \n\nprint(contar_maiores([1, 5, 8, 10], 5))', testes: [['contar_maiores([1, 5, 8, 10], 5)', '2'], ['contar_maiores([], 3)', '0'], ['contar_maiores([7, 7], 6)', '2']], dicas: ['Comece com um contador em 0 e passe por cada item com <code>for item in lista:</code>.', 'Dentro do for: <code>if item > limite:</code> soma 1 no contador. No fim, <code>return</code> o contador.'], solucao: 'def contar_maiores(lista, limite):\n    total = 0\n    for item in lista:\n        if item > limite:\n            total = total + 1\n    return total\n\nprint(contar_maiores([1, 5, 8, 10], 5))' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'csharp', enunciado: 'Mostre a soma das notas da lista.', inicial: 'var notas = new List<int> { 7, 8, 9 };\n', saida: '24', dicas: ['Crie <code>int soma = 0;</code> e passe por cada nota com <code>foreach (int nota in notas)</code>.', 'Dentro, <code>soma += nota;</code>. Depois do laço, <code>Console.WriteLine(soma);</code>. (Também existe o atalho <code>notas.Sum()</code>.)'], solucao: 'var notas = new List<int> { 7, 8, 9 };\nint soma = 0;\nforeach (int nota in notas)\n{\n    soma += nota;\n}\nConsole.WriteLine(soma);' },
    ],
  },
];
