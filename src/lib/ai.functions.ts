import { z } from "zod";
import { ApiError } from "@/lib/backend-client";

const API_BASE = process.env.NEXT_PUBLIC_VASTRA_API_URL ?? "http://127.0.0.1:8000";

const chatInput = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().max(4000),
  })).min(1).max(40),
  profile: z.record(z.string(), z.unknown()).optional(),
});

export async function chatAssistant(input: unknown) {
  const data = chatInput.parse(input);
  const url = `${API_BASE}/chat`;
  console.log("Request:", url);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    console.log("Response:", response);
    if (!response.ok) {
      const message = await response.text();
      throw new ApiError(message || response.statusText, url, response.status);
    }
    return await response.json() as { reply: string };
  } catch (error) {
    const apiError = error instanceof ApiError
      ? error
      : new ApiError(error instanceof Error ? error.message : String(error), url);
    console.error("API Error:", apiError);
    throw apiError;
  }
}
