-- ============================================================================
-- Switch the live database to VIBE OUT PARTY.
--  1. Deletes EVERY registration/booking (cannot be undone).
--  2. Replaces the ticket types with Early Bird / Regular / VIP.
--  3. New Booking IDs start with VO- instead of KH-.
-- Settings (35-spot limit, PalmPay account) and organiser logins are kept.
-- Run once in Supabase → SQL Editor.
-- ============================================================================
begin;

delete from public.bookings;

delete from public.ticket_categories;
insert into public.ticket_categories (slug, name, price, description, sort_order, active) values
  ('early-bird', 'Early Bird', 3000, 'Limited early price', 1, true),
  ('regular',    'Regular',    4000, 'Standard entry',      2, true),
  ('vip',        'VIP',        8000, 'VIP experience',      3, true);

-- New Booking IDs: VO-XXXXXX
create or replace function public.kh_register(
  p_category_id uuid,
  p_full_name text,
  p_phone text,
  p_email text
) returns json language plpgsql security definer set search_path = public, extensions as $$
declare
  s   public.event_settings%rowtype;
  cat public.ticket_categories%rowtype;
  b   public.bookings%rowtype;
begin
  select * into s from public.event_settings where id = 1 for update;

  if not s.bookings_open then
    raise exception 'BOOKINGS_CLOSED' using errcode = 'P0001';
  end if;

  select * into cat from public.ticket_categories where id = p_category_id and active;
  if not found then
    raise exception 'INVALID_CATEGORY' using errcode = 'P0001';
  end if;

  if public.kh_taken_spots() >= s.capacity then
    raise exception 'SOLD_OUT:0' using errcode = 'P0001';
  end if;

  if exists (select 1 from public.bookings
             where status <> 'cancelled'
               and (lower(email) = lower(p_email) or phone = p_phone)) then
    raise exception 'DUPLICATE_CUSTOMER' using errcode = 'P0001';
  end if;

  insert into public.bookings (
    booking_code, access_token, checkin_code,
    category_id, category_name, unit_price, quantity, amount,
    full_name, phone, email, status
  ) values (
    'VO-' || public.kh_random_code(6),
    encode(gen_random_bytes(24), 'hex'),
    public.kh_random_code(10),
    cat.id, cat.name, cat.price, 1, cat.price,
    p_full_name, p_phone, lower(p_email), 'registered'
  ) returning * into b;

  return json_build_object(
    'id', b.id, 'booking_code', b.booking_code, 'access_token', b.access_token,
    'amount', b.amount, 'category_name', b.category_name, 'status', b.status
  );
end $$;
revoke execute on function public.kh_register(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.kh_register(uuid, text, text, text) to service_role;

commit;

-- Check: should show 0 bookings and the three ticket types
select (select count(*) from public.bookings) as bookings_left,
       (select string_agg(name || ' ₦' || price, ', ' order by sort_order) from public.ticket_categories) as ticket_types;
