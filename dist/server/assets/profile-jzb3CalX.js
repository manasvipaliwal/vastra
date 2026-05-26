import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { a as useAuth, s as supabase } from "./router-D6I7N0an.js";
import { H as Heart, P as ProductImage, E as ExternalLink } from "./ProductImage-BAZB3Gb0.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./button-Bs6QeWNP.js";
import "./sparkles-mbH5Phf4.js";
import "./types-0yb3DQpm.js";
function ProfilePage() {
  const {
    user,
    isGuest
  } = useAuth();
  const [favs, setFavs] = reactExports.useState([]);
  const [profile, setProfile] = reactExports.useState({});
  reactExports.useEffect(() => {
    try {
      setProfile(JSON.parse(localStorage.getItem("vastra:profile") ?? "{}"));
    } catch {
    }
    if (user) {
      supabase.from("favorites").select("product").eq("user_id", user.id).then(({
        data
      }) => {
        setFavs((data ?? []).map((r) => r.product));
      });
    } else {
      try {
        setFavs(JSON.parse(localStorage.getItem("vastra:favs") ?? "[]"));
      } catch {
      }
    }
  }, [user]);
  const entries = Object.entries(profile).filter(([, v]) => v);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6 py-10 lg:py-12 space-y-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gradient-luxe flex items-center justify-center font-display text-3xl", children: (profile.name || user?.email || "G")[0].toUpperCase() }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: profile.name || user?.email || "Guest" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: isGuest ? "Guest atelier" : user?.email })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-card border p-6 lg:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl mb-4", children: "Preferences" }),
        entries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No preferences yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "space-y-2 text-sm", children: entries.map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 border-b last:border-0 py-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground capitalize", children: k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-right", children: v })
        ] }, k)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-5 h-5" }),
          "Saved outfits"
        ] }),
        favs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl border bg-card p-10 text-center text-muted-foreground", children: "No saved outfits yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 gap-4", children: favs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border bg-card overflow-hidden shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductImage, { src: p.image_url, alt: p.name }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-muted-foreground", children: p.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-sm line-clamp-1", children: p.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: p.price }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: p.buy_url, target: "_blank", rel: "noreferrer", className: "text-xs inline-flex items-center gap-1 hover:underline", children: [
                "View ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" })
              ] })
            ] })
          ] })
        ] }, p.id)) })
      ] })
    ] })
  ] }) });
}
export {
  ProfilePage as component
};
