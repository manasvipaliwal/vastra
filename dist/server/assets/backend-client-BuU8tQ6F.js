import { c as createLucideIcon } from "./sparkles-mbH5Phf4.js";
import { f as fashionImageFor } from "./fashion-images-CnZi0xjL.js";
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const API_BASE = "http://127.0.0.1:8000";
const RETAILER_HOSTS = [
  "myntra.com",
  "ajio.com",
  "nykaafashion.com",
  "zara.com",
  "hm.com",
  "amazon.in",
  "google.com"
];
function text(value, fallback) {
  const normalized = String(value ?? "").trim();
  return normalized || fallback;
}
function formalityFor(style, occasion) {
  const combined = `${style} ${occasion}`;
  if (/wedding|festive/i.test(combined)) return "festive";
  if (/formal|office|business|work/i.test(combined)) return "formal";
  if (/date|party/i.test(combined)) return "smart casual";
  return "casual";
}
function clothingFamily(style, occasion) {
  const combined = `${style} ${occasion}`.toLowerCase();
  if (/(ethnic|festive|wedding|traditional|saree|kurta|lehenga)/.test(combined)) {
    return "ethnic";
  }
  if (/(fusion|indo)/.test(combined)) return "fusion";
  return "western";
}
function toBackendProfile(profile) {
  const scan = profile.scanAnalysis;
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
    ethnic_or_western: clothingFamily(style, occasion),
    formality: formalityFor(style, occasion),
    scan_analysis: scan
  };
}
function safeImage(product, index) {
  if (!product.id.startsWith("fallback-") && product.image && product.image.startsWith("https://") && !product.image.includes("source.unsplash.com")) {
    return product.image;
  }
  return fashionImageFor({ category: product.category, name: product.title, index });
}
function safeProductUrl(product) {
  try {
    const url = new URL(product.product_url);
    if (RETAILER_HOSTS.some((host) => url.hostname.includes(host))) return url.toString();
  } catch {
  }
  return `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(`${product.title} ${product.brand} buy online India`)}`;
}
function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price || 0);
}
function localProducts(payload, count) {
  const isEthnic = /ethnic|fusion/i.test(payload.ethnic_or_western);
  const isFormal = /formal|office|business|work/i.test(`${payload.formality} ${payload.occasion}`);
  const isFestive = /festive|wedding|party/i.test(`${payload.formality} ${payload.occasion}`);
  const base = isEthnic ? [
    ["kurta", "Textured cotton kurta", 1899, "Myntra"],
    ["saree", "Contemporary drape saree", 3499, "Nykaa Fashion"],
    ["kurta", "Straight-fit kurta set", 2299, "AJIO"],
    ["lehenga", "Light festive lehenga set", 5499, "Myntra"]
  ] : isFormal ? [
    ["blazer", "Tailored single-breasted blazer", 3999, "Zara"],
    ["shirt", "Crisp relaxed-fit shirt", 1499, "H&M"],
    ["trousers", "High-waist tailored trousers", 1999, "Myntra"],
    ["dress", "Minimal workday midi dress", 2799, "AJIO"]
  ] : [
    ["shirt", "Easy linen overshirt", 1799, "H&M"],
    ["jeans", "Clean straight-leg denim", 2299, "Myntra"],
    ["dress", "Soft day-out midi dress", 2499, "AJIO"],
    ["coord", "Relaxed co-ord set", 2999, "Nykaa Fashion"]
  ];
  const accent = isFestive ? [["kurta", "Embroidered festive layer", 3299, "Myntra"]] : [["jacket", "Lightweight layering jacket", 2599, "Amazon India"]];
  const pool = [...base, ...accent, ...base, ...accent];
  return pool.slice(0, count).map(([category, name, price, store], index) => {
    const query = `${name} ${payload.gender} ${payload.occasion}`;
    return {
      id: `local-${category}-${index}`,
      name: String(name),
      category: String(category),
      description: `${name} selected for ${payload.occasion} in a ${payload.style} style.`,
      price: formatPrice(Number(price)),
      color: payload.color_preference,
      fabric: isFestive ? "Festive weave" : isFormal ? "Structured blend" : "Breathable cotton blend",
      occasion: payload.occasion,
      store: String(store),
      buy_url: `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(`${query} buy online India`)}`,
      image_url: fashionImageFor({ category: String(category), name: String(name), query, index })
    };
  });
}
function dataUrlToUpload(dataUrl) {
  const [header, payload] = dataUrl.split(",");
  const mime = header.match(/^data:(.*?);base64$/)?.[1] ?? "image/jpeg";
  const binary = atob(payload ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return { blob: new Blob([bytes], { type: mime }), mime };
}
async function scanFashionImage(dataUrl) {
  const { blob, mime } = dataUrlToUpload(dataUrl);
  const form = new FormData();
  form.append("file", blob, `scan.${mime.split("/")[1] ?? "jpg"}`);
  const res = await fetch(`${API_BASE}/scan`, { method: "POST", body: form });
  if (!res.ok) throw new Error(await res.text());
  const analysis = await res.json();
  return {
    status: "valid",
    reason: analysis.recommendations_context,
    analysis
  };
}
async function getRecommendations(profile, count = 12) {
  const payload = toBackendProfile(profile);
  try {
    const res = await fetch(`${API_BASE}/recommend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(await res.text());
    const parsed = await res.json();
    const products = parsed.products.slice(0, count).map((product, index) => ({
      id: product.id,
      name: product.title,
      category: product.category,
      description: `${product.title} selected for ${payload.occasion} in a ${payload.style} style.`,
      price: formatPrice(product.price),
      color: payload.color_preference,
      fabric: "Curated fabric",
      occasion: payload.occasion,
      store: product.brand,
      buy_url: safeProductUrl(product),
      image_url: safeImage(product, index)
    }));
    return products.length ? products : localProducts(payload, count);
  } catch (error) {
    console.warn("Using local VastraAI recommendations", error);
    return localProducts(payload, count);
  }
}
export {
  LoaderCircle as L,
  getRecommendations as g,
  scanFashionImage as s
};
