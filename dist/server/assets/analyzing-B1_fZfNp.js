import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { u as useNavigate } from "./router-D6I7N0an.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
import "./button-Bs6QeWNP.js";
import "./sparkles-mbH5Phf4.js";
const lines = ["Reading your silhouette…", "Mapping season & weather…", "Curating fabric palette…", "Sourcing premium picks…", "Composing your dashboard…"];
function Analyzing() {
  const nav = useNavigate();
  const [idx, setIdx] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setIdx((i) => Math.min(i + 1, lines.length - 1)), 700);
    const go = setTimeout(() => nav({
      to: "/dashboard"
    }), 4e3);
    return () => {
      clearInterval(t);
      clearTimeout(go);
    };
  }, [nav]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-32 h-32 mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-0 rounded-full gradient-luxe", animate: {
        scale: [1, 1.1, 1],
        rotate: [0, 180, 360]
      }, transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-3 rounded-full bg-background" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-6 rounded-full gradient-luxe opacity-50", animate: {
        scale: [1, 0.8, 1]
      }, transition: {
        duration: 2,
        repeat: Infinity
      } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl mb-3", children: "Analyzing your fashion profile…" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
      opacity: 0,
      y: 6
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "text-muted-foreground", children: lines[idx] }, idx)
  ] }) }) });
}
export {
  Analyzing as component
};
