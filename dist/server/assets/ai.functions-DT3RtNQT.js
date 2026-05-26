import { a2 as TSS_SERVER_FUNCTION, a3 as createServerFn } from "./server-BR7LUJsT.js";
import { f as fashionImageFor } from "./fashion-images-CnZi0xjL.js";
import { o as objectType, s as stringType, n as numberType, r as recordType, u as unknownType, a as arrayType, e as enumType } from "./types-0yb3DQpm.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const API_BASE = process.env.VASTRA_API_URL ?? process.env.VITE_VASTRA_API_URL ?? "http://127.0.0.1:8000";
function text(value, fallback) {
  const normalized = String(value ?? "").trim();
  return normalized || fallback;
}
function budgetToFormality(value) {
  if (/wedding|festive/i.test(value)) return "festive";
  if (/formal|office|business|work/i.test(value)) return "formal";
  if (/date|party/i.test(value)) return "smart casual";
  return "casual";
}
function styleFamily(style, occasion) {
  const combined = `${style} ${occasion}`.toLowerCase();
  if (/(ethnic|festive|wedding|traditional|saree|kurta|lehenga)/.test(combined)) {
    return "ethnic";
  }
  if (/(fusion|indo)/.test(combined)) return "fusion";
  return "western";
}
function toBackendProfile(profile, scan) {
  const occasion = text(profile.occasion ?? scan?.occasion, "Daily");
  const style = text(profile.style ?? scan?.style, "Casual");
  return {
    gender: text(profile.gender, "Unisex"),
    age: Number.parseInt(text(profile.age, "25"), 10) || 25,
    body_type: text(profile.bodyType, "Balanced"),
    occasion,
    weather: text(profile.weather, "Mild"),
    style,
    color_preference: scan?.colors?.length ? scan.colors.join(", ") : text(profile.skinTone, "neutral colors"),
    ethnic_or_western: styleFamily(style, occasion),
    formality: budgetToFormality(`${style} ${occasion}`),
    scan_analysis: scan
  };
}
function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price || 0);
}
async function apiFetch(path, init) {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || `Backend request failed with ${res.status}`);
  }
  return res;
}
function dataUrlToUpload(dataUrl) {
  const [header, payload] = dataUrl.split(",");
  const mime = header.match(/^data:(.*?);base64$/)?.[1] ?? "image/jpeg";
  const binary = atob(payload ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return {
    blob: new Blob([bytes], {
      type: mime
    }),
    mime
  };
}
const validateScanImage_createServerFn_handler = createServerRpc({
  id: "bd91078f104452f94864daed0c5d5c05e5bb55f214c2c325edf9585e34fc0607",
  name: "validateScanImage",
  filename: "src/lib/ai.functions.ts"
}, (opts) => validateScanImage.__executeServer(opts));
const validateScanImage = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  dataUrl: stringType().min(20).max(8e6)
}).parse(d)).handler(validateScanImage_createServerFn_handler, async ({
  data
}) => {
  const {
    blob,
    mime
  } = dataUrlToUpload(data.dataUrl);
  const form = new FormData();
  form.append("file", blob, `scan.${mime.split("/")[1] ?? "jpg"}`);
  const res = await apiFetch("/scan", {
    method: "POST",
    body: form
  });
  const analysis = await res.json();
  return {
    status: "valid",
    reason: analysis.recommendations_context,
    analysis
  };
});
const recommendProducts_createServerFn_handler = createServerRpc({
  id: "973193deaf6671dd9409321871505c0780da747a2b3f8cb4b20dbe00b6cffb58",
  name: "recommendProducts",
  filename: "src/lib/ai.functions.ts"
}, (opts) => recommendProducts.__executeServer(opts));
const recommendProducts = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  profile: recordType(stringType(), unknownType()).default({}),
  count: numberType().min(3).max(24).default(12),
  nonce: stringType().optional()
}).parse(d)).handler(recommendProducts_createServerFn_handler, async ({
  data
}) => {
  const scan = data.profile.scanAnalysis;
  const payload = toBackendProfile(data.profile, scan);
  const res = await apiFetch("/recommend", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const parsed = await res.json();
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
      index
    })
  }));
  return {
    products
  };
});
const chatAssistant_createServerFn_handler = createServerRpc({
  id: "d1561c2551968c3b8fca0ee8bb1302c02482727ce27de068f909b8d7398cb13b",
  name: "chatAssistant",
  filename: "src/lib/ai.functions.ts"
}, (opts) => chatAssistant.__executeServer(opts));
const chatAssistant = createServerFn({
  method: "POST"
}).inputValidator((d) => objectType({
  messages: arrayType(objectType({
    role: enumType(["user", "assistant"]),
    content: stringType().max(4e3)
  })).min(1).max(40),
  profile: recordType(stringType(), unknownType()).optional()
}).parse(d)).handler(chatAssistant_createServerFn_handler, async ({
  data
}) => {
  const latest = data.messages.at(-1)?.content ?? "";
  const profile = data.profile ?? {};
  const occasion = text(profile.occasion, "your occasion");
  const weather = text(profile.weather, "the weather");
  const style = text(profile.style, "your style");
  const reply = [`For ${occasion}, I would keep it ${style.toLowerCase()} and practical for ${weather.toLowerCase()}.`, "Start with one strong clothing piece, then balance it with a quieter layer in a complementary neutral.", "Prioritize breathable fabric, clean fit through the shoulders, and one color from your profile so the outfit feels intentional.", latest.toLowerCase().includes("budget") ? "For budget control, buy the hero garment first and reuse existing basics around it." : "Open your dashboard after saving preferences for product picks from the connected backend."].join(" ");
  return {
    reply
  };
});
export {
  chatAssistant_createServerFn_handler,
  recommendProducts_createServerFn_handler,
  validateScanImage_createServerFn_handler
};
