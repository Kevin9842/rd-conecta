-- Sprint 2: OMSA / Teleférico payments (HU07) and transaction notices (HU12).
-- Run once in Supabase: SQL Editor -> paste -> Run.

alter table public.transactions
  drop constraint if exists transactions_type_check;

alter table public.transactions
  add column if not exists description text;

alter table public.transactions
  add constraint transactions_type_check
  check (type in ('top_up', 'metro_payment', 'omsa_payment', 'cable_car_payment'));

alter table public.transactions
  add column if not exists balance_after numeric(10, 2);

-- HU05 + HU12: atomically credit the wallet, save the transaction, and return its receipt id.
create or replace function public.top_up_with_receipt(p_amount numeric) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_new_balance numeric;
  v_transaction_id bigint;
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;
  if p_amount is null or p_amount <= 0 or p_amount > 10000 or p_amount <> round(p_amount, 2) then
    raise exception 'invalid_amount';
  end if;

  update public.wallets
  set balance = balance + p_amount
  where user_id = auth.uid()
  returning balance into v_new_balance;

  if v_new_balance is null then
    raise exception 'wallet_not_found';
  end if;

  insert into public.transactions (user_id, type, amount, description, balance_after)
  values (auth.uid(), 'top_up', p_amount, 'Recarga de billetera', v_new_balance)
  returning id into v_transaction_id;

  return jsonb_build_object(
    'transaction_id', v_transaction_id,
    'amount', p_amount,
    'new_balance', v_new_balance
  );
end $$;

revoke execute on function public.top_up_with_receipt(numeric) from public, anon;
grant execute on function public.top_up_with_receipt(numeric) to authenticated;

-- HU06 + HU07 + HU12: debit the selected transport fare and record its service label.
-- The MVP fare is RD$35 for Metro, OMSA, and Teleférico.
create or replace function public.pay_public_transport(p_service text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_fare constant numeric := 35.00;
  v_new_balance numeric;
  v_transaction_id bigint;
  v_type text;
  v_description text;
begin
  if auth.uid() is null then
    raise exception 'not_authenticated';
  end if;

  case p_service
    when 'metro_line_1' then
      v_type := 'metro_payment';
      v_description := 'Metro · Línea 1';
    when 'metro_line_2' then
      v_type := 'metro_payment';
      v_description := 'Metro · Línea 2';
    when 'omsa' then
      v_type := 'omsa_payment';
      v_description := 'OMSA';
    when 'teleferico' then
      v_type := 'cable_car_payment';
      v_description := 'Teleférico';
    else
      raise exception 'invalid_service';
  end case;

  update public.wallets
  set balance = balance - v_fare
  where user_id = auth.uid() and balance >= v_fare
  returning balance into v_new_balance;

  if v_new_balance is null then
    raise exception 'insufficient_balance';
  end if;

  insert into public.transactions (user_id, type, amount, description, balance_after)
  values (auth.uid(), v_type, v_fare, v_description, v_new_balance)
  returning id into v_transaction_id;

  return jsonb_build_object(
    'transaction_id', v_transaction_id,
    'amount', v_fare,
    'new_balance', v_new_balance,
    'description', v_description
  );
end $$;

revoke execute on function public.pay_public_transport(text) from public, anon;
grant execute on function public.pay_public_transport(text) to authenticated;
