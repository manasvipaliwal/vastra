import { O as useRouter, r as reactExports, b as isRedirect, a2 as TSS_SERVER_FUNCTION, a4 as getServerFnById, a3 as createServerFn, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { B as Button } from "./button-Bs6QeWNP.js";
import { o as objectType, r as recordType, s as stringType, u as unknownType, a as arrayType, e as enumType, n as numberType } from "./types-0yb3DQpm.js";
import { c as createLucideIcon, S as Sparkles } from "./sparkles-mbH5Phf4.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-D6I7N0an.js";
function useServerFn(serverFn) {
  const router = useRouter();
  return reactExports.useCallback(async (...args) => {
    try {
      const res = await serverFn(...args);
      if (isRedirect(res)) throw res;
      return res;
    } catch (err) {
      if (isRedirect(err)) {
        err.options._fromLocation = router.stores.location.get();
        return router.navigate(router.resolveRedirect(err).options);
      }
      throw err;
    }
  }, [router, serverFn]);
}
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  dataUrl: stringType().min(20).max(8e6)
}).parse(d)).handler(createSsrRpc("bd91078f104452f94864daed0c5d5c05e5bb55f214c2c325edf9585e34fc0607"));
createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  profile: recordType(stringType(), unknownType()).default({}),
  count: numberType().min(3).max(24).default(12),
  nonce: stringType().optional()
}).parse(d)).handler(createSsrRpc("973193deaf6671dd9409321871505c0780da747a2b3f8cb4b20dbe00b6cffb58"));
const chatAssistant = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  messages: arrayType(objectType({
    role: enumType(["user", "assistant"]),
    content: stringType().max(4e3)
  })).min(1).max(40),
  profile: recordType(stringType(), unknownType()).optional()
}).parse(d)).handler(createSsrRpc("d1561c2551968c3b8fca0ee8bb1302c02482727ce27de068f909b8d7398cb13b"));
const QUICK = ["Outfit for a Mumbai monsoon date night", "Office capsule wardrobe under ₹10,000", "Festive ethnic for a winter wedding", "Streetwear for tall slim build"];
function Chat() {
  const send = useServerFn(chatAssistant);
  const [msgs, setMsgs] = reactExports.useState([{
    role: "assistant",
    content: "Hello, I'm your VastraAI stylist. Ask me anything — outfits, occasions, fabrics, palettes."
  }]);
  const [input, setInput] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const endRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [msgs, busy]);
  async function ask(text) {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    setInput("");
    const next = [...msgs, {
      role: "user",
      content
    }];
    setMsgs(next);
    setBusy(true);
    try {
      const profile = JSON.parse(localStorage.getItem("vastra:profile") ?? "{}");
      const {
        reply
      } = await send({
        data: {
          messages: next,
          profile
        }
      });
      setMsgs((m) => [...m, {
        role: "assistant",
        content: reply
      }]);
    } catch (e) {
      setMsgs((m) => [...m, {
        role: "assistant",
        content: "Sorry, I couldn't reach the studio. Please try again."
      }]);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 py-10 lg:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2 inline-flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
      " Stylist chat"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Talk to your stylist." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 rounded-3xl border bg-card overflow-hidden flex flex-col h-[68vh]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-6 space-y-4", children: [
        msgs.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0,
          y: 6
        }, animate: {
          opacity: 1,
          y: 0
        }, className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `max-w-[80%] px-4 py-3 rounded-2xl whitespace-pre-wrap leading-relaxed ${m.role === "user" ? "bg-foreground text-background" : "bg-secondary"}`, children: m.content }) }, i)),
        busy && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Stylist is composing…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: endRef })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-t space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: QUICK.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => ask(q), className: "text-xs px-3 py-1.5 rounded-full border hover:bg-secondary", children: q }, q)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => e.key === "Enter" && ask(), placeholder: "What should I wear to…", className: "flex-1 h-12 rounded-xl border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => ask(), disabled: busy || !input.trim(), className: "h-12 rounded-xl bg-foreground text-background hover:opacity-90", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }) })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  Chat as component
};
