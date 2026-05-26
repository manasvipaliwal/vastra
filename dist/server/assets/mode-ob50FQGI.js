import { W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { L as Link } from "./router-D6I7N0an.js";
import { A as AppShell, L as ListChecks } from "./AppShell-Cs4iODrg.js";
import { C as Camera } from "./sparkles-mbH5Phf4.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import { A as ArrowRight } from "./arrow-right-GLMLUeY0.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
import "./button-Bs6QeWNP.js";
function Mode() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6 py-12 lg:py-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl mx-auto mb-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3", children: "Step 01" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl", children: "How would you like to be styled?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3", children: "Choose how VastraAI gets to know you." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: [{
      to: "/scan",
      Icon: Camera,
      title: "AI Scan Mode",
      desc: "Upload your photo and let AI analyze your body type, posture and tone.",
      img: "https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=900&q=80"
    }, {
      to: "/manual",
      Icon: ListChecks,
      title: "Manual Preference Mode",
      desc: "Enter your preferences manually for fully tailored recommendations.",
      img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&q=80"
    }].map(({
      to,
      Icon,
      title,
      desc,
      img
    }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      delay: i * 0.1
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "group block rounded-3xl overflow-hidden border bg-card hover-lift", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: title, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-5 left-5 w-12 h-12 rounded-full glass flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl mb-2", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: desc }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 inline-flex items-center gap-2 text-sm font-medium", children: [
          "Begin ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
        ] })
      ] })
    ] }) }, to)) })
  ] }) });
}
export {
  Mode as component
};
