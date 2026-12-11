-- Sprint 1 & 2: Identity linking (HU03), Metro payment (HU06), and Transaction details (HU11).
-- Run once in Supabase: SQL Editor -> paste -> Run.

alter table public.transactions
  add column if not exists description text;

-- HU03: Cédula linking (no chip data stored; only normalized reference + masked display).
create table if not exists public.identities (
  user_id uuid primary key references auth.users on delete cascade,
  cedula text not null unique check (cedula ~ '^\d{11}$'),
  cedula_masked text not null,
  verified_at timestamptz not null default now()
);

alter table public.identities enable row level security;

create policy "read own identity" on public.identities
  for select using ((select auth.uid()) = user_id);

-- Validates Dominican cédula (11 digits + JCE check digit) and links it to the user.
create or replace function public.link_cedula(p_cedula text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_clean text := regexp_replace(coalesce(p_cedula, ''), '\D', '', 'g');
  v_sum integer := 0;
  v_digit integer;
  v_weight integer;
  v_check integer;
  v_masked text;
  i integer;
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;

  if length(v_clean) <> 11 then
    raise exception 'invalid_cedula';
  end if;

  -- JCE Luhn check digit on first 10 digits
  for i in 1..10 loop
    v_digit := substr(v_clean, i, 1)::integer;
    v_weight := case when i % 2 = 1 then 1 else 2 end;
    v_digit := v_digit * v_weight;
    if v_digit >= 10 then
      v_digit := (v_digit / 10) + (v_digit % 10);
    end if;
    v_sum := v_sum + v_digit;
  end loop;

  v_check := (10 - (v_sum % 10)) % 10;
  if v_check <> substr(v_clean, 11, 1)::integer then
    raise exception 'invalid_cedula';
  end if;

  if exists (select 1 from public.identities where user_id = auth.uid()) then
    raise exception 'user_already_linked';
  end if;

  if exists (select 1 from public.identities where cedula = v_clean) then
    raise exception 'cedula_already_linked';
  end if;

  v_masked := '***-****' || substr(v_clean, 8, 3) || '-' || substr(v_clean, 11, 1);

  insert into public.identities (user_id, cedula, cedula_masked)
  values (auth.uid(), v_clean, v_masked);

  return v_masked;
end $$;

revoke execute on function public.link_cedula(text) from public, anon;
grant execute on function public.link_cedula(text) to authenticated;

-- HU06: Metro payment (RD$ 35.00). Atomic balance check + deduction + history entry.
create or replace function public.pay_metro(p_line text default 'Línea 1') returns numeric
language plpgsql security definer set search_path = '' as $$
declare
  v_fare constant numeric := 35.00;
  v_new_balance numeric;
  v_line text := coalesce(nullif(trim(p_line), ''), 'Línea 1');
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;

  update public.wallets
  set balance = balance - v_fare
  where user_id = auth.uid() and balance >= v_fare
  returning balance into v_new_balance;

  if v_new_balance is null then
    raise exception 'insufficient_balance';
  end if;

  insert into public.transactions (user_id, type, amount, description)
  values (auth.uid(), 'metro_payment', v_fare, 'Metro · ' || v_line);

  return v_new_balance;
end $$;

revoke execute on function public.pay_metro(text) from public, anon;
grant execute on function public.pay_metro(text) to authenticated;

