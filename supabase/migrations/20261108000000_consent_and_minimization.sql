-- Legal groundwork:
--   * Keeps a record of who agreed to which version of the Terms and Privacy Policy.
--   * Lets people choose their profile's visibility while signing up.
--   * Stops keeping data from the Discogs API (its terms restrict it): only a link to the release stays.

-- ---------------------------------------------------------------------------------------------
-- Consent records. Not reachable through the API, and removed along with the account.
-- ---------------------------------------------------------------------------------------------

create table private.consents (
  user_id uuid not null references auth.users (id) on delete cascade,
  terms_version text not null
    constraint terms_version_length check (char_length(terms_version) between 1 and 20),
  accepted_at timestamptz not null default now(),
  primary key (user_id, terms_version)
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  version text := nullif(trim(new.raw_user_meta_data ->> 'terms_version'), '');
begin
  insert into public.profiles (id, username, display_name, visibility)
  values (
    new.id,
    lower(trim(new.raw_user_meta_data ->> 'username')),
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'visibility', ''), 'members')
  );
  if version is not null then
    insert into private.consents (user_id, terms_version) values (new.id, version);
  end if;
  return new;
end;
$$;

-- Has the signed-in user agreed to this version? If not, the site asks before going any further.
create function public.terms_accepted(p_version text) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from private.consents where user_id = auth.uid() and terms_version = p_version
  );
$$;

create function public.accept_terms(p_version text) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in.';
  end if;
  insert into private.consents (user_id, terms_version) values (auth.uid(), p_version)
  on conflict do nothing;
end;
$$;

revoke execute on function public.terms_accepted(text), public.accept_terms(text) from public, anon, authenticated;
grant execute on function public.terms_accepted(text), public.accept_terms(text) to authenticated;

-- ---------------------------------------------------------------------------------------------
-- Discogs: keep the link, drop the rest, and stop allowing covers hosted there.
-- ---------------------------------------------------------------------------------------------

update public.records
set data = case
  when data -> 'discogs' ->> 'url' is null then data - 'discogs'
  else jsonb_set(data, '{discogs}', jsonb_build_object('url', data -> 'discogs' -> 'url'))
end
where data ? 'discogs';

update public.records
set data = data - 'coverUrl'
where data ->> 'coverUrl' ~ '^https://i\.discogs\.com/';

alter table public.records drop constraint record_data_cover;
alter table public.records add constraint record_data_cover check (
  data ->> 'coverUrl' is null
  or data ->> 'coverUrl' ~ '^https://(coverartarchive\.org|([a-z0-9-]+\.)*archive\.org)/'
);
