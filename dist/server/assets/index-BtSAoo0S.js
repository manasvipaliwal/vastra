import { W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { L as Link } from "./router-D6I7N0an.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import { c as createLucideIcon, S as Sparkles, C as Camera, a as Shirt } from "./sparkles-mbH5Phf4.js";
import { A as ArrowRight } from "./arrow-right-GLMLUeY0.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
const __iconNode = [
  [
    "path",
    {
      d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
      key: "ul74o6"
    }
  ],
  ["path", { d: "m14 7 3 3", key: "1r5n42" }],
  ["path", { d: "M5 6v4", key: "ilb8ba" }],
  ["path", { d: "M19 14v4", key: "blhpug" }],
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M7 8H3", key: "zfb6yr" }],
  ["path", { d: "M21 16h-4", key: "1cnmox" }],
  ["path", { d: "M11 3H9", key: "1obp7u" }]
];
const WandSparkles = createLucideIcon("wand-sparkles", __iconNode);
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "fixed top-0 inset-x-0 z-30 glass border-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto h-16 px-6 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full gradient-luxe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl tracking-wide", children: "VastraAI" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-8 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#features", className: "hover:text-foreground", children: "Features" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#how", className: "hover:text-foreground", children: "How it works" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#editorial", className: "hover:text-foreground", children: "Editorial" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: {
          mode: "login"
        }, className: "text-sm hover:opacity-70", children: "Login" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: {
          mode: "signup"
        }, className: "text-sm rounded-full bg-foreground text-background px-5 py-2 hover:opacity-90", children: "Sign up" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-24 lg:pt-44 lg:pb-32 px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 gradient-editorial" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-32 right-[-10%] w-[40rem] h-[40rem] rounded-full blur-3xl opacity-60 gradient-luxe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.8
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
            " Premium AI Stylist"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance", children: [
            "Your Personal ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "italic", children: "AI Fashion" }),
            " Stylist"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed", children: "Fashion tailored to your body, weather, and personality. Curated outfits, real product picks, and editorial intelligence — all in one elegant assistant." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", search: {
              mode: "signup"
            }, className: "group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-medium hover:opacity-90 shadow-soft", children: [
              "Get Started ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: {
              mode: "login"
            }, className: "rounded-full border px-7 py-3.5 text-sm hover:bg-secondary", children: "Login" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: {
              mode: "signup"
            }, className: "rounded-full border px-7 py-3.5 text-sm hover:bg-secondary", children: "Sign Up" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex items-center gap-6 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-2xl text-foreground", children: "12k+" }),
              "looks generated"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-2xl text-foreground", children: "4.9★" }),
              "style rating"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-2xl text-foreground", children: "120+" }),
              "occasions"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          scale: 0.96
        }, animate: {
          opacity: 1,
          scale: 1
        }, transition: {
          duration: 1,
          delay: 0.15
        }, className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80", alt: "Editorial fashion", className: "w-full aspect-[3/4] object-cover rounded-3xl shadow-elegant" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80", alt: "Streetwear look", className: "w-full aspect-square object-cover rounded-3xl shadow-soft" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80", alt: "Minimal style", className: "w-full aspect-square object-cover rounded-3xl shadow-soft" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80", alt: "Premium outfit", className: "w-full aspect-[3/4] object-cover rounded-3xl shadow-elegant" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-3 shadow-soft hidden md:flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full gradient-luxe" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: "Today's pick" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "Linen co-ord · 22°C breeze" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "py-24 px-6 bg-secondary/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3", children: "The studio" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl", children: "Where intuition meets intelligence." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [{
        Icon: Camera,
        t: "AI Body Scan",
        d: "Upload a photo and let our model read your silhouette, posture and tone."
      }, {
        Icon: WandSparkles,
        t: "Personal Preferences",
        d: "Tell us your city, season, occasion and budget — we tailor every pick."
      }, {
        Icon: Shirt,
        t: "Curated Real Picks",
        d: "Live recommendations from premium fashion houses, refreshed daily."
      }].map(({
        Icon,
        t,
        d
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-card p-8 hover-lift border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 mb-6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl mb-2", children: t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: d })
      ] }, t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how", className: "py-24 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80", alt: "Atelier", className: "w-full aspect-[4/5] object-cover rounded-3xl shadow-elegant" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3", children: "The flow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl mb-10", children: "Four refined steps to your wardrobe." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-6", children: ["Sign in to your atelier", "Choose AI scan or manual mode", "Share your style profile", "Receive a personal dashboard"].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-4 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl w-12 shrink-0 text-accent", children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: s }) })
        ] }, s)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "editorial", className: "py-24 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto rounded-3xl gradient-luxe p-12 md:p-20 text-center shadow-elegant", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl md:text-6xl text-balance", children: [
        "Style is personal.",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "Make yours intelligent."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", search: {
        mode: "signup"
      }, className: "mt-10 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-8 py-4 text-sm", children: [
        "Begin your atelier ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "py-10 px-6 border-t text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " VastraAI · Couture intelligence"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-foreground", children: "Privacy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-foreground", children: "Terms" })
      ] })
    ] }) })
  ] });
}
export {
  Landing as component
};
