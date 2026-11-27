-- Run once in Supabase → SQL Editor if you already ran schema.sql before 27 Nov 2026.
-- Updates the shop details to match the visiting card. Safe to run more than once.
update public.settings
set data = data || jsonb_build_object(
  'owner_name', 'Imran Hossain',
  'phone', '+880 1998-541824',
  'tagline_en', 'We import & supply all kinds of ATV, UTV, go-kart, golf cart and other off-roading vehicles.',
  'tagline_bn', 'আমরা সব ধরনের এটিভি, ইউটিভি, গো-কার্ট, গলফ কার্ট ও অন্যান্য অফ-রোড যানবাহন আমদানি ও সরবরাহ করি।',
  'address_en', '389/2, Zafrabad (Ittadir Mor), Mohammadpur, Dhaka-1207',
  'address_bn', '৩৮৯/২, জাফরাবাদ (ইত্তাদির মোড়), মোহাম্মদপুর, ঢাকা-১২০৭'
)
where id = 1;
