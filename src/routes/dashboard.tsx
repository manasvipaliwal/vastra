import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, ExternalLink, Sparkles, Cloud, Palette, Shirt, Loader2, RefreshCcw } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { ProductImage } from "@/components/ProductImage";
import { getRecommendations, type Product } from "@/lib/backend-client";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · VastraAI" }] }),
  component: Dashboard,
});

function getProfile(): Record<string, any> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem("vastra:profile") ?? "{}"); } catch { return {}; }
}

function Dashboard() {
  const { user, isGuest } = useAuth();
  const [profile, setProfile] = useState<Record<string, any>>({});
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [favIds, setFavIds] = useState<Set<string>>(new Set());

  async function load() {
    setLoading(true);
    try {
      const p = await getRecommendations(profile, 12);
      if (!p?.length) toast.info("Showing curated fallbacks");
      setProducts(p);
    } catch (e: any) {
      console.error("Failed to load VastraAI picks", e);
      toast.error(e?.message ?? "Failed to load picks");
    } finally { setLoading(false); }
  }

  useEffect(() => {
    setProfile(getProfile());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) void load();
  }, [hydrated]);

  async function toggleFav(p: Product) {
    if (!user) {
      const set = new Set(favIds);
      set.has(p.id) ? set.delete(p.id) : set.add(p.id);
      setFavIds(set);
      const ls = JSON.parse(localStorage.getItem("vastra:favs") ?? "[]");
      const exists = ls.find((x: Product) => x.id === p.id);
      const updated = exists ? ls.filter((x: Product) => x.id !== p.id) : [...ls, p];
      localStorage.setItem("vastra:favs", JSON.stringify(updated));
      return;
    }
    const set = new Set(favIds);
    if (set.has(p.id)) {
      set.delete(p.id);
      await supabase.from("favorites").delete().eq("user_id", user.id).contains("product", { id: p.id });
    } else {
      set.add(p.id);
      await supabase.from("favorites").insert({ user_id: user.id, product: p as any });
    }
    setFavIds(set);
  }

  const today = products[0];
  const greeting = profile.name ? `Welcome, ${profile.name}` : (isGuest ? "Welcome, Guest" : "Welcome back");

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-10 lg:py-12 space-y-12">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Your atelier</p>
            <h1 className="font-display text-4xl md:text-5xl">{greeting}.</h1>
            <p className="text-muted-foreground mt-2">Curated for {profile.city || "your city"} · {profile.season || "this season"} · {profile.occasion || "today"}</p>
          </div>
          <Button variant="outline" onClick={load} disabled={loading} className="rounded-full"><RefreshCcw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />Refresh picks</Button>
        </div>

        {/* Today's outfit hero */}
        {today && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-5 gap-8 rounded-3xl bg-card border overflow-hidden shadow-soft">
            <div className="lg:col-span-2 aspect-[4/5] lg:aspect-auto">
              <ProductImage src={today.image_url} alt={today.name} loading="eager" />
            </div>
            <div className="lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3 inline-flex items-center gap-2"><Sparkles className="w-3 h-3" /> Today's outfit</div>
              <h2 className="font-display text-4xl md:text-5xl">{today.name}</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{today.description}</p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {[today.color, today.fabric, today.occasion, today.category].filter(Boolean).map(t => (
                  <span key={t} className="px-3 py-1 rounded-full bg-secondary">{t}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="font-display text-3xl">{today.price}</div>
                <a href={today.buy_url} target="_blank" rel="noreferrer" className="rounded-full bg-foreground text-background px-6 py-3 text-sm inline-flex items-center gap-2">View on {today.store} <ExternalLink className="w-4 h-4" /></a>
                <Button variant="ghost" onClick={() => toggleFav(today)}><Heart className={`w-4 h-4 mr-2 ${favIds.has(today.id) ? "fill-current" : ""}`} />Save</Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Insights */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { Icon: Cloud, label: "Weather", v: profile.weather || "Mild · breezy" },
            { Icon: Palette, label: "Color story", v: today?.color || "Warm neutrals" },
            { Icon: Shirt, label: "Fabric", v: today?.fabric || "Linen · cotton blends" },
          ].map(({ Icon, label, v }) => (
            <div key={label} className="rounded-2xl bg-card border p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center"><Icon className="w-5 h-5" /></div>
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div><div className="font-medium">{v}</div></div>
            </div>
          ))}
        </div>

        {/* Trending picks */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div><p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Trending picks</p><h2 className="font-display text-3xl">Curated for you</h2></div>
          </div>
          {loading ? (
            <div className="py-20 flex flex-col items-center text-muted-foreground"><Loader2 className="w-6 h-6 animate-spin mb-3" />Composing your picks…</div>
          ) : products.length === 0 ? (
            <div className="rounded-3xl border bg-card p-12 text-center text-muted-foreground">No products yet. Refine your preferences and try again.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.slice(1).map(p => (
                <motion.article key={p.id} whileHover={{ y: -4 }} className="rounded-2xl bg-card border overflow-hidden shadow-soft">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <ProductImage src={p.image_url} alt={p.name} />
                    <button onClick={() => toggleFav(p)} className="absolute top-3 right-3 glass p-2 rounded-full z-10">
                      <Heart className={`w-4 h-4 ${favIds.has(p.id) ? "fill-current" : ""}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{p.category} · {p.store}</div>
                    <div className="font-medium leading-tight mt-1 line-clamp-2">{p.name}</div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="font-display text-lg">{p.price}</div>
                      <a href={p.buy_url} target="_blank" rel="noreferrer" className="text-xs inline-flex items-center gap-1 hover:underline">View <ExternalLink className="w-3 h-3" /></a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
