"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { ApiError } from "@/components/ApiError";
import { Button } from "@/components/ui/button";
import { getMissingRecommendationFields, getRecommendations, INCOMPLETE_PREFERENCES_MESSAGE, type Product } from "@/lib/backend-client";

export default function Analyzing() {
  const router = useRouter();
  const [apiError, setApiError] = useState<unknown>(null);
  const [preferenceError, setPreferenceError] = useState<string | null>(null);

  async function loadRecommendations() {
    setApiError(null);
    setPreferenceError(null);
    try {
      const profile = JSON.parse(localStorage.getItem("vastra:profile") ?? "{}");
      const scan = sessionStorage.getItem("vastra:scan-analysis");
      const fullProfile = scan ? { ...profile, scanAnalysis: JSON.parse(scan) } : profile;
      if (getMissingRecommendationFields(fullProfile).length > 0) {
        setPreferenceError(INCOMPLETE_PREFERENCES_MESSAGE);
        return;
      }
      const products = await getRecommendations(fullProfile, 12);
      sessionStorage.setItem("vastra:recommendations", JSON.stringify(products satisfies Product[]));
      router.push("/dashboard");
    } catch (error) {
      setApiError(error);
    }
  }

  useEffect(() => {
    void loadRecommendations();
  }, []);

  return (
    <AppShell>
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="relative mx-auto w-32 h-32 mb-10">
            <motion.div className="absolute inset-0 rounded-full gradient-luxe" animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
            <motion.div className="absolute inset-3 rounded-full bg-background" />
            <motion.div className="absolute inset-6 rounded-full gradient-luxe opacity-50" animate={{ scale: [1, .8, 1] }} transition={{ duration: 2, repeat: Infinity }} />
          </div>
          <h1 className="font-display text-4xl mb-3">Analyzing your fashion profile...</h1>
          {!apiError && !preferenceError && <p className="text-muted-foreground">Waiting for backend recommendations...</p>}
          {preferenceError ? (
            <div className="mt-6 rounded-3xl border bg-card p-6">
              <p className="text-muted-foreground">{preferenceError}</p>
              <Button onClick={loadRecommendations} className="mt-5 rounded-full bg-foreground text-background hover:opacity-90">Retry</Button>
            </div>
          ) : null}
          {apiError ? <div className="mt-6"><ApiError error={apiError} onRetry={loadRecommendations} /></div> : null}
        </div>
      </div>
    </AppShell>
  );
}
