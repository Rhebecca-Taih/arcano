create table if not exists public.arcano_progresso (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  dados jsonb not null,
  atualizado_em timestamptz not null default now()
);

alter table public.arcano_progresso enable row level security;

drop policy if exists "dono" on public.arcano_progresso;
create policy "dono" on public.arcano_progresso
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
