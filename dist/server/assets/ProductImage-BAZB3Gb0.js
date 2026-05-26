import { c as createLucideIcon } from "./sparkles-mbH5Phf4.js";
import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { c as cn } from "./button-Bs6QeWNP.js";
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      key: "mvr1a0"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode);
const placeholderFashion = "/assets/placeholder-fashion-v5MarqEO.jpg";
function isSafe(url) {
  return !!url && typeof url === "string" && url.startsWith("https://");
}
function ProductImage({ src, alt, className, loading = "lazy" }) {
  const initial = isSafe(src) ? src : placeholderFashion;
  const [current, setCurrent] = reactExports.useState(initial);
  const [loaded, setLoaded] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setCurrent(isSafe(src) ? src : placeholderFashion);
    setLoaded(false);
  }, [src]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("relative w-full h-full overflow-hidden bg-secondary", className), children: [
    !loaded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 animate-pulse bg-gradient-to-br from-secondary to-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: current,
        alt,
        loading,
        onLoad: () => setLoaded(true),
        onError: () => {
          if (current !== placeholderFashion) {
            setCurrent(placeholderFashion);
          } else {
            setLoaded(true);
          }
        },
        className: cn(
          "w-full h-full object-cover transition-opacity duration-500",
          loaded ? "opacity-100" : "opacity-0"
        )
      }
    )
  ] });
}
export {
  ExternalLink as E,
  Heart as H,
  ProductImage as P
};
