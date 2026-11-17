import { createClient } from '@supabase/supabase-js';
import { validar } from './progresso.js';

const URL_PROJETO = import.meta.env.VITE_SUPABASE_URL;
const CHAVE = import.meta.env.VITE_SUPABASE_CHAVE;
const TABELA = 'arcano_progresso';

export const cliente = URL_PROJETO && CHAVE ? createClient(URL_PROJETO, CHAVE, { auth: { persistSession: true, storageKey: 'arcano-sessao' } }) : null;

export async function usuarioAtual() {
  if (!cliente) return null;
  const { data } = await cliente.auth.getSession();
  return data.session?.user ?? null;
}

export function aoMudarLogin(fn) {
  if (!cliente) return () => {};
  const { data } = cliente.auth.onAuthStateChange((_, sessao) => fn(sessao?.user ?? null));
  return () => data.subscription.unsubscribe();
}

const TRADUCAO_LOGIN = [
  [/Invalid login credentials/i, 'E-mail ou senha incorretos.'],
  [/Email not confirmed/i, 'E-mail ainda não confirmado: abra o link que o Supabase enviou.'],
  [/fetch|network/i, 'Sem conexão com a internet.'],
];

export async function entrar(email, senha) {
  const { data, error } = await cliente.auth.signInWithPassword({ email: email.trim(), password: senha });
  if (error) return { erro: (TRADUCAO_LOGIN.find(([r]) => r.test(error.message)) || [null, error.message])[1] };
  return { usuario: data.user };
}

export const sair = () => cliente.auth.signOut();

export async function baixar() {
  const { data, error } = await cliente.from(TABELA).select('dados').maybeSingle();
  if (error) throw new Error(error.message);
  return data ? validar(data.dados) : null;
}

export async function enviar(p) {
  const usuario = await usuarioAtual();
  if (!usuario) throw new Error('sem login');
  const { error } = await cliente.from(TABELA).upsert({ user_id: usuario.id, dados: p, atualizado_em: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) throw new Error(error.message);
}

export function explicarFalha(mensagem) {
  if (/does not exist|Could not find the table|schema cache/i.test(mensagem)) return 'Falta criar a tabela do Arcano no Supabase (arquivo supabase/arcano.sql).';
  if (/fetch|network|Failed/i.test(mensagem)) return 'Sem internet agora: o progresso fica guardado aqui e vai quando a conexão voltar.';
  return mensagem;
}
