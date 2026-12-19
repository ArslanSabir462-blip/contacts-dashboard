create table if not exists public.contacts (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  phone       text not null,
  location    text not null,
  avatar_url  text,
  created_at  timestamptz not null default now()
);

alter table public.contacts enable row level security;

drop policy if exists "demo_select_contacts" on public.contacts;
drop policy if exists "demo_insert_contacts" on public.contacts;
drop policy if exists "demo_update_contacts" on public.contacts;
drop policy if exists "demo_delete_contacts" on public.contacts;

create policy "demo_select_contacts" on public.contacts
  for select to anon, authenticated using (true);

create policy "demo_insert_contacts" on public.contacts
  for insert to anon, authenticated with check (true);

create policy "demo_update_contacts" on public.contacts
  for update to anon, authenticated using (true) with check (true);

create policy "demo_delete_contacts" on public.contacts
  for delete to anon, authenticated using (true);

insert into public.contacts (name, email, phone, location, avatar_url, created_at)
select v.name, v.email, v.phone, v.location, v.avatar_url, v.created_at
from (values
  ('Anna M. Hines',     'anna.hines@example.com',     '(+1)-555-1564-261', 'Burr Ridge/Illinois',    'https://randomuser.me/api/portraits/women/44.jpg', now() - interval '0 minutes'),
  ('Candice F. Gilmore','candice.gilmore@example.com','(+257)-755-5532-588','Roselle/Illinois',      'https://randomuser.me/api/portraits/women/12.jpg', now() - interval '1 minutes'),
  ('Vanessa R. Davis',  'vanessa.davis@example.com',  '(+1)-441-5558-183', 'Wann/Oklahoma',          'https://randomuser.me/api/portraits/women/65.jpg', now() - interval '2 minutes'),
  ('Judith H. Fritsche','judith.fritsche@example.com','(+57)-305-5579-759','Sullivan/Kentucky',      'https://randomuser.me/api/portraits/women/33.jpg', now() - interval '3 minutes'),
  ('Peter T. Smith',    'peter.smith@example.com',    '(+33)-655-5187-093','Yreka/California',       'https://randomuser.me/api/portraits/men/22.jpg',   now() - interval '4 minutes'),
  ('Emmanuel J. Delcid','emmanuel.delcid@example.com','(+30)-693-5553-637','Atlanta/Georgia',         'https://randomuser.me/api/portraits/men/11.jpg',   now() - interval '5 minutes'),
  ('William J. Cook',   'william.cook@example.com',   '(+91)-855-5446-150','Rosenberg/Texas',        'https://randomuser.me/api/portraits/men/36.jpg',   now() - interval '6 minutes'),
  ('Martin D. Peters',  'martin.peters@example.com',  '(+61)-455-5943-132','Youngstown/Ohio',        'https://randomuser.me/api/portraits/men/85.jpg',   now() - interval '7 minutes')
) as v(name, email, phone, location, avatar_url, created_at)
where not exists (select 1 from public.contacts);
