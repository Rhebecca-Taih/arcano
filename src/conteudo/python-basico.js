export const PYTHON_BASICO = [
  {
    id: 'py-print-input',
    titulo: 'print e input',
    ideia: `<p><code>print</code> mostra valores na tela e <code>input</code> lê o que a pessoa digita.</p>
<ul><li><code>print("a", "b")</code> separa os valores com espaço e pula linha no fim.</li><li><code>sep</code> troca o separador: <code>print("a", "b", sep="-")</code> mostra <code>a-b</code>.</li><li><code>end</code> troca o que vem no fim: <code>end=" "</code> continua na mesma linha.</li></ul>
<p><code>input("Pergunta: ")</code> mostra a pergunta, espera a pessoa digitar e devolve <strong>sempre texto</strong>. Para fazer conta, converta: <code>idade = int(input("Idade: "))</code>.</p>`,
    analogia: 'O input é um atendente que anota tudo num papel: mesmo que você diga "vinte", ele entrega o papel escrito "20". Para somar, alguém precisa ler o papel e transformar em número (int).',
    py: `nome = "Ana"
print("Olá,", nome)
print("a", "b", "c", sep="-")
print("sem quebra", end=" ")
print("na mesma linha")
idade = int("20")
print(idade + 1)`,
    diferencas: [
      ['print', 'separa os valores com espaço; <code>sep</code> troca o separador e <code>end</code> troca a quebra de linha do fim.'],
      ['input', 'sempre devolve texto (<code>str</code>), mesmo quando a pessoa digita um número.'],
      ['int() e float()', 'convertem o texto em número antes da conta.'],
    ],
    erros: [
      ['str', 'fazer conta com o que veio do <code>input</code> sem converter: <code>"20" + 1</code> dá erro.'],
      [',', '<code>print("Olá," nome)</code>: faltou a vírgula entre os valores.'],
      ['( )', '<code>print "oi"</code> sem parênteses era do Python 2 e não funciona mais.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print("a", "b", "c", sep="-")', opcoes: ['a b c', 'a-b-c', 'abc', 'a-b-c-'], certa: 1, porque: '<code>sep="-"</code> troca o espaço entre os valores por <code>-</code>. Ele só vai entre os valores, não no fim.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print("oi", end="!")\nprint("tchau")', opcoes: ['oi!tchau', 'oi! tchau', 'oi tchau!', 'oi!, tchau'], certa: 0, porque: '<code>end="!"</code> troca a quebra de linha por <code>!</code>, então o segundo <code>print</code> continua colado na mesma linha.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'A pessoa digita <code>20</code> em <code>idade = input("Idade: ")</code>. Qual é o tipo de <code>idade</code>?', linguagem: 'python', opcoes: ['int', 'str', 'float', 'depende do que foi digitado'], certa: 1, porque: '<code>input</code> devolve sempre texto (<code>str</code>). Para virar número, use <code>int(...)</code> ou <code>float(...)</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Complete para o texto virar número inteiro antes da conta.', linguagem: 'python', codigo: 'texto = "20"\nidade = [[1]](texto)\nprint(idade + 1)', respostas: [['int']], porque: '<code>int("20")</code> transforma o texto em 20, e aí a soma funciona: 21.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'idade = "20"\nproxima = idade + 1\nprint(proxima)', certa: 1, porque: '<code>idade</code> é texto, e texto não soma com número. Python mostraria <code>TypeError: can only concatenate str (not "int") to str</code>. A correção é <code>int(idade) + 1</code>.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa que mostra o dobro de um número que chegou como texto.', linguagem: 'python', linhas: ['texto = "8"', 'numero = int(texto)', 'dobro = numero * 2', 'print(dobro)'], porque: 'Primeiro o texto existe, depois vira número, depois a conta e por fim o resultado na tela.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>saudacao(nome)</code>, que devolve <code>"Olá, Ana!"</code> com o nome recebido.', inicial: 'def saudacao(nome):\n    \n\nprint(saudacao("Ana"))', testes: [['saudacao("Ana")', 'Olá, Ana!'], ['saudacao("Bia")', 'Olá, Bia!']], dicas: ['Junte os textos com <code>+</code> ou use uma f-string.', 'Fica assim: <code>return "Olá, " + nome + "!"</code>.'], solucao: 'def saudacao(nome):\n    return "Olá, " + nome + "!"\n\nprint(saudacao("Ana"))' },
    ],
  },
  {
    id: 'py-fstrings',
    titulo: 'f-strings',
    ideia: `<p>Uma <strong>f-string</strong> é um texto com <code>f</code> antes das aspas. Tudo o que estiver entre <code>{ }</code> é calculado e entra no texto.</p>
<p>Depois de <code>:</code>, dentro das chaves, vem o formato:</p>
<ul><li><code>{nota:.1f}</code>: 1 casa decimal.</li><li><code>{pedido:03d}</code>: completa com zeros até 3 dígitos (<code>007</code>).</li><li><code>{valor:,.2f}</code>: separador de milhar e 2 casas.</li></ul>`,
    analogia: 'Uma f-string é um formulário com campos em branco: o texto fixo já está impresso, e cada { } é um espaço que o Python preenche na hora com o valor atual.',
    py: `nome = "Ana"
nota = 8.456
print(f"{nome} tirou {nota:.1f}")
print(f"Dobro: {nota * 2:.2f}")
print(f"Pedido {7:03d}")
print(f"{1234567.891:,.2f}")`,
    diferencas: [
      ['f antes das aspas', 'sem o <code>f</code>, as chaves aparecem na tela como texto: <code>{nome}</code>.'],
      ['{ }', 'aceita qualquer expressão: conta, chamada de função, item de lista.'],
      [':.2f', 'depois dos dois-pontos vem o formato: <code>.2f</code> são 2 casas decimais, <code>03d</code> completa com zeros, <code>,</code> separa milhar.'],
    ],
    erros: [
      ['f', 'esquecer o <code>f</code>: aparece <code>{nome}</code> literal na tela.'],
      ['.2f', 'esquecer o ponto: <code>:2f</code> é largura mínima, não casas decimais.'],
      ['" "', 'usar as mesmas aspas dentro e fora das chaves: prefira aspas simples dentro, <code>f"{d[\'x\']}"</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print(f"{3.14159:.2f}")', opcoes: ['3.14159', '3.14', '3.1', '3'], certa: 1, porque: '<code>.2f</code> mostra 2 casas decimais, arredondando: 3.14.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'nome = "Ana"\nprint("Oi, {nome}")', opcoes: ['Oi, Ana', 'Oi, {nome}', 'Oi, nome', 'dá erro'], certa: 1, porque: 'Faltou o <code>f</code> antes das aspas. Sem ele, o texto sai do jeito que foi escrito, com as chaves.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print(f"{7:03d}")', opcoes: ['7', '007', '700', '7.000'], certa: 1, porque: '<code>03d</code>: número inteiro com pelo menos 3 dígitos, completando com zeros à esquerda.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Mostre o preço com 2 casas decimais.', linguagem: 'python', codigo: 'preco = 9.5\nprint(f"R$ {preco[[1]]}")', respostas: [[':.2f']], porque: '<code>{preco:.2f}</code> mostra <code>9.50</code>: dois-pontos, ponto, número de casas e <code>f</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'preco = 10\nprint(f"Preço: {precco}")', certa: 1, porque: 'Dentro das chaves está <code>precco</code>, com dois c. Python mostraria <code>NameError: name \'precco\' is not defined</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Com <code>a = 1</code> e <code>b = 2</code>, qual linha mostra <code>Total: 3</code>?', linguagem: 'python', opcoes: ['f"Total: {a + b}"', '"Total: {a + b}"', 'f"Total: a + b"', 'f"Total: {a} + {b}"'], certa: 0, porque: 'A conta precisa estar dentro das chaves e o texto precisa do <code>f</code>. A última mostraria <code>Total: 1 + 2</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>formatar_preco(valor)</code>, que devolve o valor como <code>"R$ 12.50"</code>, sempre com 2 casas.', inicial: 'def formatar_preco(valor):\n    \n\nprint(formatar_preco(12.5))', testes: [['formatar_preco(12.5)', 'R$ 12.50'], ['formatar_preco(3)', 'R$ 3.00'], ['formatar_preco(0.456)', 'R$ 0.46']], dicas: ['Use uma f-string com o formato <code>.2f</code>.', 'Fica assim: <code>return f"R$ {valor:.2f}"</code>.'], solucao: 'def formatar_preco(valor):\n    return f"R$ {valor:.2f}"\n\nprint(formatar_preco(12.5))' },
    ],
  },
  {
    id: 'py-colecoes',
    titulo: 'Listas, tuplas e sets',
    ideia: `<p>Python tem três coleções básicas:</p>
<ul><li><strong>Lista</strong> <code>[1, 2, 3]</code>: em ordem, aceita repetidos e pode mudar (<code>append</code>, <code>remove</code>).</li><li><strong>Tupla</strong> <code>(3, 4)</code>: em ordem, mas não muda depois de criada. Boa para coisas fixas, como um ponto (x, y).</li><li><strong>Set</strong> <code>{"a", "b"}</code>: sem repetidos e sem ordem. Bom para tirar duplicados e conferir se algo existe.</li></ul>
<p>Fatiamento pega um pedaço: <code>lista[1:3]</code> vai da posição 1 até antes da 3.</p>`,
    analogia: 'A lista é uma fila de mercado: entra e sai gente, a ordem importa. A tupla é uma data de nascimento: dia, mês e ano, que não mudam. O set é a lista de convidados: cada nome aparece uma vez só.',
    py: `frutas = ["maçã", "uva"]
frutas.append("pera")
print(frutas[1:])
ponto = (3, 4)
x, y = ponto
print(x + y)
cores = {"azul", "rosa", "azul"}
print(len(cores))
print("rosa" in cores)`,
    diferencas: [
      ['[ ] lista', 'muda à vontade: <code>append</code> põe no fim, <code>remove</code> tira, <code>lista[0] = x</code> troca.'],
      ['( ) tupla', 'não muda; dá para desempacotar: <code>x, y = ponto</code>.'],
      ['{ } set', 'tira repetidos sozinho; <code>in</code> confere se existe, muito rápido.'],
    ],
    erros: [
      ['( )', 'tentar mudar uma tupla: <code>ponto[0] = 5</code> dá erro.'],
      ['{ }', '<code>{}</code> vazio é dicionário, não set; set vazio é <code>set()</code>.'],
      ['[1:3]', 'esquecer que o fim do fatiamento não entra: <code>[1:3]</code> pega as posições 1 e 2.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print(len({1, 2, 2, 3, 3}))', opcoes: ['5', '3', '2', 'dá erro'], certa: 1, porque: 'O set guarda cada valor uma vez só: fica <code>{1, 2, 3}</code>, com 3 itens.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'nums = [10, 20, 30, 40]\nprint(nums[1:3])', opcoes: ['[20, 30]', '[10, 20, 30]', '[20, 30, 40]', '[10, 20]'], certa: 0, porque: 'Começa na posição 1 (20) e para antes da 3: pega 20 e 30.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'a, b = (1, 2)\nprint(b, a)', opcoes: ['1 2', '2 1', '(2, 1)', 'dá erro'], certa: 1, porque: 'A tupla é desempacotada: <code>a</code> recebe 1 e <code>b</code> recebe 2. O print mostra <code>b</code> primeiro.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'ponto = (3, 4)\nponto[0] = 5\nprint(ponto)', certa: 1, porque: 'Tupla não muda depois de criada. Python mostraria <code>TypeError: \'tuple\' object does not support item assignment</code>. Para mudar, use lista: <code>[3, 4]</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Coloque "kiwi" no fim da lista.', linguagem: 'python', codigo: 'frutas = ["uva"]\nfrutas.[[1]]("kiwi")\nprint(frutas)', respostas: [['append']], porque: '<code>append</code> adiciona um item no fim da lista.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para guardar e-mails de cadastro sem repetição, qual coleção combina mais?', linguagem: 'python', opcoes: ['lista', 'tupla', 'set', 'texto'], certa: 2, porque: 'O set ignora repetidos e confere se um e-mail já existe muito rápido com <code>in</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>unicos_ordenados(lista)</code>, que devolve uma lista sem repetidos e em ordem crescente.', inicial: 'def unicos_ordenados(lista):\n    \n\nprint(unicos_ordenados([3, 1, 3, 2]))', testes: [['unicos_ordenados([3, 1, 3, 2])', '[1, 2, 3]'], ['unicos_ordenados([])', '[]'], ['unicos_ordenados(["b", "a", "b"])', "['a', 'b']"]], dicas: ['Um <code>set</code> tira os repetidos; <code>sorted(...)</code> devolve uma lista em ordem.', 'Junte os dois: <code>return sorted(set(lista))</code>.'], solucao: 'def unicos_ordenados(lista):\n    return sorted(set(lista))\n\nprint(unicos_ordenados([3, 1, 3, 2]))' },
    ],
  },
  {
    id: 'py-dicionarios',
    titulo: 'Dicionários',
    ideia: `<p>Um <strong>dicionário</strong> guarda pares <strong>chave → valor</strong>: <code>{"Ana": 20, "Bia": 17}</code>.</p>
<ul><li>Ler: <code>idades["Ana"]</code> (dá erro se a chave não existir).</li><li>Ler com valor padrão: <code>idades.get("Duda", 0)</code>.</li><li>Criar ou trocar: <code>idades["Caio"] = 30</code>.</li><li>Conferir chave: <code>"Ana" in idades</code>.</li><li>Percorrer: <code>for nome, idade in idades.items():</code></li></ul>`,
    analogia: 'É uma agenda de contatos: você procura pelo nome (a chave) e encontra o telefone (o valor). Não existe "o terceiro contato": a busca é sempre pelo nome.',
    py: `idades = {"Ana": 20, "Bia": 17}
idades["Caio"] = 30
print(idades["Ana"])
print(idades.get("Duda", 0))
for nome, idade in idades.items():
    print(nome, idade)`,
    diferencas: [
      ['d[chave]', 'lê o valor; se a chave não existe, dá <code>KeyError</code>.'],
      ['d.get(chave, padrão)', 'lê sem dar erro: devolve o padrão (ou <code>None</code>) quando a chave não existe.'],
      ['.items()', 'entrega chave e valor juntos no <code>for</code>; <code>.keys()</code> só as chaves e <code>.values()</code> só os valores.'],
    ],
    erros: [
      ['Aa', 'as chaves diferenciam maiúscula: <code>"ana"</code> e <code>"Ana"</code> são chaves diferentes.'],
      ['in', '<code>in</code> procura nas chaves, não nos valores.'],
      ['for', '<code>for x in d</code> percorre só as chaves; para os dois, use <code>.items()</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'd = {"a": 1, "b": 2}\nd["a"] = 5\nprint(d)', opcoes: ["{'a': 1, 'b': 2, 'a': 5}", "{'a': 5, 'b': 2}", "{'a': 1, 'b': 2}", 'dá erro'], certa: 1, porque: 'Chave repetida não cria outra: <code>d["a"] = 5</code> troca o valor que já existia.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'estoque = {"maçã": 3}\nprint(estoque.get("uva", 0))', opcoes: ['None', '0', 'dá erro', 'uva'], certa: 1, porque: '"uva" não é chave, então <code>get</code> devolve o padrão informado: 0.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'idades = {"Ana": 20}\nprint(idades["ana"])', certa: 1, porque: 'A chave é "Ana", com A maiúsculo. Python mostraria <code>KeyError: \'ana\'</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Percorra chave e valor ao mesmo tempo.', linguagem: 'python', codigo: 'precos = {"pão": 1.5, "leite": 4.0}\nfor nome, valor in precos.[[1]]():\n    print(nome, valor)', respostas: [['items']], porque: '<code>.items()</code> entrega os pares (chave, valor), que o <code>for</code> separa em <code>nome</code> e <code>valor</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que <code>"Ana" in idades</code> confere?', linguagem: 'python', opcoes: ['se "Ana" é uma das chaves', 'se "Ana" é um dos valores', 'se "Ana" aparece em chaves ou valores', 'nada: dá erro'], certa: 0, porque: 'Em dicionário, <code>in</code> olha só as chaves. Para os valores: <code>"Ana" in idades.values()</code>.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa que conta quantas vezes cada cor aparece.', linguagem: 'python', linhas: ['contagem = {}', 'for cor in ["azul", "rosa", "azul"]:', '    contagem[cor] = contagem.get(cor, 0) + 1', 'print(contagem)'], porque: 'O dicionário começa vazio; para cada cor, pega a contagem atual (0 se ainda não existe) e soma 1; no fim, mostra.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>contar_letras(texto)</code>, que devolve um dicionário com quantas vezes cada letra aparece.', inicial: 'def contar_letras(texto):\n    \n\nprint(contar_letras("aba"))', testes: [['contar_letras("aba")', "{'a': 2, 'b': 1}"], ['contar_letras("")', '{}']], dicas: ['Comece com <code>contagem = {}</code> e percorra o texto com <code>for letra in texto:</code>.', 'Dentro do for: <code>contagem[letra] = contagem.get(letra, 0) + 1</code>. No fim, <code>return contagem</code>.'], solucao: 'def contar_letras(texto):\n    contagem = {}\n    for letra in texto:\n        contagem[letra] = contagem.get(letra, 0) + 1\n    return contagem\n\nprint(contar_letras("aba"))' },
    ],
  },
  {
    id: 'py-import',
    titulo: 'import',
    ideia: `<p>Um <strong>módulo</strong> é um arquivo com funções prontas. O Python já vem com vários (a biblioteca padrão): <code>math</code>, <code>random</code>, <code>datetime</code>, <code>json</code>, <code>os</code>...</p>
<ul><li><code>import math</code> → usa com o nome do módulo: <code>math.sqrt(16)</code>.</li><li><code>from math import sqrt</code> → usa direto: <code>sqrt(16)</code>.</li><li><code>import pandas as pd</code> → dá um apelido.</li></ul>
<p>Pacotes que não vêm com o Python são instalados no terminal com <code>pip install nome</code>. Um arquivo seu também é um módulo: <code>utils.py</code> vira <code>import utils</code>.</p>`,
    analogia: 'Importar é pegar uma ferramenta da caixa só quando precisa: a caixa (biblioteca padrão) já vem com o Python; o pip é a loja onde você compra ferramentas novas.',
    py: `import math
from random import randint
from datetime import date

print(math.sqrt(16))
print(math.pi > 3)
sorteio = randint(1, 6)
print(1 <= sorteio <= 6)
print(date(2026, 1, 31).year)`,
    diferencas: [
      ['import x', 'traz o módulo inteiro; cada uso leva o prefixo: <code>math.floor(2.7)</code>.'],
      ['from x import y', 'traz só o que foi pedido, sem prefixo: <code>floor(2.7)</code>.'],
      ['pip install', 'roda no terminal, não dentro do código, e só é preciso para pacotes de fora.'],
    ],
    erros: [
      ['Aa', 'nome do módulo errado: <code>import maths</code> não existe.'],
      ['pip', 'esquecer de instalar um pacote externo antes de importar.'],
      ['.py', 'dar a um arquivo seu o nome de um módulo (<code>random.py</code>): o import passa a pegar o seu arquivo.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import math\nprint(math.sqrt(25))', opcoes: ['5', '5.0', '25', 'dá erro'], certa: 1, porque: '<code>math.sqrt</code> devolve sempre decimal (<code>float</code>): 5.0.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from math import floor, ceil\nprint(floor(2.7), ceil(2.1))', opcoes: ['2 3', '3 2', '2.7 2.1', '3 3'], certa: 0, porque: '<code>floor</code> arredonda para baixo (2) e <code>ceil</code> para cima (3).' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'import maths\nprint(maths.pi)', certa: 0, porque: 'O módulo se chama <code>math</code>. Python mostraria <code>ModuleNotFoundError: No module named \'maths\'</code> já na linha do import.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Importe só a função <code>sqrt</code>, para usar sem prefixo.', linguagem: 'python', codigo: '[[1]] math import sqrt\nprint(sqrt(9))', respostas: [['from']], porque: '<code>from math import sqrt</code> traz só a função, que passa a ser chamada direto.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para usar um pacote que não vem com o Python, como o <code>requests</code>, o que rodar no terminal?', linguagem: 'python', opcoes: ['import requests', 'pip install requests', 'python requests', 'download requests'], certa: 1, porque: '<code>pip install</code> baixa e instala o pacote. Depois disso, o <code>import requests</code> funciona no código.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que faz <code>import pandas as pd</code>?', linguagem: 'python', opcoes: ['importa o pandas e permite chamá-lo de pd', 'instala o pandas', 'cria uma variável pd vazia', 'importa só uma função chamada pd'], certa: 0, porque: '<code>as</code> dá um apelido ao módulo: <code>pd.read_csv(...)</code> em vez de <code>pandas.read_csv(...)</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>hipotenusa(a, b)</code>, que devolve a raiz quadrada de a² + b².', inicial: 'import math\n\ndef hipotenusa(a, b):\n    \n\nprint(hipotenusa(3, 4))', testes: [['hipotenusa(3, 4)', '5.0'], ['hipotenusa(6, 8)', '10.0']], dicas: ['Ao quadrado em Python é <code>**2</code>; a raiz é <code>math.sqrt(...)</code>.', 'Fica assim: <code>return math.sqrt(a**2 + b**2)</code>.'], solucao: 'import math\n\ndef hipotenusa(a, b):\n    return math.sqrt(a**2 + b**2)\n\nprint(hipotenusa(3, 4))' },
    ],
  },
];
