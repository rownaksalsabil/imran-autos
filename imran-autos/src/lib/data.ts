import { useQuery, useQueryClient } from "@tanstack/react-query";
import { isConfigured, supabase } from "./supabase";
import {
  DEFAULT_SETTINGS,
  type Booking,
  type Faq,
  type Message,
  type Order,
  type Post,
  type Product,
  type Review,
  type Settings,
  type Video,
} from "./types";

async function list<T>(
  table: string,
  opts: { order?: string; ascending?: boolean; publishedOnly?: boolean; eq?: Record<string, unknown> } = {},
): Promise<T[]> {
  if (!isConfigured) return [];
  let q = supabase.from(table).select("*");
  if (opts.publishedOnly) q = q.eq("is_published", true);
  for (const [k, v] of Object.entries(opts.eq ?? {})) q = q.eq(k, v as never);
  if (opts.order) q = q.order(opts.order, { ascending: opts.ascending ?? false });
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as T[];
}

// ------------------------------------------------------------------ public reads
export function useSettings(): Settings {
  const { data } = useQuery({
    queryKey: ["settings"],
    enabled: isConfigured,
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.from("settings").select("data").eq("id", 1).maybeSingle();
      if (error) throw error;
      return (data?.data ?? {}) as Partial<Settings>;
    },
  });
  return { ...DEFAULT_SETTINGS, ...(data ?? {}) };
}

export function useProducts(publishedOnly = true) {
  return useQuery({
    queryKey: ["products", publishedOnly],
    queryFn: async () => {
      const rows = await list<Product>("products", { publishedOnly, order: "sort_order", ascending: true });
      return rows.map((p) => ({ ...p, specs: Array.isArray(p.specs) ? p.specs : [], images: p.images ?? [] }));
    },
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    enabled: isConfigured,
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const p = data as Product;
      return { ...p, specs: Array.isArray(p.specs) ? p.specs : [], images: p.images ?? [] };
    },
  });
}

export function usePosts(kind?: "news" | "blog", publishedOnly = true) {
  return useQuery({
    queryKey: ["posts", kind ?? "all", publishedOnly],
    queryFn: () => list<Post>("posts", { publishedOnly, order: "published_at", eq: kind ? { kind } : {} }),
  });
}

export function usePost(id: string) {
  return useQuery({
    queryKey: ["post", id],
    enabled: isConfigured,
    queryFn: async () => {
      const { data, error } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return (data as Post) ?? null;
    },
  });
}

export function useVideos(publishedOnly = true) {
  return useQuery({
    queryKey: ["videos", publishedOnly],
    queryFn: () => list<Video>("videos", { publishedOnly, order: "created_at" }),
  });
}

export function useFaqs(publishedOnly = true) {
  return useQuery({
    queryKey: ["faqs", publishedOnly],
    queryFn: () => list<Faq>("faqs", { publishedOnly, order: "sort_order", ascending: true }),
  });
}

export function useReviews(publishedOnly = true) {
  return useQuery({
    queryKey: ["reviews", publishedOnly],
    queryFn: () => list<Review>("reviews", { publishedOnly, order: "created_at" }),
  });
}

// ------------------------------------------------------------------ the customer's own
export function useMine(userId: string | undefined) {
  return useQuery({
    queryKey: ["mine", userId],
    enabled: isConfigured && !!userId,
    queryFn: async () => {
      const [b, o, m] = await Promise.all([
        list<Booking>("bookings", { eq: { user_id: userId }, order: "created_at" }),
        list<Order>("orders", { eq: { user_id: userId }, order: "created_at" }),
        list<Message>("messages", { eq: { user_id: userId }, order: "created_at" }),
      ]);
      return { bookings: b, orders: o, messages: m };
    },
  });
}

// ------------------------------------------------------------------ admin
export function useAdminList<T>(table: string, order = "created_at", ascending = false) {
  return useQuery({
    queryKey: ["admin", table],
    enabled: isConfigured,
    queryFn: () => list<T>(table, { order, ascending }),
  });
}

/** Insert (no id) or update (with id) a row, then refresh every list that may show it. */
export function useSaveRow(table: string) {
  const qc = useQueryClient();
  return async (row: Record<string, unknown>) => {
    const { id, ...rest } = row;
    const res = id
      ? await supabase.from(table).update(rest).eq("id", id as string).select().single()
      : await supabase.from(table).insert(rest).select().single();
    if (res.error) throw res.error;
    await qc.invalidateQueries();
    return res.data;
  };
}

export function useDeleteRow(table: string) {
  const qc = useQueryClient();
  return async (id: string) => {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) throw error;
    await qc.invalidateQueries();
  };
}

export function useSaveSettings() {
  const qc = useQueryClient();
  return async (data: Settings) => {
    const { error } = await supabase.from("settings").upsert({ id: 1, data });
    if (error) throw error;
    await qc.invalidateQueries({ queryKey: ["settings"] });
  };
}

// ------------------------------------------------------------------ helpers
export const formatPrice = (n: number | null | undefined) =>
  n == null
    ? null
    : new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(n);

export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappLink = (num: string, text = "") =>
  `https://wa.me/${num.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
