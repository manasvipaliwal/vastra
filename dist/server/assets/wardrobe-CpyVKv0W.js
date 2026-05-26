import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { B as Button } from "./button-Bs6QeWNP.js";
import { c as createLucideIcon } from "./sparkles-mbH5Phf4.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-D6I7N0an.js";
import "./types-0yb3DQpm.js";
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
const __iconNode = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function Wardrobe() {
  const fileRef = reactExports.useRef(null);
  const [items, setItems] = reactExports.useState(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem("vastra:wardrobe") ?? "[]");
    } catch {
      return [];
    }
  });
  function persist(next) {
    setItems(next);
    localStorage.setItem("vastra:wardrobe", JSON.stringify(next));
  }
  function add(f) {
    const r = new FileReader();
    r.onload = () => persist([{
      id: crypto.randomUUID(),
      image: r.result,
      label: f.name.split(".")[0]
    }, ...items]);
    r.readAsDataURL(f);
  }
  const combos = [{
    title: "Workwear capsule",
    desc: "Linen shirt + tailored trousers + loafers"
  }, {
    title: "Weekend ease",
    desc: "Oversized tee + relaxed denim + white sneakers"
  }, {
    title: "Date night",
    desc: "Silk slip dress + slim heel + minimal gold"
  }, {
    title: "Festive evening",
    desc: "Embroidered kurta + churidar + juttis"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-10 lg:py-12 space-y-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2", children: "Virtual wardrobe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl", children: "Your closet, intelligently arranged." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => fileRef.current?.click(), className: "rounded-full bg-foreground text-background", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
        "Add piece"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/*", className: "hidden", onChange: (e) => e.target.files?.[0] && add(e.target.files[0]) })
    ] }),
    items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl border-2 border-dashed bg-card p-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl", children: "Your wardrobe is empty." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 mb-6", children: "Upload photos of clothes you own to get smarter combinations." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => fileRef.current?.click(), className: "rounded-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
        "Upload first piece"
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative rounded-2xl border bg-card overflow-hidden shadow-soft", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.image, alt: it.label, className: "w-full aspect-square object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs truncate", children: it.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => persist(items.filter((x) => x.id !== it.id)), className: "text-muted-foreground hover:text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
      ] })
    ] }, it.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl mb-6", children: "Outfit combination ideas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4", children: combos.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border bg-card p-6 hover-lift", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl", children: c.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: c.desc })
      ] }, c.title)) })
    ] })
  ] }) });
}
export {
  Wardrobe as component
};
