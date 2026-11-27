import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "bn";

const STRINGS = {
  home: ["Home", "হোম"],
  products: ["Products", "পণ্য"],
  videos: ["Videos", "ভিডিও"],
  news: ["News & Blog", "খবর ও ব্লগ"],
  faq: ["FAQ", "প্রশ্নোত্তর"],
  about: ["About", "আমাদের কথা"],
  reviews: ["Reviews", "রিভিউ"],
  contact: ["Contact", "যোগাযোগ"],
  login: ["Log in", "লগইন"],
  logout: ["Log out", "লগআউট"],
  signup: ["Create account", "অ্যাকাউন্ট খুলুন"],
  myAccount: ["My account", "আমার অ্যাকাউন্ট"],
  admin: ["Admin", "অ্যাডমিন"],
  bookVisit: ["Book a visit", "ভিজিট বুক করুন"],
  order: ["Order", "অর্ডার"],
  orderNow: ["Order now", "এখনই অর্ডার করুন"],
  callNow: ["Call now", "এখনই কল করুন"],
  whatsapp: ["WhatsApp", "হোয়াটসঅ্যাপ"],
  messenger: ["Messenger", "মেসেঞ্জার"],
  browse: ["Browse vehicles", "গাড়িগুলো দেখুন"],
  viewAll: ["View all", "সব দেখুন"],
  details: ["Details", "বিস্তারিত"],
  callForPrice: ["Call for price", "দামের জন্য কল করুন"],
  in_stock: ["In stock", "স্টকে আছে"],
  out_of_stock: ["Out of stock", "স্টক শেষ"],
  new_arrival: ["New launch", "নতুন এসেছে"],
  coming_soon: ["Coming soon", "শীঘ্রই আসছে"],
  all: ["All", "সব"],
  search: ["Search vehicles…", "গাড়ি খুঁজুন…"],
  nothing: ["Nothing matches.", "কিছু পাওয়া যায়নি।"],
  reset: ["Reset", "রিসেট"],
  specs: ["Specifications", "স্পেসিফিকেশন"],
  featured: ["Popular now", "এখন জনপ্রিয়"],
  comingSoonTitle: ["Coming soon", "শীঘ্রই আসছে"],
  latestVideos: ["Latest videos", "সর্বশেষ ভিডিও"],
  latestNews: ["Latest news", "সর্বশেষ খবর"],
  onFacebook: ["On Facebook", "ফেসবুকে"],
  followUs: ["Follow us", "আমাদের ফলো করুন"],
  visitUs: ["Visit us", "আমাদের শোরুম"],
  address: ["Address", "ঠিকানা"],
  phone: ["Phone", "ফোন"],
  email: ["Email", "ইমেইল"],
  hours: ["Opening hours", "খোলার সময়"],
  name: ["Full name", "পুরো নাম"],
  password: ["Password", "পাসওয়ার্ড"],
  message: ["Message", "বার্তা"],
  send: ["Send", "পাঠান"],
  sending: ["Sending…", "পাঠানো হচ্ছে…"],
  sent: ["Sent! We'll reply soon.", "পাঠানো হয়েছে! শীঘ্রই উত্তর দেব।"],
  date: ["Preferred date", "পছন্দের তারিখ"],
  time: ["Preferred time", "পছন্দের সময়"],
  notes: ["Notes (optional)", "নোট (ঐচ্ছিক)"],
  quantity: ["Quantity", "পরিমাণ"],
  deliveryAddress: ["Delivery address", "ডেলিভারির ঠিকানা"],
  vehicle: ["Vehicle", "গাড়ি"],
  chooseVehicle: ["Choose a vehicle…", "একটি গাড়ি বেছে নিন…"],
  loginToContinue: ["Please log in to continue.", "চালিয়ে যেতে লগইন করুন।"],
  bookingDone: ["Booking received! We'll call you to confirm.", "বুকিং পেয়েছি! নিশ্চিত করতে আমরা আপনাকে ফোন করব।"],
  orderDone: ["Order request received! We'll call you to confirm price, payment and delivery.", "অর্ডার অনুরোধ পেয়েছি! দাম, পেমেন্ট ও ডেলিভারি নিশ্চিত করতে আমরা ফোন করব।"],
  status: ["Status", "অবস্থা"],
  reply: ["Reply from Imran Autos", "ইমরান অটোসের উত্তর"],
  noReplyYet: ["No reply yet.", "এখনও উত্তর আসেনি।"],
  myBookings: ["My bookings", "আমার বুকিং"],
  myOrders: ["My orders", "আমার অর্ডার"],
  myMessages: ["My messages", "আমার বার্তা"],
  none: ["Nothing yet.", "এখনও কিছু নেই।"],
  writeReview: ["Write a review", "রিভিউ লিখুন"],
  reviewPending: ["Thanks! Your review will appear after approval.", "ধন্যবাদ! অনুমোদনের পর আপনার রিভিউ দেখা যাবে।"],
  readMore: ["Read more", "আরও পড়ুন"],
  delivery: ["Delivery all over Bangladesh (extra charge)", "সারা বাংলাদেশে ডেলিভারি (অতিরিক্ত চার্জ)"],
  askUs: ["Ask us", "জিজ্ঞাসা করুন"],
  chatHello: [
    "Hi! Ask about a vehicle, price, stock, delivery or our showroom.",
    "হ্যালো! গাড়ি, দাম, স্টক, ডেলিভারি বা শোরুম সম্পর্কে জিজ্ঞাসা করুন।",
  ],
  chatNoAnswer: [
    "I'm not sure about that one. Please call, WhatsApp or message us and we'll answer quickly.",
    "এ বিষয়ে নিশ্চিত নই। ফোন, হোয়াটসঅ্যাপ বা মেসেজ করুন, আমরা দ্রুত উত্তর দেব।",
  ],
  typeQuestion: ["Type your question…", "আপনার প্রশ্ন লিখুন…"],
  setupNeeded: [
    "The website's database isn't connected yet — see README.md, step 2.",
    "ওয়েবসাইটের ডেটাবেস এখনও যুক্ত হয়নি — README.md এর ধাপ ২ দেখুন।",
  ],
} as const;

export type StringKey = keyof typeof STRINGS;

type LangState = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: StringKey) => string;
  /** Pick the Bangla field when Bangla is on and filled in, else the English one. */
  pick: (row: object | null | undefined, field: string) => string;
};

const LangContext = createContext<LangState | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  // Always start in English so the server and browser render the same page,
  // then switch to the saved choice.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("lang");
      if (saved === "bn" || saved === "en") setLangState(saved);
    } catch {
      /* storage blocked */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("lang", l);
    } catch {
      /* storage blocked */
    }
  };

  const value: LangState = {
    lang,
    setLang,
    t: (key) => STRINGS[key][lang === "bn" ? 1 : 0],
    pick: (row, field) => {
      const r = (row ?? {}) as Record<string, unknown>;
      const bn = r[`${field}_bn`];
      const en = r[`${field}_en`];
      if (lang === "bn" && typeof bn === "string" && bn.trim()) return bn;
      return typeof en === "string" ? en : "";
    },
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
