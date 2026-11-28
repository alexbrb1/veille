-- Veille : sauvegarde en ligne de la progression (Supabase / Postgres).
-- Une ligne par profil. La table n'est lisible par personne directement :
-- tout passe par les deux fonctions, qui exigent le code personnel du profil.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.veille_profils (
  nom text primary key,                 -- prénom en minuscules
  code text not null,                   -- code personnel, haché (bcrypt)
  donnees jsonb not null,
  maj timestamptz not null default now()
);
alter table public.veille_profils enable row level security; -- aucune règle : accès direct refusé

-- Rend la progression, null si le prénom n'existe pas, erreur « code » si le code est faux.
create or replace function public.veille_lire(p_nom text, p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare l public.veille_profils;
begin
  select * into l from public.veille_profils where nom = lower(trim(p_nom));
  if not found then return null; end if;
  if l.code <> extensions.crypt(p_code, l.code) then raise exception 'code'; end if;
  return l.donnees;
end $$;

-- Crée le profil (avec le code d'accès du site) ou le met à jour (avec son code personnel).
create or replace function public.veille_ecrire(p_nom text, p_code text, p_donnees jsonb, p_acces text default null) returns void
language plpgsql security definer set search_path = '' as $$
declare l public.veille_profils; n text := lower(trim(p_nom));
begin
  if length(n) not between 1 and 20 or length(p_code) not between 4 and 30 or pg_column_size(p_donnees) > 300000 then raise exception 'refus'; end if;
  select * into l from public.veille_profils where nom = n;
  if not found then
    if upper(p_acces) is distinct from '69EM' then raise exception 'acces'; end if;
    if (select count(*) from public.veille_profils) >= 300 then raise exception 'plein'; end if; -- garde-fou contre le remplissage
    insert into public.veille_profils (nom, code, donnees) values (n, extensions.crypt(p_code, extensions.gen_salt('bf')), p_donnees);
  elsif l.code <> extensions.crypt(p_code, l.code) then raise exception 'code';
  else update public.veille_profils set donnees = p_donnees, maj = now() where nom = n;
  end if;
end $$;

revoke all on function public.veille_lire(text, text), public.veille_ecrire(text, text, jsonb, text) from public;
grant execute on function public.veille_lire(text, text), public.veille_ecrire(text, text, jsonb, text) to anon;
