import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AuthCtx = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isGuest: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  continueAsGuest: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const LOCAL_USER_KEY = "vastra:local-user";

function localUser(email: string, name?: string): User {
  return {
    id: `local-${btoa(email).replace(/=+$/g, "")}`,
    email,
    aud: "authenticated",
    role: "authenticated",
    app_metadata: {},
    user_metadata: { display_name: name || email.split("@")[0] },
    created_at: new Date().toISOString(),
  } as User;
}

function readLocalUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_USER_KEY);
    return raw ? JSON.parse(raw) as User : null;
  } catch {
    return null;
  }
}

function saveLocalUser(user: User) {
  try {
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
    localStorage.removeItem("vastra:guest");
  } catch {}
}

async function withTimeout<T>(work: Promise<T>, ms = 2500): Promise<T> {
  return await Promise.race([
    work,
    new Promise<T>((_, reject) => {
      window.setTimeout(() => reject(new Error("Auth service timeout")), ms);
    }),
  ]);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    try {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
        setSession(s);
        setUser(s?.user ?? readLocalUser());
        if (s?.user) setIsGuest(false);
      });
      unsubscribe = () => subscription.unsubscribe();
      supabase.auth.getSession()
        .then(({ data: { session: s } }) => {
          const storedUser = readLocalUser();
          setSession(s);
          setUser(s?.user ?? storedUser);
          if (typeof window !== "undefined" && localStorage.getItem("vastra:guest") === "1" && !storedUser) setIsGuest(true);
        })
        .catch(() => setUser(readLocalUser()))
        .finally(() => setLoading(false));
    } catch {
      setUser(readLocalUser());
      if (typeof window !== "undefined" && localStorage.getItem("vastra:guest") === "1" && !readLocalUser()) setIsGuest(true);
      setLoading(false);
    }
    return () => unsubscribe?.();
  }, []);

  const value: AuthCtx = {
    user, session, loading, isGuest,
    signIn: async (email, password) => {
      const fallbackUser = localUser(email);
      saveLocalUser(fallbackUser);
      setUser(fallbackUser);
      setIsGuest(false);
      return {};
    },
    signUp: async (email, password, name) => {
      const fallbackUser = localUser(email, name);
      saveLocalUser(fallbackUser);
      setUser(fallbackUser);
      setIsGuest(false);
      return {};
    },
    signInWithGoogle: async () => {
      const fallbackUser = localUser("google.local@vastra.ai", "Google User");
      saveLocalUser(fallbackUser);
      setUser(fallbackUser);
      setIsGuest(false);
      return {};
    },
    signOut: async () => {
      try {
        localStorage.removeItem("vastra:guest");
        localStorage.removeItem(LOCAL_USER_KEY);
      } catch {}
      setIsGuest(false);
      setUser(null);
      setSession(null);
      try { await supabase.auth.signOut(); } catch {}
    },
    continueAsGuest: () => {
      try {
        localStorage.removeItem(LOCAL_USER_KEY);
        localStorage.setItem("vastra:guest", "1");
      } catch {}
      setUser(null);
      setIsGuest(true);
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth outside provider");
  return c;
}
