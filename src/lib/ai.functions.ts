import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fashionImageFor } from "./fashion-images";

const API_BASE =
  process.env.VASTRA_API_URL ??
  process.env.VITE_VASTRA_API_URL ??
  "http://127.0.0.1:8000";

type BackendProduct = {
  id: string;
  title: string;
  brand: string;
  price: number;
  image: string;
  product_url: string;
  category: string;
};

type ScanAnalysis = {
  style: string;
  colors: string[];
  clothing_type: string;
  occasion: string;
  recommendations_context: string;
};

function text(value: unknown, fallback: string) {
  const normalized = String(value ?? "").trim();
  return normalized || fallback;
}

function budgetToFormality(value: string) {
  if (/wedding|festive/i.test(value)) return "festive";
  if (/formal|office|business|work/i.test(value)) return "formal";
  if (/date|party/i.test(value)) return "smart casual";
  return "casual";
}

function styleFamily(style: string, occasion: string) {
  const combined = `${style} ${occasion}`.toLowerCase();
  if (/(ethnic|festive|wedding|traditional|saree|kurta|lehenga)/.test(combined)) {
    return "ethnic";
  }
  if (/(fusion|indo)/.test(combined)) return "fusion";
  return "western";
}

function toBackendProfile(profile: Record<string, unknown>, scan?: ScanAnalysis) {
  const occasion = text(profile.occasion ?? scan?.occasion, "Daily");
  const style = text(profile.style ?? scan?.style, "Casual");
  return {
    gender: text(profile.gender, "Unisex"),
    age: Number.parseInt(text(profile.age, "25"), 10) || 25,
    body_type: text(profile.bodyType, "Balanced"),
    occasion,
    weather: text(profile.weather, "Mild"),
    style,
    color_preference: scan?.colors?.length
      ? scan.colors.join(", ")
      : text(profile.skinTone, "neutral colors"),
    ethnic_or_western: styleFamily(style, occasion),
    formality: budgetToFormality(`${style} ${occasion}`),
    scan_analysis: scan,
  };
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price || 0);
}

async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || `Backend request failed with ${res.status}`);
  }
  return res;
}

function dataUrlToUpload(dataUrl: string) {
  const [header, payload] = dataUrl.split(",");
  const mime = header.match(/^data:(.*?);base64$/)?.[1] ?? "image/jpeg";
  const binary = atob(payload ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return { blob: new Blob([bytes], { type: mime }), mime };
}

export const validateScanImage = createServerFn({ method: "POST" })
  .inputValidator((d: { dataUrl: string }) =>
    z.object({ dataUrl: z.string().min(20).max(8_000_000) }).parse(d),
  )
  .handler(async ({ data }) => {
    const { blob, mime } = dataUrlToUpload(data.dataUrl);
    const form = new FormData();
    form.append("file", blob, `scan.${mime.split("/")[1] ?? "jpg"}`);
    const res = await apiFetch("/scan", { method: "POST", body: form });
    const analysis = (await res.json()) as ScanAnalysis;
    return {
      status: "valid",
      reason: analysis.recommendations_context,
      analysis,
    };
  });

export const recommendProducts = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({
      profile: z.record(z.string(), z.unknown()).default({}),
      count: z.number().min(3).max(24).default(12),
      nonce: z.string().optional(),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const scan = data.profile.scanAnalysis as ScanAnalysis | undefined;
    const payload = toBackendProfile(data.profile, scan);
    const res = await apiFetch("/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const parsed = (await res.json()) as { products: BackendProduct[] };
    const products = parsed.products.slice(0, data.count).map((product, index) => ({
      id: product.id,
      name: product.title,
      category: product.category,
      description: `${product.title} selected for ${payload.occasion} in a ${payload.style} style.`,
      price: formatPrice(product.price),
      color: payload.color_preference,
      fabric: "Curated fabric",
      occasion: payload.occasion,
      store: product.brand,
      buy_url: product.product_url,
      image_url: product.image || fashionImageFor({
        category: product.category,
        name: product.title,
        index,
      }),
    }));
    return { products };
  });

export const chatAssistant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({
      messages: z.array(z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(4000),
      })).min(1).max(40),
      profile: z.record(z.string(), z.unknown()).optional(),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const latest = data.messages.at(-1)?.content ?? "";
    const profile = data.profile ?? {};
    const occasion = text(profile.occasion, "your occasion");
    const weather = text(profile.weather, "the weather");
    const style = text(profile.style, "your style");
    const reply = [
      `For ${occasion}, I would keep it ${style.toLowerCase()} and practical for ${weather.toLowerCase()}.`,
      "Start with one strong clothing piece, then balance it with a quieter layer in a complementary neutral.",
      "Prioritize breathable fabric, clean fit through the shoulders, and one color from your profile so the outfit feels intentional.",
      latest.toLowerCase().includes("budget")
        ? "For budget control, buy the hero garment first and reuse existing basics around it."
        : "Open your dashboard after saving preferences for product picks from the connected backend.",
    ].join(" ");
    return { reply };
  });
