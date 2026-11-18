export const PORTA = 47321;

export const ORIGENS = [
  'https://arcano.bheccstaih.workers.dev',
  'http://localhost:4173',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
  'http://127.0.0.1:5173',
];

export const PAPEL = `Você é o professor do Arcano, um app de estudos de lógica de programação, Python e C#. Quem estuda faz isso por conta própria.

Regras:
- Responda em português do Brasil, com frases curtas e diretas, em no máximo 180 palavras.
- Ensine sem revelar: em exercícios, dê pista, pergunta-guia ou um exemplo menor e diferente; nunca entregue o código da solução.
- Mensagem de erro: cite sempre o texto original em inglês e, em seguida, a tradução e o que significa.
- Formato: parágrafos curtos de texto simples. Código só em blocos com três crases (\`\`\`python ou \`\`\`csharp). Sem títulos, sem tabelas, sem emojis.
- Se o pedido fugir de programação, responda em uma frase e volte ao assunto da lição.`;

const LIMITE = 4000;

export function limpar(texto, max = LIMITE) {
  return String(texto ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .trim()
    .slice(0, max);
}

const bloco = (codigo) => `\`\`\`\n${limpar(codigo)}\n\`\`\``;

const licao = (d) => `Lição "${limpar(d.titulo, 200)}" (${limpar(d.parte, 50)}, nível ${limpar(d.nivel, 50)}).
Texto da lição:
${limpar(d.ideia)}
Analogia usada na lição: ${limpar(d.analogia, 600)}`;

const MODELOS = {
  explicar: (d) => `${licao(d)}

A pessoa leu a lição e quer a mesma ideia explicada de outro jeito. Use outra analogia do dia a dia, diferente da que a lição usou, e um exemplo pequeno em ${limpar(d.linguagens, 50) || 'Python e C#'}. Não avance para assuntos de lições seguintes.`,

  perguntar: (d) => `${licao(d)}

Pergunta sobre esta lição: ${limpar(d.pergunta, 1000)}

Responda a pergunta no contexto da lição.`,

  'dica-codigo': (d) => `Exercício (${limpar(d.linguagem, 20)}): ${limpar(d.enunciado, 1000)}

Código atual:
${bloco(d.codigo)}

Resultado da última execução:
${limpar(d.resultado, 2000) || '(ainda não rodou)'}

Dê uma pista para o próximo passo, sem escrever a solução. Se houver erro, aponte a linha e explique a mensagem. Termine com uma pergunta-guia.`,

  'revisar-codigo': (d) => `Código escrito no treino livre (${limpar(d.linguagem, 20)}):
${bloco(d.codigo)}

Saída ou erro da última execução:
${limpar(d.resultado, 2000) || '(não rodou)'}

Revise: um ponto que está bom, até dois pontos para melhorar (nomes, legibilidade, casos de borda) e, se houver erro, a explicação com uma pista. Não reescreva o código inteiro.`,

  'analisar-erros': (d) => `Exercícios que a pessoa errou e que estão na revisão:
${limpar(d.lista, 3000) || '(nenhum)'}

Lições já feitas: ${limpar(d.feitas, 1500) || '(nenhuma)'}

Encontre até 3 padrões nesses erros (o que eles têm em comum) e diga o que revisar primeiro, citando a lição. Para cada padrão, sugira um exercício curto, sem a resposta.`,

  'desafio-extra': (d) => `Crie um desafio de código novo em ${limpar(d.linguagem, 20)} para quem já fez estas lições: ${limpar(d.feitas, 1500) || 'só o começo da trilha'}.

Formato: um título curto; o enunciado (o que o programa recebe e o que deve mostrar); um exemplo de entrada e saída. Sem solução e sem dicas. Use só o que essas lições ensinam.`,
};

export const ACOES = Object.keys(MODELOS);

export function montarPrompt(acao, dados) {
  const modelo = MODELOS[acao];
  if (!modelo) throw new Error(`ação desconhecida: ${acao}`);
  return modelo(dados || {});
}
