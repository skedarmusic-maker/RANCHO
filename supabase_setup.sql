-- =====================================================
-- Setup Supabase — Lista de Presença Samsung
-- Execute no SQL Editor do painel Supabase
-- =====================================================

create table if not exists public.samsung_lista_presenca (
  id          bigint generated always as identity primary key,
  guest_id    text        not null unique,
  climatiza   text        default '',
  presenca    text        default '',
  brinde      text        default '',
  obs         text        default '',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Habilitar RLS (Row Level Security)
alter table public.samsung_lista_presenca enable row level security;

-- Política: permitir leitura para todos (anon)
create policy "anon_select"
  on public.samsung_lista_presenca
  for select
  using (true);

-- Política: permitir insert/update para anon
create policy "anon_insert"
  on public.samsung_lista_presenca
  for insert
  with check (true);

create policy "anon_update"
  on public.samsung_lista_presenca
  for update
  using (true);

-- Habilitar Realtime para a tabela
alter publication supabase_realtime add table public.samsung_lista_presenca;

-- Verifica
select * from public.samsung_lista_presenca;
