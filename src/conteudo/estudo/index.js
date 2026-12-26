// Material de estudo de cada tópico das fases de estudo.
// Git usa as lições do Career-OS (public/cos/lessons/git.js); as outras fases são do Arcano.
import sql from './sql.js';
import apis from './apis.js';
import javascript from './javascript.js';
import react from './react.js';
import consolidacao from './consolidacao.js';

export { ESTUDO_LICOES } from './licoes.js';

export const MATERIAL = { sql, apis, javascript, react, consolidacao };
const DO_CAREER = { git: '/cos/lessons/git.js' };

export async function carregarMaterial(faseId, carregarScript) {
  if (MATERIAL[faseId]) return MATERIAL[faseId];
  const src = DO_CAREER[faseId];
  if (!src || typeof window === 'undefined') return null;
  await carregarScript(src);
  return window.CareerLessons?.data?.[faseId] || null;
}
