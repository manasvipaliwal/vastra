import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { u as useNavigate } from "./router-D6I7N0an.js";
import { A as AppShell } from "./AppShell-Cs4iODrg.js";
import { B as Button } from "./button-Bs6QeWNP.js";
import { L as Label, I as Input } from "./label-BosnC35I.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-C-bmci9w.js";
import { c as createLucideIcon } from "./sparkles-mbH5Phf4.js";
import { A as ArrowRight } from "./arrow-right-GLMLUeY0.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
      size.direction = computedStyle.direction;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = children.props?.ref ?? children?.ref;
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom, direction } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const isRTL = direction === "rtl";
    const x = anchorX === "left" ? isRTL ? `right: ${right}` : `left: ${left}` : isRTL ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      ref.current?.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender?.();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && safeToRemove?.();
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const STEPS = [{
  title: "About you",
  fields: [{
    key: "name",
    label: "Name"
  }, {
    key: "age",
    label: "Age",
    type: "number"
  }, {
    key: "gender",
    label: "Style preference",
    options: ["Women", "Men", "Unisex", "Non-binary"]
  }]
}, {
  title: "Body & tone",
  fields: [{
    key: "height",
    label: "Height (cm)",
    type: "number"
  }, {
    key: "weight",
    label: "Weight (kg)",
    type: "number"
  }, {
    key: "bodyType",
    label: "Body type",
    options: ["Slim", "Athletic", "Curvy", "Plus", "Pear", "Hourglass", "Apple", "Rectangle"]
  }, {
    key: "skinTone",
    label: "Skin tone",
    options: ["Fair", "Wheatish", "Olive", "Tan", "Brown", "Deep"]
  }]
}, {
  title: "Style",
  fields: [{
    key: "fit",
    label: "Preferred fit",
    options: ["Tailored", "Relaxed", "Oversized", "Body-hugging"]
  }, {
    key: "style",
    label: "Style",
    options: ["Minimal", "Streetwear", "Ethnic", "Formal", "Casual", "Bohemian", "Luxury", "Editorial"]
  }, {
    key: "occasion",
    label: "Occasion",
    options: ["Daily", "Office", "Date", "Party", "Wedding", "Travel", "Festive", "Workout"]
  }]
}, {
  title: "Context",
  fields: [{
    key: "city",
    label: "City"
  }, {
    key: "season",
    label: "Season",
    options: ["Summer", "Monsoon", "Autumn", "Winter", "Spring"]
  }, {
    key: "weather",
    label: "Weather",
    options: ["Hot", "Warm", "Mild", "Cool", "Cold", "Humid", "Rainy"]
  }, {
    key: "budget",
    label: "Budget",
    options: ["Under ₹1,500", "₹1,500 – ₹3,000", "₹3,000 – ₹6,000", "₹6,000 – ₹12,000", "₹12,000+"]
  }]
}];
const SS_KEY = "vastra:onboarding";
const SS_STEP = "vastra:onboarding-step";
function Manual() {
  const nav = useNavigate();
  const [profile, setProfile] = reactExports.useState({});
  const [step, setStep] = reactExports.useState(0);
  const [hydrated, setHydrated] = reactExports.useState(false);
  reactExports.useEffect(() => {
    try {
      const ss = sessionStorage.getItem(SS_KEY);
      if (ss) setProfile(JSON.parse(ss));
      else {
        const ls = localStorage.getItem("vastra:profile");
        if (ls) setProfile(JSON.parse(ls));
      }
      const scan = sessionStorage.getItem("vastra:scan-analysis");
      if (scan) {
        const analysis = JSON.parse(scan);
        setProfile((p) => ({
          ...p,
          scanAnalysis: analysis,
          style: p.style ?? analysis.style,
          occasion: p.occasion ?? analysis.occasion
        }));
      }
      const s = sessionStorage.getItem(SS_STEP);
      if (s) setStep(Math.min(STEPS.length - 1, Math.max(0, parseInt(s, 10) || 0)));
    } catch {
    }
    setHydrated(true);
  }, []);
  reactExports.useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(SS_KEY, JSON.stringify(profile));
    } catch {
    }
  }, [profile, hydrated]);
  reactExports.useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(SS_STEP, String(step));
    } catch {
    }
  }, [step, hydrated]);
  const cur = STEPS[step];
  const isLast = step === STEPS.length - 1;
  function set(k, v) {
    setProfile((p) => ({
      ...p,
      [k]: v
    }));
  }
  function next() {
    if (isLast) {
      localStorage.setItem("vastra:profile", JSON.stringify(profile));
      sessionStorage.removeItem(SS_KEY);
      sessionStorage.removeItem(SS_STEP);
      sessionStorage.removeItem("vastra:scan-analysis");
      nav({
        to: "/analyzing"
      });
    } else setStep(step + 1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-6 py-10 lg:py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3", children: [
      "Step ",
      String(step + 2).padStart(2, "0")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl", children: cur.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 mb-10 flex items-center gap-2", children: STEPS.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-1 flex-1 rounded-full transition-all ${i <= step ? "bg-foreground" : "bg-border"}` }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 8
    }, animate: {
      opacity: 1,
      y: 0
    }, exit: {
      opacity: 0,
      y: -8
    }, transition: {
      duration: 0.25
    }, className: "grid sm:grid-cols-2 gap-5", children: cur.fields.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: f.options && f.options.length > 4 ? "sm:col-span-2" : "", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-2 block", children: f.label }),
      f.options ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: f.options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => set(f.key, opt), className: `px-4 py-2 rounded-full border text-sm transition ${profile[f.key] === opt ? "bg-foreground text-background border-foreground" : "hover:bg-secondary"}`, children: opt }, opt)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: f.type ?? "text", value: profile[f.key] ?? "", onChange: (e) => set(f.key, e.target.value), className: "h-11 rounded-xl" })
    ] }, f.key)) }, step) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", disabled: step === 0, onClick: () => setStep(step - 1), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
        "Back"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: next, className: "rounded-full bg-foreground text-background h-11 px-7 hover:opacity-90", children: [
        isLast ? "Analyze my style" : "Continue",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
      ] })
    ] })
  ] }) });
}
export {
  Manual as component
};
