-- Veille : sauvegarde en ligne de la progression (Supabase / Postgres).
-- Une ligne par profil. La table n'est lisible par personne directement :
-- tout passe par veille_lire et veille_ecrire, qui exigent le code personnel du profil.
-- Les fonctions rendent un état au lieu de lever une erreur : une erreur annulerait le compteur d'échecs.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.veille_profils (
  nom text primary key,                 -- prénom en minuscules
  code text not null,                   -- code personnel, haché (bcrypt)
  donnees jsonb not null,
  maj timestamptz not null default now(),
  echecs int not null default 0,        -- codes faux d'affilée
  bloque timestamptz                    -- profil refusé jusqu'à cette heure
);
alter table public.veille_profils enable row level security; -- aucune règle : accès direct refusé

-- Vérifie le code d'un profil : 'ok', 'absent', 'code' (faux) ou 'bloque'.
-- Cinq codes faux d'affilée bloquent le profil un quart d'heure ; un code juste remet le compteur à zéro.
create or replace function public.veille_verifier(p_nom text, p_code text) returns text
language plpgsql security definer set search_path = '' as $$
declare l public.veille_profils;
begin
  select * into l from public.veille_profils where nom = p_nom for update;
  if not found then return 'absent'; end if;
  if l.bloque is not null and l.bloque > now() then return 'bloque'; end if;
  if p_code is not null and l.code = extensions.crypt(p_code, l.code) then
    if l.echecs > 0 then update public.veille_profils set echecs = 0, bloque = null where nom = p_nom; end if;
    return 'ok';
  end if;
  update public.veille_profils set echecs = echecs + 1,
    bloque = case when echecs + 1 >= 5 then now() + interval '15 minutes' end where nom = p_nom;
  return 'code';
end $$;

-- Rend { etat, donnees } : la progression seulement si etat = 'ok'.
create or replace function public.veille_lire(p_nom text, p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare n text := lower(trim(p_nom)); e text := 'absent';
begin
  if n is not null then e := public.veille_verifier(n, p_code); end if;
  return jsonb_build_object('etat', e, 'donnees',
    case when e = 'ok' then (select donnees from public.veille_profils where nom = n) end);
end $$;

-- Crée le profil (avec le code d'accès du site) ou le met à jour (avec son code personnel). Rend l'état.
create or replace function public.veille_ecrire(p_nom text, p_code text, p_donnees jsonb, p_acces text default null) returns text
language plpgsql security definer set search_path = '' as $$
declare n text := lower(trim(p_nom)); e text;
begin
  if n is null or p_code is null or p_donnees is null or length(n) not between 1 and 20
    or length(p_code) not between 6 and 30 or pg_column_size(p_donnees) > 300000 then return 'refus'; end if;
  e := public.veille_verifier(n, p_code);
  if e = 'absent' then
    if upper(p_acces) is distinct from '69EM' then return 'acces'; end if;
    if (select count(*) from public.veille_profils) >= 300 then return 'plein'; end if; -- garde-fou contre le remplissage
    insert into public.veille_profils (nom, code, donnees) values (n, extensions.crypt(p_code, extensions.gen_salt('bf', 10)), p_donnees);
    return 'ok';
  elsif e = 'ok' then
    update public.veille_profils set donnees = p_donnees, maj = now() where nom = n;
  end if;
  return e;
end $$;

revoke all on function public.veille_verifier(text, text), public.veille_lire(text, text),
  public.veille_ecrire(text, text, jsonb, text) from public, anon, authenticated;
grant execute on function public.veille_lire(text, text), public.veille_ecrire(text, text, jsonb, text) to anon;

-- Garde-fou avant chaque requête de l'API : refuse les en-têtes qui peuvent faire annuler la transaction
-- après coup (Prefer, réponse « singulière »), pour que le compteur d'échecs ne puisse pas être effacé.
create or replace function public.veille_garde() returns void
language plpgsql set search_path = '' as $$
declare h json := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json;
begin
  if coalesce(h->>'prefer', '') <> '' or coalesce(h->>'accept', '') ilike '%vnd.pgrst%' then
    raise exception 'refus' using errcode = '22023';
  end if;
end $$;
grant execute on function public.veille_garde() to anon;
alter role authenticator set pgrst.db_pre_request = 'public.veille_garde';
notify pgrst, 'reload config';
