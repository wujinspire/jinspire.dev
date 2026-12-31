create schema private;

create table private.subscribers (
    email text primary key check (
        length(email) <= 254
        and email ~ '^[a-z0-9!#$%&''*+/=?^_`{|}~.-]{1,64}@[a-z0-9.-]+$'
        and split_part(email, '@', 2) ~ '^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$'
        and email !~ '(^\.|\.\.|\.@)'
    ),
    language text not null,
    subscribed_at timestamptz not null default now()
);

alter table private.subscribers enable row level security;
grant usage on schema private to anon;
grant insert (email, language) on private.subscribers to anon;
create policy "Subscribe" on private.subscribers for insert to anon
    with check (language in ('en', 'zh'));

create function public.subscribe(email text, language text)
returns void
language sql
set search_path = ''
as $$
    insert into private.subscribers (email, language)
    values (lower(trim($1)), $2)
    on conflict do nothing;
$$;

revoke execute on function public.subscribe from public, authenticated;
grant execute on function public.subscribe to anon;

create function public.subscriptions_open()
returns boolean
language sql stable
set search_path = ''
as $$
    select has_function_privilege('public.subscribe(text, text)', 'execute');
$$;
