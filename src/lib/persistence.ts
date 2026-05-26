import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { Product } from "@/lib/backend-client";

const PROFILE_KEY = "vastra:profile";
const FAVS_KEY = "vastra:favs";
const WARDROBE_KEY = "vastra:wardrobe";

export function isLocalUser(user: User | null | undefined) {
  return !!user?.id?.startsWith("local-");
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export async function loadProfile(user?: User | null) {
  const local = readJson<Record<string, any>>(PROFILE_KEY, {});
  if (!user || isLocalUser(user)) return local;
  try {
    const { data, error } = await supabase
      .from("preferences")
      .select("data")
      .eq("user_id", user.id)
      .maybeSingle();
    if (error) throw error;
    return (data?.data as Record<string, any> | null) ?? local;
  } catch {
    return local;
  }
}

export async function saveProfile(profile: Record<string, any>, user?: User | null) {
  writeJson(PROFILE_KEY, profile);
  if (!user || isLocalUser(user)) return;
  try {
    await supabase.from("preferences").upsert({
      user_id: user.id,
      data: profile,
      updated_at: new Date().toISOString(),
    });
  } catch {}
}

export async function loadFavorites(user?: User | null) {
  const local = readJson<Product[]>(FAVS_KEY, []);
  if (!user || isLocalUser(user)) return local;
  try {
    const { data, error } = await supabase
      .from("favorites")
      .select("product")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(row => row.product as Product);
  } catch {
    return local;
  }
}

export async function toggleFavorite(product: Product, user?: User | null) {
  const current = readJson<Product[]>(FAVS_KEY, []);
  const exists = current.some(item => item.id === product.id);
  const next = exists
    ? current.filter(item => item.id !== product.id)
    : [product, ...current];
  writeJson(FAVS_KEY, next);

  if (user && !isLocalUser(user)) {
    try {
      if (exists) {
        await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .contains("product", { id: product.id });
      } else {
        await supabase.from("favorites").insert({ user_id: user.id, product: product as any });
      }
    } catch {}
  }

  return next;
}

export function loadWardrobe<T>() {
  return readJson<T[]>(WARDROBE_KEY, []);
}

export function saveWardrobe<T>(items: T[]) {
  writeJson(WARDROBE_KEY, items);
}
