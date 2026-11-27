-- =====================================================================
-- IMRAN AUTOS — database setup for Supabase
-- Run this whole file ONCE in Supabase -> SQL Editor -> New query -> Run.
-- It creates the tables, the security rules (only the admin can change
-- products, posts, prices...), the photo storage, and starter data.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. People: every login gets a profile. role = 'admin' for the owner.
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users on delete cascade,
  full_name  text,
  phone      text,
  role       text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- New sign-up -> profile row with the name/phone they typed.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Customers may edit their name/phone but never make themselves admin.
-- (auth.uid() is empty in the Supabase SQL Editor, so the owner can still be
-- made admin there; website users always have one.)
create or replace function public.protect_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null and not public.is_admin() then
    new.role := old.role;
  end if;
  return new;
end;
$$;
drop trigger if exists profiles_protect_role on public.profiles;
create trigger profiles_protect_role before update on public.profiles
  for each row execute function public.protect_role();

-- ---------------------------------------------------------------------
-- 2. Website settings (one row): phone, address, map, social links, logo
-- ---------------------------------------------------------------------
create table if not exists public.settings (
  id         int primary key default 1 check (id = 1),
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. Content the admin manages
-- ---------------------------------------------------------------------
create table if not exists public.products (
  id             uuid primary key default gen_random_uuid(),
  name_en        text not null,
  name_bn        text,
  category       text not null default 'ATV',
  status         text not null default 'in_stock'
                 check (status in ('in_stock', 'out_of_stock', 'new_arrival', 'coming_soon')),
  price          numeric,            -- blank = "Call for price"
  price_note     text,               -- e.g. "Starting from", "Negotiable"
  short_en       text,
  short_bn       text,
  description_en text,
  description_bn text,
  specs          jsonb not null default '[]'::jsonb,   -- [{"label": "Engine", "value": "230cc"}]
  images         text[] not null default '{}',
  video_url      text,
  featured       boolean not null default false,
  sort_order     int not null default 0,
  is_published   boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null default 'news' check (kind in ('news', 'blog')),
  title_en     text not null,
  title_bn     text,
  body_en      text,
  body_bn      text,
  cover_image  text,
  is_published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at   timestamptz not null default now()
);

create table if not exists public.videos (
  id           uuid primary key default gen_random_uuid(),
  url          text not null,       -- YouTube, Facebook, TikTok or Instagram link
  title_en     text,
  title_bn     text,
  is_published boolean not null default true,
  created_at   timestamptz not null default now()
);

create table if not exists public.faqs (
  id           uuid primary key default gen_random_uuid(),
  question_en  text not null,
  question_bn  text,
  answer_en    text not null,
  answer_bn    text,
  sort_order   int not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now()
);

create table if not exists public.reviews (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users on delete set null,
  name         text not null,
  rating       int not null default 5 check (rating between 1 and 5),
  body         text not null,
  product_name text,
  source       text not null default 'Website',
  is_published boolean not null default false,   -- admin approves first
  created_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 4. What customers send: bookings, order requests, messages
-- ---------------------------------------------------------------------
create table if not exists public.bookings (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid references auth.users on delete set null,
  product_id     uuid references public.products on delete set null,
  product_name   text,
  name           text not null,
  phone          text not null,
  email          text,
  preferred_date date,
  preferred_time text,
  notes          text,
  status         text not null default 'new'
                 check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  admin_reply    text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.orders (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references auth.users on delete set null,
  product_id   uuid references public.products on delete set null,
  product_name text,
  quantity     int not null default 1 check (quantity > 0),
  name         text not null,
  phone        text not null,
  email        text,
  address      text,
  notes        text,
  status       text not null default 'new'
               check (status in ('new', 'contacted', 'confirmed', 'delivered', 'cancelled')),
  admin_reply  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users on delete set null,
  name        text not null,
  email       text,
  phone       text,
  message     text not null,
  status      text not null default 'new' check (status in ('new', 'replied', 'closed')),
  admin_reply text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- keep updated_at current
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end;
$$;
do $$
declare t text;
begin
  foreach t in array array['products', 'bookings', 'orders', 'messages', 'settings'] loop
    execute format('drop trigger if exists touch_%1$s on public.%1$s', t);
    execute format('create trigger touch_%1$s before update on public.%1$s
                    for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- 5. Security rules (Row Level Security)
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.settings enable row level security;
alter table public.products enable row level security;
alter table public.posts    enable row level security;
alter table public.videos   enable row level security;
alter table public.faqs     enable row level security;
alter table public.reviews  enable row level security;
alter table public.bookings enable row level security;
alter table public.orders   enable row level security;
alter table public.messages enable row level security;

-- profiles
drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles update own or admin" on public.profiles;
create policy "profiles update own or admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin());

-- settings: everyone reads, admin writes
drop policy if exists "settings public read" on public.settings;
create policy "settings public read" on public.settings for select using (true);
drop policy if exists "settings admin write" on public.settings;
create policy "settings admin write" on public.settings
  for all using (public.is_admin()) with check (public.is_admin());

-- products / posts / videos / faqs: public sees published, admin does everything
do $$
declare t text;
begin
  foreach t in array array['products', 'posts', 'videos', 'faqs'] loop
    execute format('drop policy if exists "%1$s public read" on public.%1$s', t);
    execute format('create policy "%1$s public read" on public.%1$s
                    for select using (is_published or public.is_admin())', t);
    execute format('drop policy if exists "%1$s admin write" on public.%1$s', t);
    execute format('create policy "%1$s admin write" on public.%1$s
                    for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- reviews: public sees approved; logged-in customers submit (unapproved); admin manages
drop policy if exists "reviews read" on public.reviews;
create policy "reviews read" on public.reviews
  for select using (is_published or user_id = auth.uid() or public.is_admin());
drop policy if exists "reviews customer submit" on public.reviews;
create policy "reviews customer submit" on public.reviews
  for insert with check (
    public.is_admin() or (auth.uid() is not null and user_id = auth.uid() and is_published = false)
  );
drop policy if exists "reviews admin update" on public.reviews;
create policy "reviews admin update" on public.reviews
  for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "reviews admin delete" on public.reviews;
create policy "reviews admin delete" on public.reviews
  for delete using (public.is_admin());

-- bookings & orders: logged-in customers create and see their own; admin sees and answers all
do $$
declare t text;
begin
  foreach t in array array['bookings', 'orders'] loop
    execute format('drop policy if exists "%1$s read own or admin" on public.%1$s', t);
    execute format('create policy "%1$s read own or admin" on public.%1$s
                    for select using (user_id = auth.uid() or public.is_admin())', t);
    execute format('drop policy if exists "%1$s customer create" on public.%1$s', t);
    execute format('create policy "%1$s customer create" on public.%1$s
                    for insert with check (auth.uid() is not null and user_id = auth.uid()
                                           and status = ''new'' and admin_reply is null)', t);
    execute format('drop policy if exists "%1$s admin update" on public.%1$s', t);
    execute format('create policy "%1$s admin update" on public.%1$s
                    for update using (public.is_admin()) with check (public.is_admin())', t);
    execute format('drop policy if exists "%1$s admin delete" on public.%1$s', t);
    execute format('create policy "%1$s admin delete" on public.%1$s
                    for delete using (public.is_admin())', t);
  end loop;
end $$;

-- messages: anyone can send (no login needed); sender sees own; admin answers
drop policy if exists "messages anyone send" on public.messages;
create policy "messages anyone send" on public.messages
  for insert with check (
    status = 'new' and admin_reply is null and (user_id is null or user_id = auth.uid())
  );
drop policy if exists "messages read own or admin" on public.messages;
create policy "messages read own or admin" on public.messages
  for select using ((user_id is not null and user_id = auth.uid()) or public.is_admin());
drop policy if exists "messages admin update" on public.messages;
create policy "messages admin update" on public.messages
  for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "messages admin delete" on public.messages;
create policy "messages admin delete" on public.messages
  for delete using (public.is_admin());

-- ---------------------------------------------------------------------
-- 6. Photo storage: public bucket "media"; only the admin uploads
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects
  for select using (bucket_id = 'media');
drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());

-- ---------------------------------------------------------------------
-- 7. Starter data (from the business's Google listing and Facebook posts).
--    The owner should check prices and stock in the admin panel.
-- ---------------------------------------------------------------------
insert into public.settings (id, data) values (1, jsonb_build_object(
  'business_name', 'Imran Autos',
  'owner_name', 'Imran Hossain',
  'tagline_en', 'We import & supply all kinds of ATV, UTV, go-kart, golf cart and other off-roading vehicles.',
  'tagline_bn', 'আমরা সব ধরনের এটিভি, ইউটিভি, গো-কার্ট, গলফ কার্ট ও অন্যান্য অফ-রোড যানবাহন আমদানি ও সরবরাহ করি।',
  'about_en', 'Imran Autos (ATV Quad Bike BD) imports and sells off-road and leisure vehicles in Bangladesh: ATV quad bikes from 110cc to 250cc, UTVs, go-karts, golf carts, electric buggies and electric scooters. Visit our showroom in Dhaka to see the vehicles in person. Delivery is available across Bangladesh at additional cost.',
  'about_bn', 'ইমরান অটোস (ATV Quad Bike BD) বাংলাদেশে অফ-রোড ও বিনোদনমূলক যানবাহন আমদানি ও বিক্রয় করে: ১১০সিসি থেকে ২৫০সিসি এটিভি কোয়াড বাইক, ইউটিভি, গো-কার্ট, গলফ কার্ট, ইলেকট্রিক বাগি ও ইলেকট্রিক স্কুটার। গাড়িগুলো সরাসরি দেখতে ঢাকায় আমাদের শোরুমে আসুন। অতিরিক্ত খরচে সারা বাংলাদেশে ডেলিভারি দেওয়া হয়।',
  'phone', '+880 1998-541824',
  'whatsapp', '8801998541824',
  'email', 'imranshupto@gmail.com',
  'address_en', '389/2, Zafrabad (Ittadir Mor), Mohammadpur, Dhaka-1207',
  'address_bn', '৩৮৯/২, জাফরাবাদ (ইত্তাদির মোড়), মোহাম্মদপুর, ঢাকা-১২০৭',
  'map_query', '23.7522773,90.36309',
  'map_link', 'https://www.google.com/maps/search/?api=1&query=Imran+Autos+Jafrabad+Dhaka',
  'hours_en', '',
  'hours_bn', '',
  'facebook', 'https://www.facebook.com/hotdim',
  'facebook_2', 'https://www.facebook.com/p/Imran-Autos-100064819422894/',
  'messenger', 'https://m.me/hotdim',
  'instagram', 'https://www.instagram.com/imranautosltd',
  'tiktok', 'https://www.tiktok.com/@imranautos.atvquadbikebd',
  'youtube', 'https://www.youtube.com/@imranautos',
  'google_reviews', 'https://www.google.com/maps/search/?api=1&query=Imran+Autos+Jafrabad+Dhaka',
  'logo_url', '',
  'hero_image_url', '',
  'announcement_en', '',
  'announcement_bn', ''
))
on conflict (id) do nothing;

insert into public.products (name_en, name_bn, category, status, price, short_en, short_bn, description_en, specs, featured, sort_order)
select * from (values
  ('Electric Racing Drift Go-Kart', 'ইলেকট্রিক রেসিং ড্রিফট গো-কার্ট', 'Go-Kart', 'in_stock', 300000::numeric,
   '2-seater electric buggy for racing, drifting and fun.',
   'রেসিং, ড্রিফটিং ও আনন্দের জন্য ২-সিটের ইলেকট্রিক বাগি।',
   'A powerful 2-seater, 4-wheel electric buggy built for racing, drifting and recreational fun. Brand new, imported from China, ready stock in Dhaka.',
   '[{"label":"Seats","value":"2"},{"label":"Motor","value":"1500W"},{"label":"Battery","value":"60V 30Ah"},{"label":"Speed modes","value":"3"}]'::jsonb,
   true, 1),
  ('Dinox 230cc ATV Quad Bike', 'ডাইনক্স ২৩০সিসি এটিভি কোয়াড বাইক', 'ATV', 'in_stock', null,
   'Rugged 4-wheel ATV for off-road adventure. Available in 2 colours.',
   'অফ-রোড অ্যাডভেঞ্চারের জন্য শক্তিশালী ৪-চাকার এটিভি। ২টি রঙে পাওয়া যায়।',
   'Made for those who love adventure and want to go beyond the usual roads, with a powerful engine and a rugged 4-wheel design.',
   '[{"label":"Engine","value":"230cc"},{"label":"Wheels","value":"4"},{"label":"Colours","value":"2"}]'::jsonb,
   true, 2),
  ('Willys Mini Jeep 200cc', 'উইলিস মিনি জিপ ২০০সিসি', 'Jeep / UTV', 'new_arrival', null,
   'Mini jeep imported exclusively by Imran Autos.',
   'ইমরান অটোস কর্তৃক একচেটিয়াভাবে আমদানিকৃত মিনি জিপ।',
   'Willys-style mini jeep with a 200cc engine, imported exclusively by Imran Autos.',
   '[{"label":"Engine","value":"200cc"}]'::jsonb,
   true, 3),
  ('City E-Scooter (Foldable)', 'সিটি ই-স্কুটার (ভাঁজযোগ্য)', 'E-Scooter', 'new_arrival', null,
   'Compact, foldable electric scooter for everyday travel.',
   'প্রতিদিনের যাতায়াতের জন্য ছোট, ভাঁজযোগ্য ইলেকট্রিক স্কুটার।',
   'A compact, foldable electric scooter for convenient everyday travel — to work, to university or around the city.',
   '[{"label":"Type","value":"Foldable"}]'::jsonb,
   true, 4)
) as v
where not exists (select 1 from public.products);

insert into public.faqs (question_en, question_bn, answer_en, answer_bn, sort_order)
select * from (values
  ('Where is your showroom?', 'আপনাদের শোরুম কোথায়?',
   'Ittadir More, Jafrabad – Sankar Road, Dhaka 1207. Call 01998-541824 before you come and we will have the vehicle ready.',
   'ইত্তাদির মোড়, জাফরাবাদ – শংকর রোড, ঢাকা ১২০৭। আসার আগে ০১৯৯৮-৫৪১৮২৪ নম্বরে ফোন দিন, আমরা গাড়ি প্রস্তুত রাখব।', 1),
  ('Do you deliver outside Dhaka?', 'ঢাকার বাইরে ডেলিভারি দেন?',
   'Yes. Delivery is available across Bangladesh at additional cost.',
   'হ্যাঁ। অতিরিক্ত খরচে সারা বাংলাদেশে ডেলিভারি দেওয়া হয়।', 2),
  ('What vehicles do you sell?', 'আপনারা কী কী গাড়ি বিক্রি করেন?',
   'ATV quad bikes (110cc to 250cc), UTVs, go-karts, golf carts, electric buggies, mini jeeps and electric scooters. See the Products page for what is in stock now.',
   'এটিভি কোয়াড বাইক (১১০সিসি থেকে ২৫০সিসি), ইউটিভি, গো-কার্ট, গলফ কার্ট, ইলেকট্রিক বাগি, মিনি জিপ ও ইলেকট্রিক স্কুটার। এখন কী স্টকে আছে তা পণ্য পাতায় দেখুন।', 3),
  ('How do I order?', 'কীভাবে অর্ডার করব?',
   'Log in, open a product and press "Order". We will call you to confirm the price, payment and delivery. You can also simply call us.',
   'লগইন করে পণ্যটি খুলুন এবং "অর্ডার" চাপুন। দাম, পেমেন্ট ও ডেলিভারি নিশ্চিত করতে আমরা আপনাকে ফোন করব। চাইলে সরাসরি ফোনও করতে পারেন।', 4),
  ('Can I see or test a vehicle before buying?', 'কেনার আগে গাড়ি দেখা বা চালিয়ে দেখা যাবে?',
   'Yes. Log in and use "Book a visit" to choose a day and time, or call us.',
   'হ্যাঁ। লগইন করে "ভিজিট বুক করুন" থেকে দিন ও সময় বেছে নিন, অথবা আমাদের ফোন করুন।', 5)
) as v
where not exists (select 1 from public.faqs);

-- ---------------------------------------------------------------------
-- 8. Make the owner the admin (run AFTER he has signed up on the website):
--
--   update public.profiles set role = 'admin'
--   where id = (select id from auth.users where email = 'imranshupto@gmail.com');
-- ---------------------------------------------------------------------
