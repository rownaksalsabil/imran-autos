export type ProductStatus = "in_stock" | "out_of_stock" | "new_arrival" | "coming_soon";

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  name_en: string;
  name_bn: string | null;
  category: string;
  status: ProductStatus;
  price: number | null;
  price_note: string | null;
  short_en: string | null;
  short_bn: string | null;
  description_en: string | null;
  description_bn: string | null;
  specs: Spec[];
  images: string[];
  video_url: string | null;
  featured: boolean;
  sort_order: number;
  is_published: boolean;
  created_at: string;
};

export type Post = {
  id: string;
  kind: "news" | "blog";
  title_en: string;
  title_bn: string | null;
  body_en: string | null;
  body_bn: string | null;
  cover_image: string | null;
  is_published: boolean;
  published_at: string;
};

export type Video = {
  id: string;
  url: string;
  title_en: string | null;
  title_bn: string | null;
  is_published: boolean;
  created_at: string;
};

export type Faq = {
  id: string;
  question_en: string;
  question_bn: string | null;
  answer_en: string;
  answer_bn: string | null;
  sort_order: number;
  is_published: boolean;
};

export type Review = {
  id: string;
  user_id: string | null;
  name: string;
  rating: number;
  body: string;
  product_name: string | null;
  source: string;
  is_published: boolean;
  created_at: string;
};

export type Booking = {
  id: string;
  user_id: string | null;
  product_id: string | null;
  product_name: string | null;
  name: string;
  phone: string;
  email: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  notes: string | null;
  status: "new" | "confirmed" | "completed" | "cancelled";
  admin_reply: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  user_id: string | null;
  product_id: string | null;
  product_name: string | null;
  quantity: number;
  name: string;
  phone: string;
  email: string | null;
  address: string | null;
  notes: string | null;
  status: "new" | "contacted" | "confirmed" | "delivered" | "cancelled";
  admin_reply: string | null;
  created_at: string;
};

export type Message = {
  id: string;
  user_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  status: "new" | "replied" | "closed";
  admin_reply: string | null;
  created_at: string;
};

export type Settings = {
  business_name: string;
  owner_name: string;
  tagline_en: string;
  tagline_bn: string;
  about_en: string;
  about_bn: string;
  phone: string;
  whatsapp: string;
  email: string;
  address_en: string;
  address_bn: string;
  map_query: string;
  map_link: string;
  hours_en: string;
  hours_bn: string;
  facebook: string;
  facebook_2: string;
  messenger: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  google_reviews: string;
  logo_url: string;
  hero_image_url: string;
  announcement_en: string;
  announcement_bn: string;
};

/** Shown before the database answers, and if it isn't set up yet.
 *  Same values as the starter data in supabase/schema.sql. */
export const DEFAULT_SETTINGS: Settings = {
  business_name: "Imran Autos",
  owner_name: "Imran Hossain",
  tagline_en: "We import & supply all kinds of ATV, UTV, go-kart, golf cart and other off-roading vehicles.",
  tagline_bn: "আমরা সব ধরনের এটিভি, ইউটিভি, গো-কার্ট, গলফ কার্ট ও অন্যান্য অফ-রোড যানবাহন আমদানি ও সরবরাহ করি।",
  about_en:
    "Imran Autos (ATV Quad Bike BD) imports and sells off-road and leisure vehicles in Bangladesh: ATV quad bikes from 110cc to 250cc, UTVs, go-karts, golf carts, electric buggies and electric scooters. Visit our showroom in Dhaka to see the vehicles in person. Delivery is available across Bangladesh at additional cost.",
  about_bn:
    "ইমরান অটোস (ATV Quad Bike BD) বাংলাদেশে অফ-রোড ও বিনোদনমূলক যানবাহন আমদানি ও বিক্রয় করে: ১১০সিসি থেকে ২৫০সিসি এটিভি কোয়াড বাইক, ইউটিভি, গো-কার্ট, গলফ কার্ট, ইলেকট্রিক বাগি ও ইলেকট্রিক স্কুটার। গাড়িগুলো সরাসরি দেখতে ঢাকায় আমাদের শোরুমে আসুন। অতিরিক্ত খরচে সারা বাংলাদেশে ডেলিভারি দেওয়া হয়।",
  phone: "+880 1998-541824",
  whatsapp: "8801998541824",
  email: "imranshupto@gmail.com",
  address_en: "389/2, Zafrabad (Ittadir Mor), Mohammadpur, Dhaka-1207",
  address_bn: "৩৮৯/২, জাফরাবাদ (ইত্তাদির মোড়), মোহাম্মদপুর, ঢাকা-১২০৭",
  map_query: "23.7522773,90.36309",
  map_link: "https://www.google.com/maps/search/?api=1&query=Imran+Autos+Jafrabad+Dhaka",
  hours_en: "",
  hours_bn: "",
  facebook: "https://www.facebook.com/hotdim",
  facebook_2: "https://www.facebook.com/p/Imran-Autos-100064819422894/",
  messenger: "https://m.me/hotdim",
  instagram: "https://www.instagram.com/imranautosltd",
  tiktok: "https://www.tiktok.com/@imranautos.atvquadbikebd",
  youtube: "https://www.youtube.com/@imranautos",
  google_reviews: "https://www.google.com/maps/search/?api=1&query=Imran+Autos+Jafrabad+Dhaka",
  logo_url: "",
  hero_image_url: "",
  announcement_en: "",
  announcement_bn: "",
};

export const CATEGORIES = [
  "ATV",
  "UTV",
  "Jeep / UTV",
  "Go-Kart",
  "Golf Cart",
  "Electric Buggy",
  "E-Scooter",
  "Kids",
  "Parts & Gear",
];
