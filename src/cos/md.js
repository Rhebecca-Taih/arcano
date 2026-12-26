// Markdown curto das lições do Career-OS (md/inlineMd do app.js de CauaHm), com tabelas a mais.
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const inlineMd = (s) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

const NOMES = { python: 'Python', csharp: 'C#', sql: 'SQL', js: 'JavaScript', jsx: 'React (JSX)', javascript: 'JavaScript', bash: 'Terminal', text: 'Texto', yaml: 'YAML', json: 'JSON', ts: 'TypeScript', rust: 'Rust', docker: 'Dockerfile', toml: 'TOML', proto: 'Protobuf' };
export const nomeLinguagem = (l) => NOMES[l] || l;

export function realcar(codigo, lang) {
  const w = typeof window !== 'undefined' && window.CareerWidgets;
  return w ? w.highlight(codigo, lang) : esc(codigo);
}

export const blocoCodigo = (codigo, lang) =>
  `<div class="code-card"><div class="code-bar"><span>${esc(nomeLinguagem(lang))}</span></div><pre class="wg-code"><code>${realcar(codigo, lang)}</code></pre></div>`;

const celulas = (linha) => linha.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function md(fonte) {
  if (!fonte) return '';
  const out = [];
  String(fonte).replace(/\r/g, '').split(/\n{2,}/).forEach((b) => {
    const t = b.trim();
    if (!t) return;
    const cerca = t.match(/^```(\w*)\n([\s\S]*?)\n?```$/);
    if (cerca) { out.push(blocoCodigo(cerca[2], cerca[1] || 'text')); return; }
    const linhas = t.split('\n');
    if (linhas.length >= 2 && linhas.every((l) => /^\s*\|.*\|\s*$/.test(l)) && /^\s*\|[\s:|-]+\|\s*$/.test(linhas[1])) {
      const [cab, , ...corpo] = linhas;
      out.push(`<div class="md-tabela"><table><thead><tr>${celulas(cab).map((c) => `<th>${inlineMd(c)}</th>`).join('')}</tr></thead><tbody>${corpo.map((l) => `<tr>${celulas(l).map((c) => `<td>${inlineMd(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      return;
    }
    // Lista (aceita itens com subitens indentados por dois espaços)
    if (/^[-•] /.test(linhas[0]) && linhas.every((l) => /^\s*[-•] /.test(l) || /^\s{2,}\S/.test(l))) {
      let html = '<ul>', aberto = false;
      linhas.forEach((l, i) => {
        const sub = /^\s{2,}[-•] /.test(l);
        const texto = inlineMd(l.replace(/^\s*[-•] /, '').trim());
        if (sub) { if (!aberto) { html += '<ul>'; aberto = true; } html += `<li>${texto}</li>`; return; }
        if (aberto) { html += '</ul>'; aberto = false; }
        html += (i ? '</li>' : '') + `<li>${texto}`;
      });
      out.push(html + (aberto ? '</ul>' : '') + '</li></ul>');
      return;
    }
    if (linhas.every((l) => /^\d+\. /.test(l))) { out.push('<ol>' + linhas.map((l) => `<li>${inlineMd(l.replace(/^\d+\. /, ''))}</li>`).join('') + '</ol>'); return; }
    if (/^> /.test(t)) { out.push(`<div class="callout">${inlineMd(t.replace(/^> ?/gm, ''))}</div>`); return; }
    // Parágrafo seguido de lista no mesmo bloco ("Um pedido tem:\n- ...")
    const k = linhas.findIndex((l) => /^[-•] /.test(l));
    if (k > 0 && linhas.slice(k).every((l) => /^\s*[-•] /.test(l) || /^\s{2,}\S/.test(l))) {
      out.push(`<p>${linhas.slice(0, k).map(inlineMd).join('<br>')}</p>` + md(linhas.slice(k).join('\n')));
      return;
    }
    out.push(`<p>${inlineMd(t).replace(/\n/g, '<br>')}</p>`);
  });
  return out.join('');
}
