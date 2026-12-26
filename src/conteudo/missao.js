// Plano de cada dia da semana na Missão do dia (formato dos dayPlans do Career-OS, com os estudos do Arcano).
// Índice = Date.getDay(): 0 domingo … 6 sábado.
export const PLANOS_DIA = [
  {
    tema: 'Revisão da semana',
    instrucao: 'Consolidar o que foi estudado. Revisar é parte do aprendizado, não tempo perdido.',
    tarefas: ['Reler as notas da semana na Missão do dia', 'Refazer 1 exercício sem olhar a resposta', 'Anotar 1 ponto que ainda está confuso'],
    desafio: 'Explicar em voz alta o conceito mais difícil da semana, como se fosse ensinar alguém.',
    extra: 'Planejar a próxima semana em 3 frases.',
  },
  {
    tema: 'Avançar na trilha',
    instrucao: 'Abrir o próximo item da trilha, ler a página de estudo inteira e fazer a prática.',
    tarefas: ['Estudar o próximo item da trilha por 25 minutos', 'Rodar e alterar um exemplo da página de estudo', 'Resumir o assunto em 3 frases nas notas'],
    desafio: 'Quebrar o exemplo de propósito e entender a mensagem de erro.',
    extra: 'Responder o teste rápido sem reler a página.',
  },
  {
    tema: 'Inglês técnico',
    instrucao: 'Treino curto: ler, escutar e falar em voz alta. Mensagens de erro contam como inglês.',
    tarefas: ['Fazer os flashcards do dia', 'Ler 5 mensagens de erro em inglês e traduzir', 'Escrever 3 frases em inglês sobre o que estudou ontem'],
    desafio: 'Falar por 1 minuto, em inglês, sobre o que está estudando, sem buscar perfeição.',
    extra: 'Ler a documentação de uma biblioteca em inglês por 10 minutos.',
  },
  {
    tema: 'Lógica e algoritmos',
    instrucao: 'Um problema por sessão, pensando no custo (Big O) antes de escrever código.',
    tarefas: ['Resolver o desafio do dia no Treino', 'Escrever a complexidade da solução', 'Fazer a mesma solução na outra linguagem (Python ↔ C#)'],
    desafio: 'Resolver o mesmo problema de uma segunda forma e comparar o custo das duas.',
    extra: 'Explicar por que escolheu aquela estrutura de dados.',
  },
  {
    tema: 'Ferramentas: Git, SQL e APIs',
    instrucao: 'Praticar as ferramentas que aparecem em toda vaga, com os exemplos que rodam.',
    tarefas: ['Estudar 1 tópico de Git, SQL ou APIs', 'Escrever 1 consulta SQL ou 1 pedido HTTP do zero', 'Fazer um commit pequeno num projeto com mensagem clara'],
    desafio: 'Escrever de cabeça uma consulta com JOIN e GROUP BY no console SQL.',
    extra: 'Conferir o histórico de um projeto com git log e explicar 3 commits.',
  },
  {
    tema: 'Projeto do portfólio',
    instrucao: 'Aplicar a fase atual num projeto de verdade. Entregas pequenas bastam.',
    tarefas: ['Escolher uma melhoria pequena num projeto', 'Fazer em passos pequenos, com commits', 'Rodar, conferir e anotar o resultado'],
    desafio: 'Entregar uma melhoria que funcione e que dê para explicar.',
    extra: 'Atualizar o README do projeto com a decisão tomada.',
  },
  {
    tema: 'Curiosidade e descanso ativo',
    instrucao: 'Sessão leve. Escolher algo interessante, sem cobrança de terminar.',
    tarefas: ['Explorar um assunto de TI que desperte curiosidade', 'Ler ou assistir algo curto', 'Registrar 1 descoberta nas notas'],
    desafio: 'Ligar algo aprendido a um dos seus projetos.',
    extra: 'Se o cansaço apertar, 5 minutos de revisão já cumprem a missão.',
  },
];
