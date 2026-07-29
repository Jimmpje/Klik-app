-- Klik MVP database schema
-- Voer dit uit in de Supabase SQL editor (Project -> SQL Editor -> New query)

-- 1. PROFIELEN --------------------------------------------------------------
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  age int not null check (age >= 18),
  bio text,
  interests text[] default '{}',
  city text,
  preference text,
  avatar_gradient text[] default '{"#E7B7A3","#B23A55"}',
  created_at timestamptz default now()
);

alter table profiles enable row level security;

create policy "Profielen zijn zichtbaar voor ingelogde gebruikers"
  on profiles for select
  using (auth.role() = 'authenticated');

create policy "Gebruikers mogen hun eigen profiel aanmaken"
  on profiles for insert
  with check (auth.uid() = id);

create policy "Gebruikers mogen hun eigen profiel bewerken"
  on profiles for update
  using (auth.uid() = id);

-- 2. SWIPES -------------------------------------------------------------
create table if not exists swipes (
  id bigint generated always as identity primary key,
  swiper_id uuid references profiles(id) on delete cascade not null,
  swiped_id uuid references profiles(id) on delete cascade not null,
  direction text not null check (direction in ('like', 'pass')),
  created_at timestamptz default now(),
  unique (swiper_id, swiped_id)
);

alter table swipes enable row level security;

create policy "Gebruikers zien alleen hun eigen swipes"
  on swipes for select
  using (auth.uid() = swiper_id);

create policy "Gebruikers mogen swipen"
  on swipes for insert
  with check (auth.uid() = swiper_id);

-- 3. MATCHES --------------------------------------------------------------
create table if not exists matches (
  id bigint generated always as identity primary key,
  user_a uuid references profiles(id) on delete cascade not null,
  user_b uuid references profiles(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique (user_a, user_b),
  check (user_a < user_b) -- afgedwongen consistente volgorde, zie trigger hieronder
);

alter table matches enable row level security;

create policy "Gebruikers zien matches waar ze zelf in zitten"
  on matches for select
  using (auth.uid() = user_a or auth.uid() = user_b);

-- Trigger: als twee mensen elkaar liken, maak automatisch een match aan.
create or replace function create_match_on_mutual_like()
returns trigger as $$
declare
  reciprocal_exists boolean;
  ordered_a uuid;
  ordered_b uuid;
begin
  if new.direction <> 'like' then
    return new;
  end if;

  select exists (
    select 1 from swipes
    where swiper_id = new.swiped_id
      and swiped_id = new.swiper_id
      and direction = 'like'
  ) into reciprocal_exists;

  if reciprocal_exists then
    if new.swiper_id < new.swiped_id then
      ordered_a := new.swiper_id;
      ordered_b := new.swiped_id;
    else
      ordered_a := new.swiped_id;
      ordered_b := new.swiper_id;
    end if;

    insert into matches (user_a, user_b)
    values (ordered_a, ordered_b)
    on conflict (user_a, user_b) do nothing;
  end if;

  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists trg_create_match on swipes;
create trigger trg_create_match
  after insert on swipes
  for each row execute function create_match_on_mutual_like();

-- 4. BERICHTEN --------------------------------------------------------------
create table if not exists messages (
  id bigint generated always as identity primary key,
  match_id bigint references matches(id) on delete cascade not null,
  sender_id uuid references profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);

alter table messages enable row level security;

create policy "Gebruikers zien berichten van hun eigen matches"
  on messages for select
  using (
    exists (
      select 1 from matches
      where matches.id = messages.match_id
        and (matches.user_a = auth.uid() or matches.user_b = auth.uid())
    )
  );

create policy "Gebruikers mogen berichten sturen in hun eigen matches"
  on messages for insert
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from matches
      where matches.id = messages.match_id
        and (matches.user_a = auth.uid() or matches.user_b = auth.uid())
    )
  );

-- Realtime inschakelen voor de chatfunctie
alter publication supabase_realtime add table messages;

-- 5. BLOKKEREN & RAPPORTEREN ------------------------------------------------
create table if not exists blocks (
  id bigint generated always as identity primary key,
  blocker_id uuid references profiles(id) on delete cascade not null,
  blocked_id uuid references profiles(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique (blocker_id, blocked_id)
);

alter table blocks enable row level security;

create policy "Gebruikers zien hun eigen blokkades"
  on blocks for select using (auth.uid() = blocker_id);

create policy "Gebruikers mogen blokkeren"
  on blocks for insert with check (auth.uid() = blocker_id);

create table if not exists reports (
  id bigint generated always as identity primary key,
  reporter_id uuid references profiles(id) on delete cascade not null,
  reported_id uuid references profiles(id) on delete cascade not null,
  reason text,
  created_at timestamptz default now()
);

alter table reports enable row level security;

create policy "Gebruikers mogen rapporteren"
  on reports for insert with check (auth.uid() = reporter_id);

-- LET OP (MVP-vereenvoudiging):
-- De huidige "profiles select"-policy laat alle ingelogde gebruikers alle profielen zien.
-- Voordat je live gaat, wil je hier waarschijnlijk aan toevoegen dat geblokkeerde
-- gebruikers elkaar niet meer zien (join met de blocks-tabel in fetchDeck()).
