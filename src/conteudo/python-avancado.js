export const PYTHON_AVANCADO = [
  {
    id: 'py-generators',
    titulo: 'Generators e decorators',
    ideia: `<p>Um <strong>generator</strong> é uma função com <code>yield</code> no lugar do <code>return</code>: ela entrega um valor, pausa e continua de onde parou no próximo pedido. Os itens são produzidos um por vez, sem guardar todos na memória. A versão curta é a expressão geradora: <code>(n * n for n in range(10))</code>.</p>
<p>Um <strong>decorator</strong> é uma função que recebe outra função e devolve uma versão "embrulhada", com algo a mais antes ou depois (registrar, medir tempo, conferir login). Ele é aplicado com <code>@nome</code> em cima do <code>def</code>.</p>`,
    analogia: 'O generator é uma máquina de café que faz uma xícara por vez, quando você aperta o botão; a lista é fazer 100 xícaras de uma vez. O decorator é o papel de presente: o presente é o mesmo, só ganhou um embrulho.',
    py: `from functools import wraps

def contagem(n):
    while n > 0:
        yield n
        n -= 1

for x in contagem(3):
    print(x)

quadrados = (n * n for n in range(1_000_000))
print(next(quadrados), next(quadrados))

def registrar(funcao):
    @wraps(funcao)
    def envolta(*args, **kwargs):
        print(f"chamando {funcao.__name__}")
        return funcao(*args, **kwargs)
    return envolta

@registrar
def somar(a, b):
    return a + b

print(somar(2, 3))`,
    diferencas: [
      ['yield', 'cada <code>next()</code> roda a função até o próximo <code>yield</code>; quando ela termina, o <code>for</code> para sozinho.'],
      ['uma passada', 'um generator é percorrido uma vez só; para repetir, crie outro.'],
      ['@wraps', 'mantém o nome e a documentação da função original no decorator.'],
    ],
    erros: [
      ['next', 'chamar <code>next()</code> depois do fim: <code>StopIteration</code>.'],
      ['( )', 'no decorator, devolver <code>envolta()</code> (já chamada) em vez de <code>envolta</code>.'],
      ['↻', 'tentar percorrer o mesmo generator duas vezes e receber nada na segunda.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'def pares():\n    yield 2\n    yield 4\n\ng = pares()\nprint(next(g), next(g))', opcoes: ['2 4', '2 2', '4 2', 'dá erro'], certa: 0, porque: 'O primeiro <code>next</code> roda até o primeiro <code>yield</code> (2); o segundo continua dali até o próximo (4).' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela, linha por linha?', linguagem: 'python', codigo: 'def gen():\n    print("início")\n    yield 1\n\ng = gen()\nprint("criado")\nprint(next(g))', opcoes: ['criado, início, 1', 'início, criado, 1', 'criado, 1', 'início, 1'], certa: 0, porque: 'Criar o generator não roda nada. O código de dentro só começa no primeiro <code>next</code>.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'def dobrar(f):\n    def envolta(x):\n        return f(x) * 2\n    return envolta\n\n@dobrar\ndef mais_um(x):\n    return x + 1\n\nprint(mais_um(3))', opcoes: ['8', '4', '7', '6'], certa: 0, porque: '<code>mais_um</code> agora é a versão embrulhada: (3 + 1) × 2 = 8.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'def um():\n    yield 1\n\ng = um()\nnext(g)\nprint(next(g))', certa: 5, porque: 'O generator só tinha um valor, já entregue. O segundo <code>next</code> dá <code>StopIteration</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Transforme a função num generator.', linguagem: 'python', codigo: 'def numeros():\n    for i in range(3):\n        [[1]] i\n\nprint(list(numeros()))', respostas: [['yield']], porque: 'Com <code>yield</code>, cada volta entrega um valor: <code>[0, 1, 2]</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual é a vantagem de um generator sobre uma lista com 1 milhão de itens?', linguagem: 'python', opcoes: ['produz um item por vez, sem guardar todos na memória', 'acessa lista[500] mais rápido', 'aceita mais tipos de dado', 'pode ser percorrido várias vezes'], certa: 0, porque: 'A memória usada fica pequena, não importa quantos itens existam. Bom para arquivos grandes e dados que chegam aos poucos.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva o generator <code>fibonacci(n)</code>, que produz os n primeiros números de Fibonacci: 0, 1, 1, 2, 3, 5...', inicial: 'def fibonacci(n):\n    \n\nprint(list(fibonacci(6)))', testes: [['list(fibonacci(6))', '[0, 1, 1, 2, 3, 5]'], ['list(fibonacci(0))', '[]']], dicas: ['Guarde os dois últimos: <code>a, b = 0, 1</code>, e repita n vezes com <code>for _ in range(n):</code>.', 'Em cada volta: <code>yield a</code> e depois <code>a, b = b, a + b</code>.'], solucao: 'def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint(list(fibonacci(6)))' },
    ],
  },
  {
    id: 'py-asyncio',
    titulo: 'asyncio',
    ideia: `<p>O <code>asyncio</code> é o módulo do Python para código assíncrono:</p>
<ul><li><code>async def</code> cria uma <strong>corrotina</strong>: chamar a função não roda nada, só prepara.</li><li><code>await</code> roda a corrotina e espera o resultado, liberando o programa nesse meio-tempo.</li><li><code>asyncio.gather(a(), b())</code> roda várias juntas e devolve os resultados na mesma ordem.</li><li><code>asyncio.run(main())</code> liga tudo, uma vez, no começo do programa.</li></ul>
<p>Bibliotecas como <code>httpx</code> e <code>aiohttp</code> fazem pedidos HTTP assíncronos: baixar 50 páginas leva o tempo da mais lenta, não a soma de todas.</p>`,
    analogia: 'É um garçom atendendo várias mesas: anota o pedido de uma, entrega na cozinha e, enquanto o prato fica pronto (await), vai atender a próxima mesa.',
    py: `import asyncio
import time

async def baixar(nome, segundos):
    print(f"começou {nome}")
    await asyncio.sleep(segundos)
    print(f"terminou {nome}")
    return len(nome)

async def main():
    inicio = time.perf_counter()
    tamanhos = await asyncio.gather(baixar("fotos", 0.3), baixar("musica", 0.2), baixar("doc", 0.1))
    print(tamanhos)
    print(f"{time.perf_counter() - inicio:.1f} s")

asyncio.run(main())`,
    diferencas: [
      ['corrotina', '<code>baixar("x", 1)</code> sem <code>await</code> só cria o objeto; nada é baixado.'],
      ['gather', 'o tempo total é o da tarefa mais longa (0,3 s), não a soma (0,6 s).'],
      ['asyncio.run', 'é chamado uma vez, fora de qualquer função async; lá dentro, tudo é <code>await</code>.'],
    ],
    erros: [
      ['await', 'esquecer o <code>await</code> e receber um objeto <code>coroutine</code> em vez do resultado.'],
      ['sleep', 'usar <code>time.sleep</code> dentro de corrotina: trava todas as outras.'],
      ['run', 'passar para <code>asyncio.run</code> uma função comum, sem <code>async</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import asyncio\n\nasync def f():\n    return 7\n\nprint(type(f()).__name__)', opcoes: ['coroutine', 'int', '7', 'function'], certa: 0, porque: 'Sem <code>await</code>, chamar uma função async só cria a corrotina. O Python ainda avisa que ela nunca foi esperada.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'Em que ordem os números aparecem?', linguagem: 'python', codigo: 'import asyncio\n\nasync def t(n, s):\n    await asyncio.sleep(s)\n    print(n)\n\nasync def main():\n    await asyncio.gather(t(1, 0.3), t(2, 0.1), t(3, 0.2))\n\nasyncio.run(main())', opcoes: ['2, 3, 1', '1, 2, 3', '3, 2, 1', '1, 3, 2'], certa: 0, porque: 'As três começam juntas e cada uma termina quando a própria espera acaba: 0,1 s (2), 0,2 s (3) e 0,3 s (1).' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'import asyncio\n\ndef main():\n    print("oi")\n\nasyncio.run(main())', certa: 5, porque: '<code>main</code> não é <code>async</code>: <code>main()</code> roda na hora e devolve <code>None</code>, que vai para o <code>asyncio.run</code>. Python mostraria <code>ValueError: a coroutine was expected, got None</code> (no Python 3.14 em diante: <code>TypeError: An asyncio.Future, a coroutine or an awaitable is required</code>).' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Rode as duas corrotinas juntas e pegue os resultados.', linguagem: 'python', codigo: 'import asyncio\n\nasync def a():\n    return 1\n\nasync def b():\n    return 2\n\nasync def main():\n    print(await asyncio.[[1]](a(), b()))\n\nasyncio.run(main())', respostas: [['gather']], porque: '<code>gather</code> roda as corrotinas juntas e devolve <code>[1, 2]</code>, na ordem em que foram passadas.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Dentro de uma função async, por que usar <code>await asyncio.sleep(1)</code> e não <code>time.sleep(1)</code>?', linguagem: 'python', opcoes: ['time.sleep trava o programa inteiro; asyncio.sleep libera para outras tarefas', 'são iguais', 'asyncio.sleep é mais preciso', 'time.sleep não existe dentro de async'], certa: 0, porque: 'O <code>await</code> é o ponto em que outras tarefas podem andar. <code>time.sleep</code> não tem esse ponto.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa assíncrono mínimo.', linguagem: 'python', linhas: ['import asyncio', 'async def main():', '    await asyncio.sleep(0.1)', '    print("pronto")', 'asyncio.run(main())'], porque: 'Importa, define a corrotina principal e, fora dela, liga tudo com <code>asyncio.run</code>.' },
    ],
  },
  {
    id: 'py-testes',
    titulo: 'Testes',
    ideia: `<p>Um <strong>teste automatizado</strong> é um código que confere outro código: chama a função com uma entrada conhecida e compara com o resultado esperado.</p>
<ul><li><code>assert condição, "mensagem"</code>: se a condição for falsa, dá <code>AssertionError</code>.</li><li><strong>pytest</strong> (o mais usado): arquivos <code>test_*.py</code>, funções <code>test_...</code> com <code>assert</code> simples; roda com <code>pytest</code> no terminal.</li><li>Para conferir que um erro acontece: <code>with pytest.raises(ValueError):</code>.</li></ul>
<p>Bons testes cobrem o caso comum e os <strong>casos de borda</strong>: zero, lista vazia, valor máximo, entrada inválida.</p>`,
    analogia: 'Testes são o checklist do piloto antes de decolar: em segundos, conferem tudo o que já funcionou um dia, para ninguém descobrir o problema em pleno voo.',
    py: `def desconto(preco, pct):
    if not 0 <= pct <= 100:
        raise ValueError("percentual inválido")
    return round(preco * (1 - pct / 100), 2)

def test_desconto_normal():
    assert desconto(100, 10) == 90

def test_sem_desconto():
    assert desconto(50, 0) == 50

def test_percentual_invalido():
    try:
        desconto(10, 150)
        assert False, "deveria ter dado erro"
    except ValueError:
        pass

for teste in [test_desconto_normal, test_sem_desconto, test_percentual_invalido]:
    teste()
    print("passou:", teste.__name__)`,
    diferencas: [
      ['pytest', 'descobre sozinho os arquivos <code>test_*.py</code> e as funções <code>test_</code>; mostra o valor recebido e o esperado quando falha.'],
      ['arrange, act, assert', 'cada teste prepara os dados, chama a função e confere o resultado, nessa ordem.'],
      ['um assunto por teste', 'quando falha, o nome do teste já diz o que quebrou.'],
    ],
    erros: [
      ['=', 'escrever <code>assert x = 5</code>: comparação é <code>==</code>.'],
      ['( )', '<code>assert (x == 5, "msg")</code> com parênteses vira uma tupla, que é sempre verdadeira.'],
      ['∅', 'testar só o caso fácil e deixar de fora a entrada vazia ou inválida.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'assert 2 + 2 == 4\nprint("ok")', opcoes: ['ok', 'True', 'nada', 'dá erro'], certa: 0, porque: 'A condição é verdadeira, então o <code>assert</code> não faz nada e o programa segue.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'def dobro(n):\n    return n + 2\n\nassert dobro(3) == 6, "dobro errado"\nprint("passou")', certa: 3, porque: 'O teste pegou um bug: <code>dobro(3)</code> devolveu 5. Python mostraria <code>AssertionError: dobro errado</code>. A correção vai na função: <code>n * 2</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'No pytest, como o arquivo e as funções de teste precisam se chamar?', linguagem: 'python', opcoes: ['test_*.py, com funções começando por test_', 'qualquer nome', 'Teste.py, com funções Teste()', 'spec.py'], certa: 0, porque: 'É a convenção que o pytest usa para encontrar os testes sem configuração.' },
      { tipo: 'ordenar', titulo: 'Ordenar os comandos', enunciado: 'Monte a sequência: instalar o pytest, rodar todos os testes e depois só os que têm "desconto" no nome.', linguagem: 'terminal', linhas: ['pip install pytest', 'pytest', 'pytest -k desconto'], porque: 'Instala uma vez; <code>pytest</code> roda tudo; <code>-k</code> filtra pelo nome.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Confira que o resultado é 10.', linguagem: 'python', codigo: 'def soma(a, b):\n    return a + b\n\n[[1]] soma(4, 6) == 10\nprint("ok")', respostas: [['assert']], porque: '<code>assert</code> para o programa com erro se a condição for falsa.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para a função <code>desconto(preco, pct)</code>, quais testes valem mais a pena?', linguagem: 'python', opcoes: ['casos de borda: 0%, 100% e percentual inválido', 'só o caso de 10%', 'nenhum: a função é simples', 'um teste que só imprime o resultado'], certa: 0, porque: 'Os bugs costumam morar nas bordas. Um teste que só imprime não confere nada.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>validar_cpf_formato(cpf)</code> para passar nos testes: devolve True só para textos no formato <code>000.000.000-00</code>.', inicial: 'import re\n\ndef validar_cpf_formato(cpf):\n    \n\nprint(validar_cpf_formato("123.456.789-00"))', testes: [['validar_cpf_formato("123.456.789-00")', 'True'], ['validar_cpf_formato("12345678900")', 'False'], ['validar_cpf_formato("123.456.789-0")', 'False']], dicas: ['<code>re.fullmatch</code> exige que o texto inteiro combine; <code>\\d{3}</code> são 3 dígitos e <code>\\.</code> é um ponto de verdade.', '<code>return re.fullmatch(r"\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}", cpf) is not None</code>'], solucao: 'import re\n\ndef validar_cpf_formato(cpf):\n    return re.fullmatch(r"\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}", cpf) is not None\n\nprint(validar_cpf_formato("123.456.789-00"))' },
    ],
  },
  {
    id: 'py-apis',
    titulo: 'Consumir APIs',
    ideia: `<p>Num projeto real, o pacote <code>requests</code> (<code>pip install requests</code>) faz os pedidos HTTP:</p>
<ul><li><code>requests.get(url, params={...}, headers={...}, timeout=10)</code>: busca.</li><li><code>requests.post(url, json={...})</code>: envia dados em JSON.</li><li><code>resposta.raise_for_status()</code>: lança erro se o status for 4xx ou 5xx.</li><li><code>resposta.json()</code>: transforma o corpo em dicionário.</li></ul>
<p>Boas práticas: chave da API em variável de ambiente (<code>os.environ</code>), sempre com <code>timeout</code>, e tratar paginação quando a API devolve os dados em partes. O editor do Arcano não acessa a internet, então a prática aqui é com o que vem depois da resposta: ler e organizar o JSON.</p>`,
    analogia: 'Consumir uma API é fazer pedido por aplicativo de entrega: você informa o endereço (URL), o que quer (params), se identifica (headers), confere se o pedido foi aceito (status) e abre a embalagem (JSON).',
    pyIlustrativo: true,
    py: `import os
import requests

URL = "https://api.exemplo.com/v1/clima"
chave = os.environ["CLIMA_CHAVE"]

resposta = requests.get(
    URL,
    params={"cidade": "Recife"},
    headers={"Authorization": f"Bearer {chave}"},
    timeout=10,
)
resposta.raise_for_status()
dados = resposta.json()
print(dados["temperatura"])

novo = requests.post("https://api.exemplo.com/v1/alertas", json={"cidade": "Recife", "max": 35}, timeout=10)
print(novo.status_code)`,
    diferencas: [
      ['params', 'monta a parte <code>?cidade=Recife</code> da URL, com os acentos e espaços já codificados.'],
      ['json=', 'no <code>post</code>, envia o dicionário como JSON e já ajusta o cabeçalho de conteúdo.'],
      ['timeout', 'sem ele, um servidor que não responde trava o programa para sempre.'],
    ],
    erros: [
      ['🔑', 'chave escrita no código e enviada para o GitHub.'],
      ['200', 'usar <code>resposta.json()</code> sem conferir o status.'],
      ['?', 'montar a URL juntando textos à mão e quebrar nos acentos.'],
    ],
    exercicios: [
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Para que serve <code>resposta.raise_for_status()</code>?', linguagem: 'python', opcoes: ['lança erro se o status for 4xx ou 5xx, em vez de seguir com uma resposta de erro', 'converte o corpo para JSON', 'repete o pedido', 'mostra o status na tela'], certa: 0, porque: 'Sem ele, o programa poderia tentar ler um JSON de erro como se fosse o dado esperado.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Onde fica a chave de uma API num projeto?', linguagem: 'python', opcoes: ['numa variável de ambiente (.env), fora do código e do git', 'no código, numa constante', 'no README', 'no nome do arquivo'], certa: 0, porque: 'O código vai para o repositório; a chave não pode ir junto.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from urllib.parse import urlencode\nprint("https://api.com/busca?" + urlencode({"q": "café", "pagina": 2}))', opcoes: ['https://api.com/busca?q=caf%C3%A9&pagina=2', 'https://api.com/busca?q=café&pagina=2', 'https://api.com/busca?q=café,pagina=2', 'dá erro'], certa: 0, porque: 'Os parâmetros são unidos por <code>&amp;</code>, e o "é" é codificado como <code>%C3%A9</code>. É o que o <code>params=</code> do requests faz por baixo.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Envie os dados para criar um usuário (exemplo de projeto real).', linguagem: 'python', ilustrativo: true, codigo: 'import requests\nresposta = requests.[[1]]("https://api.exemplo.com/usuarios", json={"nome": "Ana"}, timeout=10)', respostas: [['post']], porque: 'Criar um recurso novo é <code>POST</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'dados = {"clima": {"temp": 30}}\nprint(dados["temp"])', certa: 1, porque: '"temp" está dentro de "clima". Python mostraria <code>KeyError: \'temp\'</code>. O certo é <code>dados["clima"]["temp"]</code>.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'def tipo(status):\n    return "sucesso" if status < 400 else "erro"\n\nprint(tipo(201), tipo(404))', opcoes: ['sucesso erro', 'erro sucesso', 'sucesso sucesso', 'erro erro'], certa: 0, porque: '201 (criado) é sucesso; 404 (não encontrado) é erro do pedido.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>juntar_paginas(paginas)</code>: recebe a lista de respostas (texto JSON) de uma API paginada, cada uma com "itens", e devolve todos os itens numa lista só.', inicial: 'import json\n\ndef juntar_paginas(paginas):\n    \n\nprint(juntar_paginas([\'{"itens": [1, 2]}\', \'{"itens": [3]}\']))', testes: [["juntar_paginas(['{\"itens\": [1, 2]}', '{\"itens\": [3]}'])", '[1, 2, 3]'], ['juntar_paginas([])', '[]']], dicas: ['Comece com <code>todos = []</code> e percorra as páginas.', 'Para cada texto: <code>todos.extend(json.loads(texto)["itens"])</code>. No fim, <code>return todos</code>.'], solucao: 'import json\n\ndef juntar_paginas(paginas):\n    todos = []\n    for texto in paginas:\n        todos.extend(json.loads(texto)["itens"])\n    return todos\n\nprint(juntar_paginas([\'{"itens": [1, 2]}\', \'{"itens": [3]}\']))' },
    ],
  },
  {
    id: 'py-automacao',
    titulo: 'Automação',
    ideia: `<p>Automação é deixar o Python fazer as tarefas repetitivas: organizar arquivos, renomear em lote, gerar relatórios, preencher planilhas.</p>
<ul><li><code>pathlib.Path</code>: caminhos, <code>iterdir()</code> e <code>glob("*.pdf")</code> para listar, <code>mkdir</code>, <code>rename</code>, <code>read_text</code>/<code>write_text</code>.</li><li><code>shutil</code>: copiar e mover pastas inteiras.</li><li><code>os.environ</code>: configurações e senhas vindas do ambiente.</li><li>Para rodar sozinho todo dia: Agendador de Tarefas (Windows) ou cron (Linux).</li></ul>
<p>Antes de mexer em arquivos de verdade, teste numa cópia e registre o que foi feito.</p>`,
    analogia: 'Automatizar é ensinar o estagiário uma vez, com instruções exatas, e ele repetir sem cansar todos os dias. Ele faz exatamente o que foi escrito, então vale testar antes.',
    py: `from pathlib import Path

pasta = Path("downloads_teste")
pasta.mkdir(exist_ok=True)
for nome in ["foto.jpg", "nota.pdf", "musica.mp3", "selfie.jpg"]:
    (pasta / nome).write_text("x")

for arquivo in list(pasta.iterdir()):
    if arquivo.is_file():
        destino = pasta / arquivo.suffix.lstrip(".")
        destino.mkdir(exist_ok=True)
        arquivo.rename(destino / arquivo.name)

for sub in sorted(pasta.iterdir()):
    print(sub.name, sorted(p.name for p in sub.iterdir()))`,
    diferencas: [
      ['/', 'em <code>Path</code>, a barra junta partes do caminho e funciona igual no Windows e no Linux.'],
      ['suffix e stem', '<code>Path("nota.pdf").suffix</code> é <code>.pdf</code>; <code>.stem</code> é <code>nota</code>.'],
      ['exist_ok=True', 'cria a pasta sem dar erro se ela já existir.'],
    ],
    erros: [
      ['⚠', 'rodar direto nos arquivos reais sem testar: mover e apagar não têm "desfazer".'],
      ['↻', 'mudar a pasta enquanto percorre: liste antes com <code>list(pasta.iterdir())</code>.'],
      ['\\', 'escrever caminhos com barra invertida em texto normal: <code>"C:\\novo"</code> vira quebra de linha no <code>\\n</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from pathlib import Path\np = Path("relatorios") / "2026" / "nov.pdf"\nprint(p.suffix, p.stem)', opcoes: ['.pdf nov', 'pdf nov.pdf', 'nov.pdf 2026', '.pdf relatorios'], certa: 0, porque: '<code>suffix</code> é a extensão com o ponto e <code>stem</code> é o nome sem a extensão.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from pathlib import Path\nprint(Path("fotos/praia.jpg").parent.name)', opcoes: ['fotos', 'praia.jpg', 'praia', '.'], certa: 0, porque: '<code>parent</code> é a pasta que contém o arquivo; <code>.name</code> é o nome dela.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Crie a pasta sem erro se ela já existir.', linguagem: 'python', codigo: 'from pathlib import Path\nPath("saida").mkdir([[1]]=True)\nprint("ok")', respostas: [['exist_ok']], porque: 'Com <code>exist_ok=True</code>, a automação pode rodar todo dia sem quebrar na segunda vez.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'from pathlib import Path\ntexto = Path("nao_existe.txt").read_text()\nprint(texto)', certa: 1, porque: 'O arquivo não existe. Python mostraria <code>FileNotFoundError: [Errno 2] No such file or directory: \'nao_existe.txt\'</code>. Confira antes com <code>.exists()</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Antes de rodar uma automação que move ou apaga arquivos de verdade, o que fazer?', linguagem: 'python', opcoes: ['testar numa cópia ou num modo que só mostra o que faria', 'rodar direto, porque dá para desfazer', 'desligar o antivírus', 'rodar como administrador'], certa: 0, porque: 'Um "modo simulação" que imprime as ações antes de executá-las evita perder arquivos.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa que cria a pasta de logs, grava um arquivo e conta os .txt.', linguagem: 'python', linhas: ['from pathlib import Path', 'pasta = Path("logs")', 'pasta.mkdir(exist_ok=True)', '(pasta / "hoje.txt").write_text("ok")', 'print(len(list(pasta.glob("*.txt"))))'], porque: 'Importa, define o caminho, garante a pasta, grava e só então conta.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>contar_por_extensao(pasta)</code>: devolve um dicionário com quantos arquivos há de cada extensão, sem o ponto. O começo do código cria a pasta de teste.', inicial: 'from pathlib import Path\n\nteste = Path("pasta_teste")\nteste.mkdir(exist_ok=True)\nfor nome in ["a.jpg", "b.jpg", "c.pdf"]:\n    (teste / nome).write_text("x")\n\ndef contar_por_extensao(pasta):\n    \n\nprint(contar_por_extensao("pasta_teste"))', testes: [['sorted(contar_por_extensao("pasta_teste").items())', "[('jpg', 2), ('pdf', 1)]"]], dicas: ['Percorra <code>Path(pasta).iterdir()</code>; a extensão sem ponto é <code>arquivo.suffix.lstrip(".")</code>.', 'Conte com <code>contagem[ext] = contagem.get(ext, 0) + 1</code> e devolva o dicionário.'], solucao: 'from pathlib import Path\n\nteste = Path("pasta_teste")\nteste.mkdir(exist_ok=True)\nfor nome in ["a.jpg", "b.jpg", "c.pdf"]:\n    (teste / nome).write_text("x")\n\ndef contar_por_extensao(pasta):\n    contagem = {}\n    for arquivo in Path(pasta).iterdir():\n        if arquivo.is_file():\n            ext = arquivo.suffix.lstrip(".")\n            contagem[ext] = contagem.get(ext, 0) + 1\n    return contagem\n\nprint(contar_por_extensao("pasta_teste"))' },
    ],
  },
];
