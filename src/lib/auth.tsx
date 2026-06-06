"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import {
  getSupabaseDiagnostics,
  supabase,
  verifySupabaseProjectReachable,
} from "@/integrations/supabase/client";

type AuthCtx = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isGuest: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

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
        setUser(s?.user ?? null);
        if (s?.user) setIsGuest(false);
      });
      unsubscribe = () => subscription.unsubscribe();
      supabase.auth.getSession()
        .then(({ data: { session: s } }) => {
          setSession(s);
          setUser(s?.user ?? null);
        })
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    } catch {
      setUser(null);
      setLoading(false);
    }
    return () => unsubscribe?.();
  }, []);

  const value: AuthCtx = {
    user, session, loading, isGuest,
    signIn: async (email, password) => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      setSession(data.session);
      setUser(data.user);
      return {};
    },
    signUp: async (email, password, name) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: name } },
      });
      if (error) return { error: error.message };
      setSession(data.session);
      setUser(data.user);
      return {};
    },
    signInWithGoogle: async () => {
      const redirectTo = `${window.location.origin}/mode`;
      const diagnostics = getSupabaseDiagnostics();

      console.log("Supabase URL:", diagnostics.url);
      console.log("Google OAuth redirect URL:", redirectTo);

      try {
        await verifySupabaseProjectReachable();
      } catch (error) {
        return { error: error instanceof Error ? error.message : String(error) };
      }

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });

      console.log("Supabase OAuth response:", data);

      if (error) return { error: error.message };
      if (!data.url) {
        return {
          error:
            "Supabase did not return a Google OAuth URL. Check that Google provider is enabled in Supabase Auth.",
        };
      }

      window.location.assign(data.url);
      return {};
    },
    signOut: async () => {
      setIsGuest(false);
      setUser(null);
      setSession(null);
      try { await supabase.auth.signOut(); } catch {}
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth outside provider");
  return c;
}
