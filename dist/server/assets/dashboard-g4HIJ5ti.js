import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { a as useAuth, t as toast, s as supabase } from "./router-D6I7N0an.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { B as Button } from "./button-Bs6QeWNP.js";
import { P as ProductImage, E as ExternalLink, H as Heart } from "./ProductImage-BAZB3Gb0.js";
import { L as LoaderCircle, g as getRecommendations } from "./backend-client-BuU8tQ6F.js";
import { c as createLucideIcon, S as Sparkles, a as Shirt } from "./sparkles-mbH5Phf4.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
import "./fashion-images-CnZi0xjL.js";
const __iconNode$2 = [
  ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
];
const Cloud = createLucideIcon("cloud", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$1);
const __iconNode = [
  ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }]
];
const RefreshCcw = createLucideIcon("refresh-ccw", __iconNode);
function getProfile() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem("vastra:profile") ?? "{}");
  } catch {
    return {};
  }
}
function Dashboard() {
  const {
    user,
    isGuest
  } = useAuth();
  const [profile, setProfile] = reactExports.useState({});
  const [hydrated, setHydrated] = reactExports.useState(false);
  const [products, setProducts] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [favIds, setFavIds] = reactExports.useState(/* @__PURE__ */ new Set());
  async function load() {
    setLoading(true);
    try {
      const p = await getRecommendations(profile, 12);
      if (!p?.length) toast.info("Showing curated fallbacks");
      setProducts(p);
    } catch (e) {
      console.error("Failed to load VastraAI picks", e);
      toast.error(e?.message ?? "Failed to load picks");
    } finally {
      setLoading(false);
    }
  }
  reactExports.useEffect(() => {
    setProfile(getProfile());
    setHydrated(true);
  }, []);
  reactExports.useEffect(() => {
    if (hydrated) void load();
  }, [hydrated]);
  async function toggleFav(p) {
    if (!user) {
      const set2 = new Set(favIds);
      set2.has(p.id) ? set2.delete(p.id) : set2.add(p.id);
      setFavIds(set2);
      const ls = JSON.parse(localStorage.getItem("vastra:favs") ?? "[]");
      const exists = ls.find((x) => x.id === p.id);
      const updated = exists ? ls.filter((x) => x.id !== p.id) : [...ls, p];
      localStorage.setItem("vastra:favs", JSON.stringify(updated));
      return;
    }
    const set = new Set(favIds);
    if (set.has(p.id)) {
      set.delete(p.id);
      await supabase.from("favorites").delete().eq("user_id", user.id).contains("product", {
        id: p.id
      });
    } else {
      set.add(p.id);
      await supabase.from("favorites").insert({
        user_id: user.id,
        product: p
      });
    }
    setFavIds(set);
  }
  const today = products[0];
  const greeting = profile.name ? `Welcome, ${profile.name}` : isGuest ? "Welcome, Guest" : "Welcome back";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-10 lg:py-12 space-y-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2", children: "Your atelier" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-5xl", children: [
          greeting,
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-2", children: [
          "Curated for ",
          profile.city || "your city",
          " · ",
          profile.season || "this season",
          " · ",
          profile.occasion || "today"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", onClick: load, disabled: loading, className: "rounded-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: `w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}` }),
        "Refresh picks"
      ] })
    ] }),
    today && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "grid lg:grid-cols-5 gap-8 rounded-3xl bg-card border overflow-hidden shadow-soft", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 aspect-[4/5] lg:aspect-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductImage, { src: today.image_url, alt: today.name, loading: "eager" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3 inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
          " Today's outfit"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl", children: today.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: today.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex flex-wrap gap-2 text-xs", children: [today.color, today.fabric, today.occasion, today.category].filter(Boolean).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1 rounded-full bg-secondary", children: t }, t)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl", children: today.price }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: today.buy_url, target: "_blank", rel: "noreferrer", className: "rounded-full bg-foreground text-background px-6 py-3 text-sm inline-flex items-center gap-2", children: [
            "View on ",
            today.store,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", onClick: () => toggleFav(today), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `w-4 h-4 mr-2 ${favIds.has(today.id) ? "fill-current" : ""}` }),
            "Save"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-4", children: [{
      Icon: Cloud,
      label: "Weather",
      v: profile.weather || "Mild · breezy"
    }, {
      Icon: Palette,
      label: "Color story",
      v: today?.color || "Warm neutrals"
    }, {
      Icon: Shirt,
      label: "Fabric",
      v: today?.fabric || "Linen · cotton blends"
    }].map(({
      Icon,
      label,
      v
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card border p-5 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: v })
      ] })
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2", children: "Trending picks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Curated for you" })
      ] }) }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-20 flex flex-col items-center text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-6 h-6 animate-spin mb-3" }),
        "Composing your picks…"
      ] }) : products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl border bg-card p-12 text-center text-muted-foreground", children: "No products yet. Refine your preferences and try again." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: products.slice(1).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { whileHover: {
        y: -4
      }, className: "rounded-2xl bg-card border overflow-hidden shadow-soft", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProductImage, { src: p.image_url, alt: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggleFav(p), className: "absolute top-3 right-3 glass p-2 rounded-full z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: `w-4 h-4 ${favIds.has(p.id) ? "fill-current" : ""}` }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] uppercase tracking-widest text-muted-foreground", children: [
            p.category,
            " · ",
            p.store
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium leading-tight mt-1 line-clamp-2", children: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg", children: p.price }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: p.buy_url, target: "_blank", rel: "noreferrer", className: "text-xs inline-flex items-center gap-1 hover:underline", children: [
              "View ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" })
            ] })
          ] })
        ] })
      ] }, p.id)) })
    ] })
  ] }) });
}
export {
  Dashboard as component
};
