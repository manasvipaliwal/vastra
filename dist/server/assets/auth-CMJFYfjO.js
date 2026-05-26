import { r as reactExports, W as jsxRuntimeExports } from "./server-BR7LUJsT.js";
import { R as Route, a as useAuth, u as useNavigate, L as Link, t as toast } from "./router-D6I7N0an.js";
import { B as Button } from "./button-Bs6QeWNP.js";
import { L as Label, I as Input } from "./label-BosnC35I.js";
import { m as motion } from "./proxy-C-bmci9w.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./types-0yb3DQpm.js";
function Auth() {
  const {
    mode
  } = Route.useSearch();
  const isSignup = mode === "signup";
  const {
    signIn,
    signUp,
    signInWithGoogle,
    continueAsGuest
  } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [name, setName] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const fn = isSignup ? signUp(email, password, name) : signIn(email, password);
      const {
        error
      } = await fn;
      if (error) toast.error(error);
      else {
        toast.success(isSignup ? "Welcome to VastraAI" : "Welcome back");
        nav({
          to: "/mode"
        });
      }
    } finally {
      setBusy(false);
    }
  }
  async function google() {
    setBusy(true);
    try {
      const {
        error
      } = await signInWithGoogle();
      if (error) {
        toast.error(error);
      } else {
        toast.success("Welcome to VastraAI");
        nav({
          to: "/mode"
        });
      }
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen grid lg:grid-cols-2 bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative hidden lg:block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1400&q=80", alt: "Editorial", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-10 left-10 right-10 text-background", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-5xl leading-tight", children: [
          "An atelier",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "for your wardrobe."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 opacity-80 text-sm max-w-md", children: "Personal styling, refined by AI." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "absolute top-8 left-8 text-background/90 text-sm", children: "← Back" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 0.5
    }, className: "flex items-center justify-center p-6 sm:p-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "lg:hidden text-sm text-muted-foreground", children: "← Back" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl mt-4", children: isSignup ? "Create your account" : "Welcome back" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: isSignup ? "Begin your style journey." : "Continue where you left off." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mt-8 space-y-4", children: [
        isSignup && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "name", value: name, onChange: (e) => setName(e.target.value), required: true, className: "mt-1.5 h-11 rounded-xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "mt-1.5 h-11 rounded-xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "password", type: "password", minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "mt-1.5 h-11 rounded-xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: busy, className: "w-full h-11 rounded-xl bg-foreground text-background hover:opacity-90", children: busy ? "..." : isSignup ? "Create account" : "Login" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "my-6 flex items-center gap-3 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
        "OR",
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: google, disabled: busy, variant: "outline", className: "w-full h-11 rounded-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "w-4 h-4 mr-2", viewBox: "0 0 48 48", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FFC107", d: "M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.3 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FF3D00", d: "M6.3 14.7l6.6 4.8C14.7 16.3 19 13.5 24 13.5c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.3 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#4CAF50", d: "M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.5 2.4-7.2 2.4-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.6 39.6 16.2 44 24 44z" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#1976D2", d: "M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4-4.1 5.6l6.2 5.2c-.4.4 6.6-4.8 6.6-14.8 0-1.3-.1-2.4-.4-3.5z" })
          ] }),
          "Continue with Google"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "ghost", className: "w-full h-11 rounded-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/mode", onClick: () => continueAsGuest(), children: "Continue as guest" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-8 text-sm text-center text-muted-foreground", children: [
        isSignup ? "Have an account?" : "New to VastraAI?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", search: {
          mode: isSignup ? "login" : "signup"
        }, className: "text-foreground font-medium hover:underline", children: isSignup ? "Login" : "Sign up" })
      ] })
    ] }) })
  ] });
}
export {
  Auth as component
};
