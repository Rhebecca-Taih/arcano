export const PYTHON_INTERMEDIARIO = [
  {
    id: 'py-comprehension',
    titulo: 'List comprehension',
    ideia: `<p>Uma <strong>list comprehension</strong> cria uma lista nova a partir de outra, numa linha só:</p>
<p><code>[expressão for item in coleção if condição]</code></p>
<ul><li><code>[n * 2 for n in numeros]</code>: transforma cada item.</li><li><code>[n for n in numeros if n > 0]</code>: filtra.</li><li>O mesmo vale para dicionário (<code>{k: v for ...}</code>) e set (<code>{x for ...}</code>).</li></ul>
<p>Ferramentas que andam junto: <code>enumerate</code> (posição e item), <code>zip</code> (duas listas lado a lado), <code>sum</code>, <code>any</code> e <code>all</code>.</p>`,
    analogia: 'É uma linha de produção: os itens passam pela esteira (for), o controle de qualidade tira alguns (if) e a máquina transforma os que ficam (expressão).',
    py: `numeros = [3, -1, 4, -5, 9]
dobros = [n * 2 for n in numeros]
positivos = [n for n in numeros if n > 0]
print(dobros)
print(positivos)
nomes = ["ana", "bia"]
idades = [20, 17]
print({nome: idade for nome, idade in zip(nomes, idades)})
for i, nome in enumerate(nomes, start=1):
    print(i, nome.title())
print(sum(n for n in numeros if n > 0))`,
    diferencas: [
      ['[ ... ]', 'colchetes geram lista; chaves com <code>k: v</code> geram dicionário; chaves sem dois-pontos geram set.'],
      ['if no fim', 'filtra quais itens entram; <code>x if c else y</code> no começo escolhe o valor de cada item.'],
      ['legibilidade', 'se a linha ficar difícil de ler, um <code>for</code> comum é a melhor escolha.'],
    ],
    erros: [
      ['↕', 'pôr o <code>if</code> de filtro antes do <code>for</code>: <code>[n if n > 0 for n in v]</code> não compila.'],
      ['[ ]', 'esquecer os colchetes e criar um gerador sem querer.'],
      ['≡', 'encadear vários <code>for</code> e <code>if</code> numa linha só até ninguém entender.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'print([n * n for n in range(4)])', opcoes: ['[0, 1, 4, 9]', '[1, 4, 9, 16]', '[0, 2, 4, 6]', '[0, 1, 2, 3]'], certa: 0, porque: '<code>range(4)</code> vai de 0 a 3, e cada um é elevado ao quadrado: 0, 1, 4, 9.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'palavras = ["sol", "lua", "estrela"]\nprint([p for p in palavras if len(p) > 3])', opcoes: ["['estrela']", "['sol', 'lua']", '[7]', '[]'], certa: 0, porque: 'Só entra quem passa no <code>if</code>: apenas "estrela" tem mais de 3 letras.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'for i, letra in enumerate("ab"):\n    print(i, letra)', opcoes: ['0 a, 1 b', '1 a, 2 b', 'a 0, b 1', '0, 1'], certa: 0, porque: '<code>enumerate</code> entrega a posição (começando em 0) e o item: "0 a" e depois "1 b".' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Crie a lista só com os números pares.', linguagem: 'python', codigo: 'numeros = [1, 2, 3, 4]\npares = [n for n in numeros [[1]] n % 2 == 0]\nprint(pares)', respostas: [['if']], porque: 'O filtro vai no fim da comprehension, com <code>if</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código não roda. Toque na linha com o erro.', linguagem: 'python', codigo: 'numeros = [1, -2, 3]\npositivos = [n if n > 0 for n in numeros]\nprint(positivos)', certa: 1, porque: 'Filtro vai depois do <code>for</code>: <code>[n for n in numeros if n > 0]</code>. Um <code>if</code> antes do <code>for</code> precisa de <code>else</code>. Python mostraria <code>SyntaxError</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que <code>{p: len(p) for p in ["oi", "olá"]}</code> cria?', linguagem: 'python', opcoes: ['um dicionário: cada palavra com o seu tamanho', 'uma lista de tamanhos', 'um set de palavras', 'dá erro'], certa: 0, porque: 'Chaves com <code>chave: valor</code> geram dicionário: <code>{\'oi\': 2, \'olá\': 3}</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>nomes_maiusculos(nomes)</code>, que devolve os nomes com mais de 2 letras, em maiúsculas, usando uma comprehension.', inicial: 'def nomes_maiusculos(nomes):\n    \n\nprint(nomes_maiusculos(["ana", "jo", "bia"]))', testes: [['nomes_maiusculos(["ana", "jo", "bia"])', "['ANA', 'BIA']"], ['nomes_maiusculos([])', '[]']], dicas: ['A expressão é <code>n.upper()</code> e o filtro é <code>len(n) &gt; 2</code>.', '<code>return [n.upper() for n in nomes if len(n) &gt; 2]</code>'], solucao: 'def nomes_maiusculos(nomes):\n    return [n.upper() for n in nomes if len(n) > 2]\n\nprint(nomes_maiusculos(["ana", "jo", "bia"]))' },
    ],
  },
  {
    id: 'py-json-csv',
    titulo: 'Arquivos, JSON e CSV',
    ideia: `<p>Dois formatos aparecem em todo lugar:</p>
<ul><li><strong>JSON:</strong> texto com a mesma cara de dicionários e listas. <code>json.dumps(dados)</code> transforma em texto; <code>json.loads(texto)</code> volta para dicionário. Com arquivo: <code>json.dump</code> e <code>json.load</code>.</li><li><strong>CSV:</strong> tabela em texto, uma linha por registro, valores separados por vírgula (ou ponto e vírgula). <code>csv.DictReader</code> entrega cada linha como dicionário, usando o cabeçalho como chaves.</li></ul>
<p><code>pathlib.Path</code> deixa os caminhos mais simples: <code>Path("dados") / "notas.csv"</code>.</p>`,
    analogia: 'JSON é uma ficha de cadastro com campos nomeados; CSV é uma planilha salva como texto. O Python sabe ler e escrever os dois sem instalar nada.',
    py: `import json
import csv

dados = {"nome": "Ana", "notas": [8, 9]}
texto = json.dumps(dados, ensure_ascii=False)
print(texto)
print(json.loads(texto)["notas"][1])

with open("alunos.csv", "w", newline="", encoding="utf-8") as f:
    escritor = csv.writer(f)
    escritor.writerow(["nome", "nota"])
    escritor.writerow(["Ana", 8])
    escritor.writerow(["Bia", 9])

with open("alunos.csv", encoding="utf-8") as f:
    for linha in csv.DictReader(f):
        print(linha["nome"], linha["nota"])`,
    diferencas: [
      ['dumps / loads', 'o <code>s</code> no fim é de "string": trabalham com texto. <code>dump</code> e <code>load</code> trabalham direto com arquivo.'],
      ['DictReader', 'cada linha vira dicionário com as chaves do cabeçalho; os valores chegam sempre como texto.'],
      ['newline=""', 'ao escrever CSV, evita linhas em branco extras no Windows.'],
    ],
    erros: [
      ['" "', 'JSON exige aspas duplas; <code>{\'a\': 1}</code> com aspas simples não é JSON válido.'],
      ['str', 'esquecer que o CSV devolve texto: <code>linha["nota"] + 1</code> dá erro sem <code>int(...)</code>.'],
      [';', 'arquivo brasileiro separado por ponto e vírgula: use <code>csv.reader(f, delimiter=";")</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import json\nprint(json.dumps({"ativo": True, "nota": None}))', opcoes: ['{"ativo": true, "nota": null}', "{'ativo': True, 'nota': None}", '{"ativo": True, "nota": None}', 'dá erro'], certa: 0, porque: 'No JSON, <code>True</code> vira <code>true</code>, <code>None</code> vira <code>null</code> e as aspas são sempre duplas.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import json\ndados = json.loads(\'{"itens": [3, 5]}\')\nprint(sum(dados["itens"]))', opcoes: ['8', '[3, 5]', '35', 'dá erro'], certa: 0, porque: '<code>loads</code> transforma o texto em dicionário; a lista em "itens" soma 8.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'import json\ntexto = "{\'nome\': \'Ana\'}"\ndados = json.loads(texto)\nprint(dados)', certa: 2, porque: 'O texto usa aspas simples, que JSON não aceita. Python mostraria <code>json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes</code> na linha do <code>loads</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Transforme o dicionário em texto JSON.', linguagem: 'python', codigo: 'import json\ntexto = json.[[1]]({"a": 1})\nprint(texto)', respostas: [['dumps']], porque: '<code>dumps</code> (dump string) gera o texto JSON.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Com <code>csv.DictReader</code>, como cada linha do arquivo chega?', linguagem: 'python', opcoes: ['como dicionário, com as chaves do cabeçalho', 'como lista de números', 'como um texto único', 'como tupla'], certa: 0, porque: 'A primeira linha vira as chaves; cada linha seguinte vira <code>{"nome": "Ana", "nota": "8"}</code>, com os valores em texto.' },
      { tipo: 'ordenar', titulo: 'Ordenar as linhas', enunciado: 'Monte o programa que salva um dicionário num arquivo JSON e lê de volta.', linguagem: 'python', linhas: ['import json', 'with open("config.json", "w") as f:', '    json.dump({"tema": "escuro"}, f)', 'with open("config.json") as f:', '    print(json.load(f)["tema"])'], porque: 'Importa, grava com <code>dump</code> e depois abre de novo para ler com <code>load</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>media_csv(texto)</code>: recebe o conteúdo de um CSV com cabeçalho <code>nome,nota</code> e devolve a média das notas.', inicial: 'import csv\nimport io\n\ndef media_csv(texto):\n    leitor = csv.DictReader(io.StringIO(texto))\n    \n\nprint(media_csv("nome,nota\\nAna,8\\nBia,9\\n"))', testes: [['media_csv("nome,nota\\nAna,8\\nBia,9\\n")', '8.5'], ['media_csv("nome,nota\\nCaio,6\\n")', '6.0']], dicas: ['Monte a lista de notas convertidas: <code>[float(l["nota"]) for l in leitor]</code>.', 'Depois: <code>return sum(notas) / len(notas)</code>.'], solucao: 'import csv\nimport io\n\ndef media_csv(texto):\n    leitor = csv.DictReader(io.StringIO(texto))\n    notas = [float(l["nota"]) for l in leitor]\n    return sum(notas) / len(notas)\n\nprint(media_csv("nome,nota\\nAna,8\\nBia,9\\n"))' },
    ],
  },
  {
    id: 'py-classes',
    titulo: 'Classes',
    ideia: `<p>Além do básico (<code>__init__</code>, atributos e métodos), as classes do Python têm recursos que aparecem em todo código profissional:</p>
<ul><li><code>__str__</code>: define o texto que aparece no <code>print(objeto)</code>.</li><li><code>@property</code>: um método lido como atributo (<code>conta.saldo</code>, sem parênteses).</li><li><strong>Herança:</strong> <code>class Gerente(Funcionario)</code> recebe tudo da classe mãe; <code>super()</code> chama a versão da mãe.</li><li><code>@dataclass</code>: gera o <code>__init__</code> e o <code>__repr__</code> sozinho para classes que só guardam dados.</li></ul>`,
    analogia: 'Herança é como receita de família: a filha recebe a receita da mãe inteira e só muda o que quer (mais açúcar), sem reescrever tudo.',
    py: `from dataclasses import dataclass

class Funcionario:
    def __init__(self, nome, salario):
        self.nome = nome
        self.salario = salario

    def bonus(self):
        return self.salario * 0.1

    def __str__(self):
        return f"{self.nome} (R$ {self.salario})"

class Gerente(Funcionario):
    def bonus(self):
        return super().bonus() + 500

@dataclass
class Ponto:
    x: int
    y: int

print(Funcionario("Ana", 3000))
print(Gerente("Bia", 5000).bonus())
print(Ponto(1, 2))`,
    diferencas: [
      ['__str__', 'sem ele, <code>print(obj)</code> mostra algo como <code>&lt;Funcionario object at 0x...&gt;</code>.'],
      ['super()', 'reaproveita o método da classe mãe em vez de copiar o código.'],
      ['@dataclass', 'ideal para "fichas" de dados: menos código e comparação com <code>==</code> pronta.'],
    ],
    erros: [
      ['self', 'esquecer o <code>self</code> como primeiro parâmetro do método.'],
      ['( )', 'chamar uma <code>@property</code> com parênteses: <code>conta.saldo()</code>.'],
      ['super', 'na classe filha, criar <code>__init__</code> e esquecer de chamar <code>super().__init__(...)</code>.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'class Animal:\n    def som(self):\n        return "..."\n\nclass Gato(Animal):\n    def som(self):\n        return "miau"\n\nprint(Gato().som())', opcoes: ['miau', '...', 'None', 'dá erro'], certa: 0, porque: 'O <code>Gato</code> substitui o método <code>som</code> da mãe; vale a versão da classe filha.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'class Livro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\n    def __str__(self):\n        return f"Livro: {self.titulo}"\n\nprint(Livro("Duna"))', opcoes: ['Livro: Duna', 'Duna', '<Livro object>', 'dá erro'], certa: 0, porque: 'O <code>print</code> usa o texto devolvido pelo <code>__str__</code>.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from dataclasses import dataclass\n\n@dataclass\nclass Ponto:\n    x: int\n    y: int\n\nprint(Ponto(1, 2) == Ponto(1, 2))', opcoes: ['True', 'False', 'Ponto(x=1, y=2)', 'dá erro'], certa: 0, porque: 'A <code>@dataclass</code> cria a comparação por valor: dois pontos com os mesmos dados são iguais.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'class Conta:\n    def __init__(self):\n        self.saldo = 0\n\nc = Conta()\nprint(c.salso)', certa: 5, porque: 'O atributo se chama <code>saldo</code>. Python mostraria <code>AttributeError: \'Conta\' object has no attribute \'salso\'</code>.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Reaproveite o bônus da classe mãe.', linguagem: 'python', codigo: 'class Funcionario:\n    def bonus(self):\n        return 100\n\nclass Gerente(Funcionario):\n    def bonus(self):\n        return [[1]]().bonus() + 50\n\nprint(Gerente().bonus())', respostas: [['super']], porque: '<code>super().bonus()</code> chama a versão de <code>Funcionario</code> (100), e o gerente soma 50.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'O que faz <code>@property</code> num método <code>saldo(self)</code>?', linguagem: 'python', opcoes: ['permite ler com conta.saldo, sem parênteses', 'torna o método privado', 'faz o método rodar uma vez só', 'transforma o método em classe'], certa: 0, porque: 'A <code>@property</code> faz o método parecer um atributo. Útil para valores calculados, como saldo a partir das transações.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Complete a classe <code>Quadrado</code>, filha de <code>Retangulo</code>: o construtor recebe só o <code>lado</code>.', inicial: 'class Retangulo:\n    def __init__(self, largura, altura):\n        self.largura = largura\n        self.altura = altura\n\n    def area(self):\n        return self.largura * self.altura\n\nclass Quadrado(Retangulo):\n    def __init__(self, lado):\n        pass\n\nprint(Quadrado(3).area())', testes: [['Quadrado(3).area()', '9'], ['Quadrado(5).largura', '5']], dicas: ['O quadrado é um retângulo com largura e altura iguais.', 'Dentro do <code>__init__</code>: <code>super().__init__(lado, lado)</code>.'], solucao: 'class Retangulo:\n    def __init__(self, largura, altura):\n        self.largura = largura\n        self.altura = altura\n\n    def area(self):\n        return self.largura * self.altura\n\nclass Quadrado(Retangulo):\n    def __init__(self, lado):\n        super().__init__(lado, lado)\n\nprint(Quadrado(3).area())' },
    ],
  },
  {
    id: 'py-datas',
    titulo: 'Datas',
    ideia: `<p>O módulo <code>datetime</code> cuida de datas e horas:</p>
<ul><li><code>date(2026, 11, 16)</code>: só a data; <code>datetime(...)</code>: data e hora; <code>date.today()</code>: hoje.</li><li><code>timedelta(days=7)</code>: um intervalo, que soma e subtrai de datas.</li><li>Data menos data dá um <code>timedelta</code>; <code>.days</code> diz quantos dias.</li><li><code>strftime("%d/%m/%Y")</code>: data → texto no formato escolhido. <code>strptime(texto, "%d/%m/%Y")</code>: texto → data.</li></ul>`,
    analogia: 'A data é um ponto no calendário; o timedelta é a régua que mede a distância entre dois pontos ou anda alguns dias para frente.',
    py: `from datetime import date, datetime, timedelta

entrega = date(2026, 11, 16)
prazo = entrega + timedelta(days=30)
print(prazo)
print(prazo.strftime("%d/%m/%Y"))
print((prazo - entrega).days)
lido = datetime.strptime("25/12/2026", "%d/%m/%Y")
print(lido.month)
print(entrega.weekday())`,
    diferencas: [
      ['date e datetime', '<code>date</code> não tem hora; <code>datetime</code> tem. Misturar os dois numa conta dá erro.'],
      ['%d %m %Y', 'dia, mês e ano com 4 dígitos; <code>%H:%M</code> para hora e minuto.'],
      ['weekday()', 'segunda-feira é 0 e domingo é 6.'],
    ],
    erros: [
      ['%M', '<code>%M</code> é minuto; mês é <code>%m</code>.'],
      ['str', 'comparar uma data com um texto: converta com <code>strptime</code> antes.'],
      ['30', 'somar meses com <code>timedelta(days=30)</code>: nem todo mês tem 30 dias.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from datetime import date, timedelta\nprint(date(2026, 1, 30) + timedelta(days=3))', opcoes: ['2026-02-02', '2026-01-33', '2026-02-01', '02/02/2026'], certa: 0, porque: 'Janeiro tem 31 dias: 30 + 3 cai em 2 de fevereiro. O <code>print</code> de uma data usa o formato ano-mês-dia.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from datetime import date\nprint((date(2026, 3, 1) - date(2026, 2, 1)).days)', opcoes: ['28', '30', '31', '29'], certa: 0, porque: 'Fevereiro de 2026 tem 28 dias: a diferença entre 1/2 e 1/3 é de 28 dias.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'from datetime import date\nprint(date(2026, 7, 4).strftime("%d/%m/%Y"))', opcoes: ['04/07/2026', '07/04/2026', '2026-07-04', '4/7/2026'], certa: 0, porque: '<code>%d</code> é o dia (04), <code>%m</code> o mês (07) e <code>%Y</code> o ano com 4 dígitos.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Transforme o texto em data.', linguagem: 'python', codigo: 'from datetime import datetime\nd = datetime.[[1]]("16/11/2026", "%d/%m/%Y")\nprint(d.year)', respostas: [['strptime']], porque: '<code>strptime</code> (string parse time) lê o texto no formato dado. O inverso é <code>strftime</code>.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'from datetime import datetime\nd = datetime.strptime("2026-11-16", "%d/%m/%Y")\nprint(d)', certa: 1, porque: 'O texto está no formato ano-mês-dia, mas o formato pedido é dia/mês/ano. Python mostraria <code>ValueError: time data \'2026-11-16\' does not match format \'%d/%m/%Y\'</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual código mostra a data como <code>16/11/2026</code>?', linguagem: 'python', opcoes: ['d.strftime("%d/%m/%Y")', 'd.strptime("%d/%m/%Y")', 'str(d)', 'd.format("dd/mm/yyyy")'], certa: 0, porque: '<code>strftime</code> formata a data como texto. <code>str(d)</code> daria <code>2026-11-16</code>.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>dias_ate(inicio, fim)</code>: recebe duas datas em texto no formato <code>dd/mm/aaaa</code> e devolve quantos dias há entre elas.', inicial: 'from datetime import datetime\n\ndef dias_ate(inicio, fim):\n    \n\nprint(dias_ate("01/11/2026", "16/11/2026"))', testes: [['dias_ate("01/11/2026", "16/11/2026")', '15'], ['dias_ate("31/12/2026", "01/01/2027")', '1']], dicas: ['Converta os dois textos com <code>datetime.strptime(texto, "%d/%m/%Y")</code>.', 'Subtraia e pegue os dias: <code>return (b - a).days</code>.'], solucao: 'from datetime import datetime\n\ndef dias_ate(inicio, fim):\n    a = datetime.strptime(inicio, "%d/%m/%Y")\n    b = datetime.strptime(fim, "%d/%m/%Y")\n    return (b - a).days\n\nprint(dias_ate("01/11/2026", "16/11/2026"))' },
    ],
  },
  {
    id: 'py-regex',
    titulo: 'Regex',
    ideia: `<p><strong>Expressão regular</strong> (regex) é um padrão para encontrar texto. O módulo é o <code>re</code>.</p>
<ul><li><code>\\d</code> dígito, <code>\\w</code> letra, número ou sublinhado, <code>\\s</code> espaço, <code>.</code> qualquer caractere.</li><li><code>+</code> um ou mais, <code>*</code> zero ou mais, <code>?</code> opcional, <code>{3}</code> exatamente 3.</li><li><code>( )</code> captura um pedaço para usar depois.</li></ul>
<p>Funções: <code>re.search</code> (primeira ocorrência), <code>re.findall</code> (todas), <code>re.sub</code> (troca), <code>re.fullmatch</code> (o texto inteiro precisa combinar). Escreva o padrão com <code>r"..."</code> para as barras não serem interpretadas pelo Python.</p>`,
    analogia: 'Regex é um molde de recorte: em vez de procurar a palavra exata, você descreve o formato (três números, um hífen, dois números) e o Python recorta tudo o que encaixa.',
    py: `import re

texto = "Pedidos 123 e 4567, CEP 01310-100"
print(re.findall(r"\\d+", texto))
cep = re.search(r"(\\d{5})-(\\d{3})", texto)
print(cep.group(1))
print(re.sub(r"\\d", "#", "senha 2026"))
print(bool(re.fullmatch(r"[\\w.]+@\\w+\\.com", "ana.lima@mail.com")))`,
    diferencas: [
      ['r"..."', 'texto cru: <code>r"\\d"</code> chega ao <code>re</code> como está; sem o <code>r</code>, algumas barras viram outros caracteres.'],
      ['search e fullmatch', '<code>search</code> procura em qualquer parte; <code>fullmatch</code> exige que o texto inteiro combine (bom para validar).'],
      ['group', 'cada <code>( )</code> vira um grupo: <code>group(1)</code>, <code>group(2)</code>; <code>group(0)</code> é tudo.'],
    ],
    erros: [
      ['None', '<code>re.search</code> devolve <code>None</code> quando não encontra: <code>.group()</code> em <code>None</code> dá erro.'],
      ['.', 'o ponto pega qualquer caractere; para um ponto de verdade, use <code>\\.</code>.'],
      ['+', 'esquecer o <code>+</code>: <code>\\d</code> pega um dígito só por vez.'],
    ],
    exercicios: [
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import re\nprint(re.findall(r"\\d+", "a1 b22 c333"))', opcoes: ["['1', '22', '333']", "['1', '2', '2', '3', '3', '3']", '[1, 22, 333]', "['a1', 'b22', 'c333']"], certa: 0, porque: '<code>\\d+</code> pega sequências de um ou mais dígitos, e <code>findall</code> devolve todas como texto.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import re\nprint(re.sub(r"\\s+", " ", "muito    espaço   aqui"))', opcoes: ['muito espaço aqui', 'muito    espaço   aqui', 'muitoespaçoaqui', 'muito_espaço_aqui'], certa: 0, porque: '<code>\\s+</code> pega cada sequência de espaços, e <code>sub</code> troca por um espaço só.' },
      { tipo: 'prever', titulo: 'Prever a saída', enunciado: 'O que aparece na tela?', linguagem: 'python', codigo: 'import re\nm = re.search(r"(\\d{2})/(\\d{2})", "Entrega em 25/12")\nprint(m.group(2))', opcoes: ['12', '25', '25/12', 'dá erro'], certa: 0, porque: 'O segundo par de parênteses captura o mês: 12.' },
      { tipo: 'erro', titulo: 'Localizar o erro', enunciado: 'Este código dá erro ao rodar. Toque na linha com o problema.', linguagem: 'python', codigo: 'import re\nm = re.search(r"\\d{3}", "sem números")\nprint(m.group())', certa: 2, porque: 'Não há 3 dígitos no texto, então <code>m</code> é <code>None</code>. Python mostraria <code>AttributeError: \'NoneType\' object has no attribute \'group\'</code>. Confira com <code>if m:</code> antes.' },
      { tipo: 'lacuna', titulo: 'Completar a lacuna', enunciado: 'Pegue todas as palavras que começam com # (hashtags).', linguagem: 'python', codigo: 'import re\nprint(re.[[1]](r"#\\w+", "amo #python e #csharp"))', respostas: [['findall']], porque: '<code>findall</code> devolve todas as ocorrências: <code>[\'#python\', \'#csharp\']</code>.' },
      { tipo: 'conceito', titulo: 'Escolher a resposta', enunciado: 'Qual padrão combina com um CEP no formato <code>01310-100</code>?', linguagem: 'python', opcoes: ['r"\\d{5}-\\d{3}"', 'r"\\d+"', 'r"\\w{8}"', 'r"[0-9]-[0-9]"'], certa: 0, porque: 'Exatamente 5 dígitos, um hífen e exatamente 3 dígitos.' },
      { tipo: 'codigo', titulo: 'Escrever do zero', linguagem: 'python', enunciado: 'Escreva <code>so_digitos(texto)</code>, que devolve o texto só com os números (útil para CPF e telefone).', inicial: 'import re\n\ndef so_digitos(texto):\n    \n\nprint(so_digitos("(11) 98765-4321"))', testes: [['so_digitos("(11) 98765-4321")', '11987654321'], ['so_digitos("123.456.789-00")', '12345678900'], ['so_digitos("CEP 01310-100")', '01310100']], dicas: ['<code>\\D</code> (maiúsculo) é "tudo que não é dígito".', 'Troque por nada: <code>return re.sub(r"\\D", "", texto)</code>.'], solucao: 'import re\n\ndef so_digitos(texto):\n    return re.sub(r"\\D", "", texto)\n\nprint(so_digitos("(11) 98765-4321"))' },
    ],
  },
];
