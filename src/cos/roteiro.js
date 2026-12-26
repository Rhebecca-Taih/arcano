// Roteiro do Arcano em 15 fases (a órbita do Career Core).
// Fases de lição puxam as lições da trilha; fases de estudo têm tópicos que se marcam à mão.
import { LICOES, TRILHA } from '../conteudo/trilha.js';

const NIVEL = { basico: 0, intermediario: 1, avancado: 2 };
const licoesDe = (parte, nivel) => TRILHA.find((t) => t.id === parte).niveis[NIVEL[nivel]].itens.map(([id, nome]) => ({ id, nome }));

export const FASES = [
  { id: 'logica-basico', titulo: 'Lógica · Básico', foco: 'Pensar em passos antes de escrever código', skill: 'Lógica', arte: 'dsa', parte: 'logica', nivel: 'basico' },
  { id: 'python-basico', titulo: 'Python · Básico', foco: 'Do print ao primeiro programa útil', skill: 'Python', arte: 'arch', parte: 'python', nivel: 'basico' },
  { id: 'csharp-basico', titulo: 'C# · Básico', foco: 'Tipos, console e o jeito do C#', skill: 'C#', arte: 'rust-traits', parte: 'csharp', nivel: 'basico' },
  {
    id: 'git', titulo: 'Git e fluxo de trabalho', foco: 'Guardar, desfazer e colaborar sem medo', skill: 'Git', arte: 'git', area: 'git',
    topicos: ['Modelo mental do Git: commits, branches e HEAD', 'merge vs rebase: quando usar cada um', 'Rebase interativo: squash, reword e fixup', 'Resolver conflitos com calma', 'Commits pequenos e mensagens claras', 'Pull requests: descrição, tamanho e review', 'Fazer code review: o que observar', 'stash, cherry-pick e reflog (desfazer quase tudo)', 'git log, blame e bisect para investigar', 'Seguir uma funcionalidade de ponta a ponta'],
  },
  { id: 'logica-intermediario', titulo: 'Lógica · Intermediário', foco: 'Estruturas, funções e problemas maiores', skill: 'Lógica', arte: 'perf', parte: 'logica', nivel: 'intermediario' },
  { id: 'python-intermediario', titulo: 'Python · Intermediário', foco: 'Arquivos, módulos e organização', skill: 'Python', arte: 'async', parte: 'python', nivel: 'intermediario' },
  { id: 'csharp-intermediario', titulo: 'C# · Intermediário', foco: 'Classes, coleções e LINQ', skill: 'C#', arte: 'cs-mid', parte: 'csharp', nivel: 'intermediario' },
  {
    id: 'sql', titulo: 'SQL e banco de dados', foco: 'Perguntar coisas aos dados', skill: 'SQL', arte: 'docker', area: 'sql',
    topicos: ['Banco relacional: tabelas, linhas e colunas', 'SELECT, WHERE e ORDER BY', 'Agregações: COUNT, SUM e GROUP BY', 'JOIN: juntar tabelas', 'INSERT, UPDATE e DELETE com segurança', 'CREATE TABLE, chave primária e estrangeira', 'Índices: por que a busca fica rápida', 'Supabase na prática: RLS e políticas', 'NoSQL: documentos e o Firestore', 'Consultar o banco a partir do código'],
  },
  {
    id: 'apis', titulo: 'APIs REST e HTTP', foco: 'Programas conversando pela internet', skill: 'APIs', arte: 'grpc', area: 'apis',
    topicos: ['HTTP: pedido e resposta', 'API e REST: recursos e URLs', 'Métodos: GET, POST, PUT, PATCH e DELETE', 'Status: 200, 401, 404, 429 e 500', 'Headers, tokens e autenticação', 'JSON: ler e montar dados', 'requests em Python', 'Timeout, retentativa e backoff', '.env e segredos fora do código', 'GitHub Actions: o robô no horário certo'],
  },
  { id: 'logica-avancado', titulo: 'Lógica · Avançado', foco: 'Algoritmos clássicos e custo', skill: 'Lógica', arte: 'net', parte: 'logica', nivel: 'avancado' },
  { id: 'python-avancado', titulo: 'Python · Avançado', foco: 'APIs, testes e automação de verdade', skill: 'Python', arte: 'linux-dev', parte: 'python', nivel: 'avancado' },
  { id: 'csharp-avancado', titulo: 'C# · Avançado', foco: 'async, testes e Web API', skill: 'C#', arte: 'rust-hw', parte: 'csharp', nivel: 'avancado' },
  {
    id: 'javascript', titulo: 'JavaScript', foco: 'A linguagem do navegador', skill: 'JavaScript', arte: 'front', area: 'js',
    topicos: ['Variáveis, tipos e template strings', 'Funções e arrow functions', 'Arrays: map, filter, find e reduce', 'Objetos, desestruturação e spread', 'Módulos: import e export', 'DOM e eventos', 'Promises, async/await e fetch', 'Erros: try/catch e o console do navegador'],
  },
  {
    id: 'react', titulo: 'React', foco: 'Telas que reagem aos dados', skill: 'React', arte: 'react', area: 'react',
    topicos: ['Componentes e JSX', 'Props: passar dados', 'Estado com useState', 'useEffect: efeitos e dependências', 'Listas, keys e condicionais', 'Formulários controlados', 'Buscar dados de uma API', 'Custom hooks e Vite: do código ao site no ar'],
  },
  {
    id: 'consolidacao', titulo: 'Consolidação', foco: 'Revisar, refazer e escolher o próximo foco', skill: 'Carreira', arte: 'wrap',
    topicos: ['Revisar lógica e algoritmos', 'Revisar Python', 'Revisar C#', 'Revisar Git, SQL e APIs', 'Revisar JavaScript e React', 'Refazer o check-up técnico e comparar', 'Escrever o README de um projeto com as decisões', 'Escolher o próximo foco e o próximo projeto'],
  },
].map((f, i) => ({ ...f, num: String(i + 1).padStart(2, '0'), itens: f.parte ? licoesDe(f.parte, f.nivel) : f.topicos.map((nome, k) => ({ topico: `${f.id}:${k}`, nome })) }));

if (typeof window !== 'undefined') window.ARCANO_FASES = FASES.length;

export const arteFase = (f, pequena = true) => `/cos/img/phases/${f.arte}${pequena ? '-sm' : ''}.webp`;

const itemFeito = (p, it) => (it.id ? !!p.licoes?.[it.id]?.feita : !!p.estudos?.[it.topico]);

const TITULOS_NIVEL = ['Aprendiz', 'Iniciada', 'Exploradora', 'Praticante', 'Construtora', 'Investigadora', 'Desenvolvedora', 'Solucionadora', 'Engenheira', 'Arquiteta', 'Especialista', 'Maga do código'];
export function nivelPorXp(xp) {
  let nivel = 1, precisa = 120, acumulado = 0;
  while (xp >= acumulado + precisa) { acumulado += precisa; nivel++; precisa = Math.round(precisa * 1.18); }
  return { nivel, dentro: xp - acumulado, precisa, razao: (xp - acumulado) / precisa, titulo: TITULOS_NIVEL[Math.min(Math.floor((nivel - 1) / 2), TITULOS_NIVEL.length - 1)] };
}

export function calcularRoteiro(p) {
  const fases = FASES.map((f) => {
    const feitos = f.itens.filter((it) => itemFeito(p, it)).length;
    return { ...f, feitos, total: f.itens.length, razao: f.itens.length ? feitos / f.itens.length : 0, completa: feitos === f.itens.length };
  });
  const total = fases.reduce((n, f) => n + f.total, 0);
  const feitos = fases.reduce((n, f) => n + f.feitos, 0);
  let ativa = fases.findIndex((f) => !f.completa);
  if (ativa < 0) ativa = fases.length - 1;
  return { fases, total, feitos, progresso: total ? feitos / total : 0, ativa, nivel: nivelPorXp(p.xp || 0), completas: fases.filter((f) => f.completa).length };
}

// Formato que o CareerScene (scene.js do Career-OS) espera para o Career Core.
export function dadosDaCena(r) {
  return {
    progress: r.progresso,
    phases: r.fases.map((f, i) => ({ done: f.feitos, total: f.total, ratio: f.razao, complete: f.completa, current: i === r.ativa, phase: f.num, month: f.skill, title: f.titulo, art: arteFase(f) })),
  };
}

export const proximaLicaoDaFase = (p, f) => f.itens.find((it) => it.id && !p.licoes?.[it.id]?.feita)?.id || null;
export { LICOES };
