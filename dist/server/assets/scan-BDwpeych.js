import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { u as useNavigate, t as toast } from "./router-D6I7N0an.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { B as Button } from "./button-Bs6QeWNP.js";
import { L as LoaderCircle, s as scanFashionImage } from "./backend-client-BuU8tQ6F.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import { c as createLucideIcon, C as Camera } from "./sparkles-mbH5Phf4.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
import "./fashion-images-CnZi0xjL.js";
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function Scan() {
  const nav = useNavigate();
  const fileRef = reactExports.useRef(null);
  const [preview, setPreview] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [verdict, setVerdict] = reactExports.useState(null);
  function pick(file) {
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    if (file.size > 7 * 1024 * 1024) {
      toast.error("Image too large (max 7MB).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
      setVerdict(null);
    };
    reader.readAsDataURL(file);
  }
  async function scan() {
    if (!preview) return;
    setBusy(true);
    setVerdict(null);
    try {
      const r = await scanFashionImage(preview);
      setVerdict(r);
      if (r.status === "valid") {
        sessionStorage.setItem("vastra:scan", "1");
        sessionStorage.setItem("vastra:scan-analysis", JSON.stringify(r.analysis));
        toast.success("Scan complete · routing to analysis");
        setTimeout(() => nav({
          to: "/manual"
        }), 700);
      } else if (r.status === "invalid") {
        toast.error("Invalid image. Please upload a clear single-person fashion photo.");
      } else {
        toast.error("Image unclear. Please upload a clearer photo.");
      }
    } catch (e) {
      toast.error(e?.message ?? "Scan failed");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-6 py-10 lg:py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3", children: "AI Scan Mode" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl mb-2", children: "Let our model read your silhouette." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl", children: "Upload a clear single-person full-body or upper-body photo. We validate the image before any analysis." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid lg:grid-cols-5 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { whileHover: {
          scale: preview ? 1 : 1.005
        }, onClick: () => !preview && fileRef.current?.click(), onDragOver: (e) => {
          e.preventDefault();
        }, onDrop: (e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) pick(f);
        }, className: "relative rounded-3xl border-2 border-dashed bg-card aspect-[4/5] overflow-hidden flex items-center justify-center cursor-pointer", children: [
          preview ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: preview, alt: "Preview", className: "w-full h-full object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
              e.stopPropagation();
              setPreview(null);
              setVerdict(null);
            }, className: "absolute top-4 right-4 glass p-2 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl", children: "Drop your photo here" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "or click to browse · JPG/PNG · up to 7MB" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/*", capture: "environment", className: "hidden", onChange: (e) => e.target.files?.[0] && pick(e.target.files[0]) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "h-11 rounded-xl", onClick: () => fileRef.current?.click(), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
            "Upload"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "h-11 rounded-xl", onClick: () => fileRef.current?.click(), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4 mr-2" }),
            "Camera"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-card border p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl mb-2", children: "Image guidelines" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-sm text-muted-foreground space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Single person, clear lighting" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Full body or upper body" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Wearing identifiable clothing" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• No memes, screenshots or product photos" })
          ] })
        ] }),
        verdict && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-3xl border p-6 ${verdict.status === "valid" ? "bg-secondary" : "bg-destructive/10 border-destructive/30"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 font-medium", children: verdict.status === "valid" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
            " Image accepted"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5" }),
            " ",
            verdict.status === "invalid" ? "Invalid image. Please upload a clear single-person fashion photo." : "Image unclear. Please upload a clearer photo."
          ] }) }),
          verdict.reason && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: verdict.reason })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: scan, disabled: !preview || busy, className: "w-full h-12 rounded-xl bg-foreground text-background hover:opacity-90", children: busy ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
          "Analyzing image…"
        ] }) : "Validate & Scan" })
      ] })
    ] })
  ] }) });
}
export {
  Scan as component
};
