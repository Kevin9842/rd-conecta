-- Sprint 1: wallet (HU04) and simulated top-up (HU05).
-- Run once in Supabase: SQL Editor -> paste -> Run.

create table public.wallets (
  user_id uuid primary key references auth.users on delete cascade,
  balance numeric(10, 2) not null default 0 check (balance >= 0)
);

-- Every movement is stored now so HU11 (history) has the Sprint 1 top-ups too.
create table public.transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  type text not null check (type in ('top_up', 'metro_payment')),
  amount numeric(10, 2) not null check (amount > 0),
  created_at timestamptz not null default now()
);

alter table public.wallets enable row level security;
alter table public.transactions enable row level security;

-- Users can only read their own rows. No insert/update policies: writes go through top_up().
create policy "read own wallet" on public.wallets
  for select using ((select auth.uid()) = user_id);
create policy "read own transactions" on public.transactions
  for select using ((select auth.uid()) = user_id);

-- HU01: every new account starts with a wallet at 0.
create function public.create_wallet() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.wallets (user_id) values (new.id);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_wallet();

-- HU05: simulated top-up. One transaction, row-level update, so two top-ups at once both count.
create function public.top_up(p_amount numeric) returns numeric
language plpgsql security definer set search_path = '' as $$
declare
  new_balance numeric;
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;
  if p_amount is null or p_amount <= 0 or p_amount > 10000 or p_amount <> round(p_amount, 2) then
    raise exception 'invalid_amount';
  end if;

  update public.wallets set balance = balance + p_amount
    where user_id = auth.uid()
    returning balance into new_balance;
  if new_balance is null then
    raise exception 'wallet_not_found';
  end if;

  insert into public.transactions (user_id, type, amount)
    values (auth.uid(), 'top_up', p_amount);

  return new_balance;
end $$;

revoke execute on function public.top_up(numeric) from public, anon;
grant execute on function public.top_up(numeric) to authenticated;
