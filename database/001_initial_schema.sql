-- RASCUNHO DE MODELAGEM. Revisar antes de executar em qualquer ambiente.
-- Não contém políticas RLS, índices completos, triggers ou regras financeiras.
create table profiles (
  id uuid primary key,
  display_name text not null,
  handle text unique not null,
  preferred_language text not null default 'pt' check (preferred_language in ('pt','en','es')),
  created_at timestamptz not null default now()
);

create table creator_rooms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id),
  title text not null,
  description text,
  theme jsonb not null default '{"accent":"#2684ff"}',
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table live_sessions (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references creator_rooms(id),
  title text not null,
  status text not null default 'scheduled' check (status in ('scheduled','live','ended')),
  started_at timestamptz,
  ended_at timestamptz
);

create table room_messages (
  id uuid primary key default gen_random_uuid(),
  live_session_id uuid not null references live_sessions(id),
  sender_id uuid not null references profiles(id),
  body text not null check (char_length(body) <= 1000),
  created_at timestamptz not null default now()
);

create table virtual_gifts (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  label text not null,
  animation_key text,
  active boolean not null default true
);

create table gift_events (
  id uuid primary key default gen_random_uuid(),
  live_session_id uuid not null references live_sessions(id),
  sender_id uuid not null references profiles(id),
  gift_id uuid not null references virtual_gifts(id),
  public_message text check (char_length(public_message) <= 60),
  created_at timestamptz not null default now()
);
