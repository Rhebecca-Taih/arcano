export const TECLAS = [
  ['>=', '>='], ['<=', '<='], ['==', '=='], ['!=', '!='], ['>', '>'], ['<', '<'], ['=', '='], [':', ':'], [';', ';'],
  ['( )', '()'], ['" "', '""'], ['[ ]', '[]'], ['{ }', '{}'], ['%', '%'], ['#', '#'], ['_', '_'], ['&&', '&&'], ['||', '||'], ['⇥', '    '],
];

export const TECLAS_LACUNA = TECLAS.slice(0, 7);

export const SIMBOLOS = [
  ['>=', 'maior ou igual', 'dois sinais: <kbd>Shift</kbd>+<kbd>.</kbd> e depois <kbd>=</kbd>'],
  ['<=', 'menor ou igual', '<kbd>Shift</kbd>+<kbd>,</kbd> e depois <kbd>=</kbd>'],
  ['==', 'igual (comparar)', 'duas vezes <kbd>=</kbd>; um só <kbd>=</kbd> guarda valor'],
  ['!=', 'diferente', '<kbd>Shift</kbd>+<kbd>1</kbd> e depois <kbd>=</kbd>'],
  [':', 'fim do if, for, def (Python)', '<kbd>Shift</kbd>+<kbd>;</kbd>'],
  [';', 'fim de cada instrução (C#)', '<kbd>;</kbd>, à direita do <kbd>Ç</kbd>'],
  ['%', 'resto da divisão', '<kbd>Shift</kbd>+<kbd>5</kbd>'],
  ['#', 'comentário (Python)', '<kbd>Shift</kbd>+<kbd>3</kbd>'],
  ['&&', 'e (C#)', 'duas vezes <kbd>Shift</kbd>+<kbd>7</kbd>'],
  ['||', 'ou (C#)', 'duas vezes <kbd>Shift</kbd>+<kbd>\\</kbd> (tecla à esquerda do <kbd>Z</kbd>)'],
  ['[ ]', 'listas e índices', '<kbd>[</kbd> e <kbd>]</kbd>, à direita do <kbd>´</kbd> e do <kbd>~</kbd>'],
  ['{ }', 'blocos (C#) e f-strings', '<kbd>Shift</kbd>+<kbd>[</kbd> e <kbd>Shift</kbd>+<kbd>]</kbd>'],
];

export const ATALHOS = [
  ['⌃↵', 'rodar o código', '<kbd>Ctrl</kbd>+<kbd>Enter</kbd>'],
  ['⇥', 'recuo de 4 espaços', '<kbd>Tab</kbd> ou o botão ⇥ da barra'],
  ['↵', 'linha nova já recuada', 'depois de uma linha que termina em <code>:</code> ou <code>{</code>, o recuo entra sozinho'],
  ['≥', 'símbolos de matemática', '<code>≥</code>, <code>≤</code> e <code>≠</code> digitados viram <code>&gt;=</code>, <code>&lt;=</code> e <code>!=</code>'],
];

export const DESAFIOS = [
  { linguagem: 'python', texto: 'Dada uma temperatura, mostre "frio" abaixo de 15, "agradável" até 25 e "calor" acima disso.', inicial: 'temperatura = 20\n' },
  { linguagem: 'python', texto: 'Mostre a tabuada do 7, de 7 x 1 até 7 x 10, no formato "7 x 1 = 7".', inicial: 'n = 7\n' },
  { linguagem: 'csharp', texto: 'Mostre os números pares de 2 a 20, um por linha.', inicial: '' },
  { linguagem: 'python', texto: 'Dada uma lista de notas, mostre a maior, a menor e a média, sem usar max, min nem sum.', inicial: 'notas = [7, 9.5, 4, 8]\n' },
  { linguagem: 'csharp', texto: 'Conte quantas vogais tem a palavra e mostre o total.', inicial: 'string palavra = "programacao";\n' },
  { linguagem: 'python', texto: 'Escreva uma função que recebe um texto e devolve ele ao contrário. Teste com "arcano".', inicial: 'def inverter(texto):\n    \n' },
  { linguagem: 'csharp', texto: 'Some os números de 1 a 100 com um laço e mostre o total.', inicial: '' },
];
