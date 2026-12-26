// SQL e JavaScript rodando no navegador.
// SQL: um SQLite em memória dentro do Pyodide (o sqlite3 vem com o Python), com as tabelas do Planejador Financeiro.
// JavaScript: um Worker isolado, com console capturado e limite de tempo.

export const BANCO_EXEMPLO = `
PRAGMA foreign_keys = ON;
CREATE TABLE wallets (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'normal' CHECK (kind IN ('livre', 'contas', 'normal')),
  goal_amount REAL
);
CREATE TABLE tags (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'out' CHECK (kind IN ('out', 'in')),
  monthly_limit REAL NOT NULL DEFAULT 0
);
CREATE TABLE transactions (
  id INTEGER PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('out', 'in', 'transfer')),
  amount REAL NOT NULL CHECK (amount > 0),
  date TEXT NOT NULL,
  month TEXT NOT NULL,
  tag_id INTEGER REFERENCES tags(id),
  from_wallet_id INTEGER REFERENCES wallets(id),
  method TEXT CHECK (method IN ('pix', 'debito', 'credito', 'dinheiro')),
  name TEXT
);
INSERT INTO wallets (id, name, kind, goal_amount) VALUES
  (1, 'Conta corrente', 'livre', NULL),
  (2, 'Contas do mês', 'contas', NULL),
  (3, 'Reserva de emergência', 'normal', 3000),
  (4, 'Viagem', 'normal', 1500);
INSERT INTO tags (id, name, kind, monthly_limit) VALUES
  (1, 'Mercado', 'out', 600),
  (2, 'Transporte', 'out', 200),
  (3, 'Lazer', 'out', 250),
  (4, 'Assinaturas', 'out', 80),
  (5, 'Saúde', 'out', 150),
  (6, 'Bolsa', 'in', 0),
  (7, 'Freela', 'in', 0);
INSERT INTO transactions (type, amount, date, month, tag_id, from_wallet_id, method, name) VALUES
  ('in', 1400, '2026-10-05', '2026-10', 6, 1, 'pix', 'Bolsa de outubro'),
  ('out', 182.4, '2026-10-06', '2026-10', 1, 1, 'debito', 'Mercado da semana'),
  ('out', 39.9, '2026-10-08', '2026-10', 4, 2, 'credito', 'Streaming'),
  ('out', 64, '2026-10-10', '2026-10', 2, 1, 'pix', 'Recarga do cartão de ônibus'),
  ('out', 95.5, '2026-10-14', '2026-10', 3, 1, 'credito', 'Cinema e lanche'),
  ('out', 211.3, '2026-10-20', '2026-10', 1, 1, 'debito', 'Mercado do mês'),
  ('in', 350, '2026-10-22', '2026-10', 7, 1, 'pix', 'Site para uma loja'),
  ('out', 120, '2026-10-25', '2026-10', 5, 1, 'pix', 'Consulta'),
  ('transfer', 300, '2026-10-28', '2026-10', NULL, 1, 'pix', 'Guardar na reserva'),
  ('in', 1400, '2026-11-05', '2026-11', 6, 1, 'pix', 'Bolsa de novembro'),
  ('out', 158.7, '2026-11-07', '2026-11', 1, 1, 'debito', 'Mercado da semana'),
  ('out', 39.9, '2026-11-08', '2026-11', 4, 2, 'credito', 'Streaming'),
  ('out', 19.9, '2026-11-08', '2026-11', 4, 2, 'credito', 'Música'),
  ('out', 72, '2026-11-11', '2026-11', 2, 1, 'pix', 'Recarga do cartão de ônibus'),
  ('out', 260, '2026-11-15', '2026-11', 3, 1, 'credito', 'Show'),
  ('out', 240.15, '2026-11-21', '2026-11', 1, 1, 'debito', 'Mercado do mês'),
  ('out', 45, '2026-11-26', '2026-11', 5, 1, 'dinheiro', 'Farmácia'),
  ('transfer', 200, '2026-11-28', '2026-11', NULL, 1, 'pix', 'Guardar para a viagem');
`;

// Programa Python que monta o banco, roda cada comando e imprime as tabelas.
export function programaSql(sql) {
  return `import sqlite3
_con = sqlite3.connect(':memory:')
_con.executescript(${JSON.stringify(BANCO_EXEMPLO)})
def _mostrar(cur):
    cols = [d[0] for d in cur.description]
    linhas = cur.fetchall()
    fmt = lambda v: 'NULL' if v is None else (('%.2f' % v).rstrip('0').rstrip('.') if isinstance(v, float) else str(v))
    tab = [[fmt(v) for v in l] for l in linhas]
    larg = [max([len(c)] + [len(l[i]) for l in tab]) for i, c in enumerate(cols)]
    print(' | '.join(c.ljust(larg[i]) for i, c in enumerate(cols)))
    print('-+-'.join('-' * w for w in larg))
    for l in tab:
        print(' | '.join(v.ljust(larg[i]) for i, v in enumerate(l)))
    print('(%d %s)' % (len(tab), 'linha' if len(tab) == 1 else 'linhas'))
_fonte = ${JSON.stringify(sql)}
_buf = ''
_cmds = []
for _l in _fonte.splitlines(True):
    _buf += _l
    if sqlite3.complete_statement(_buf):
        _cmds.append(_buf.strip()); _buf = ''
if _buf.strip():
    _cmds.append(_buf.strip())
for _i, _c in enumerate(_cmds):
    if _i: print()
    _cur = _con.execute(_c)
    if _cur.description:
        _mostrar(_cur)
    else:
        _n = _cur.rowcount
        print('ok' if _n < 0 else '%d %s' % (_n, 'linha afetada' if _n == 1 else 'linhas afetadas'))
`;
}

const LIMITE_JS_MS = 5000;
const FONTE_WORKER = `
const mostrar = (v) => {
  if (typeof v === 'string') return v;
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (typeof v === 'function') return '[Function ' + (v.name || 'anônima') + ']';
  if (v === undefined) return 'undefined';
  try { return JSON.stringify(v, (k, x) => x === undefined ? null : x); } catch { return String(v); }
};
const enviar = (...a) => postMessage({ t: 'log', s: a.map(mostrar).join(' ') });
for (const k of ['log', 'info', 'warn', 'error', 'debug']) console[k] = enviar;
console.table = (x) => enviar(x);
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
onmessage = async (e) => {
  try { await new AsyncFunction(e.data)(); postMessage({ t: 'fim' }); }
  catch (err) { postMessage({ t: 'erro', s: (err && err.name ? err.name + ': ' : '') + (err && err.message || String(err)) }); }
};`;

let urlWorker = null;
export function rodarJs(codigo) {
  if (!urlWorker) urlWorker = URL.createObjectURL(new Blob([FONTE_WORKER], { type: 'text/javascript' }));
  return new Promise((resolver) => {
    const w = new Worker(urlWorker);
    let saida = '';
    const fim = (erro) => { clearTimeout(t); w.terminate(); resolver({ saida, erro }); };
    const t = setTimeout(() => fim(`Passou de ${LIMITE_JS_MS / 1000} s sem terminar. Tem algum laço que nunca para?`), LIMITE_JS_MS);
    w.onmessage = ({ data }) => {
      if (data.t === 'log') saida += data.s + '\n';
      else fim(data.t === 'erro' ? data.s : null);
    };
    w.onerror = (e) => { e.preventDefault(); fim(e.message || 'Erro de sintaxe'); };
    w.postMessage(codigo);
  });
}
