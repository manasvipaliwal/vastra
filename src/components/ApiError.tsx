"use client";

import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApiError as ApiClientError } from "@/lib/backend-client";

type Props = {
  error: unknown;
  onRetry?: () => void;
};

function detail(error: unknown) {
  if (error instanceof ApiClientError) {
    return {
      message: error.message,
      status: error.status ? String(error.status) : "Network error",
      url: error.url,
    };
  }
  if (error instanceof Error) {
    return { message: error.message, status: "Unknown", url: "Unknown endpoint" };
  }
  return { message: String(error || "Unknown API error"), status: "Unknown", url: "Unknown endpoint" };
}

export function ApiError({ error, onRetry }: Props) {
  const d = detail(error);
  return (
    <div className="rounded-3xl border border-destructive/30 bg-destructive/10 p-6">
      <div className="flex items-center gap-2 font-medium">
        <AlertTriangle className="h-5 w-5" />
        API request failed
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        <div>
          <dt className="text-muted-foreground">Message</dt>
          <dd className="break-words">{d.message}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Status</dt>
          <dd>{d.status}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Endpoint</dt>
          <dd className="break-all">{d.url}</dd>
        </div>
      </dl>
      {onRetry && (
        <Button onClick={onRetry} className="mt-5 rounded-full bg-foreground text-background hover:opacity-90">
          <RefreshCcw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      )}
    </div>
  );
}
