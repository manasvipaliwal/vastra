const API_BASE = process.env.NEXT_PUBLIC_VASTRA_API_URL ?? "http://127.0.0.1:8000";

export class ApiError extends Error {
  status?: number;
  url: string;

  constructor(message: string, url: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.url = url;
  }
}

type ScanAnalysis = {
  style: string;
  colors: string[];
  clothing_type: string;
  occasion: string;
  recommendations_context: string;
};

type BackendProduct = {
  id: string;
  title: string;
  brand: string;
  price: number;
  image?: string;
  image_url?: string;
  imageUrl?: string;
  thumbnail?: string;
  product_image?: string;
  productImage?: string;
  product_url: string;
  category: string;
};

export const INCOMPLETE_PREFERENCES_MESSAGE = "Please complete your preferences before getting recommendations.";

type RecommendationPayload = {
  gender: string;
  age: number;
  body_type: string;
  occasion: string;
  weather: string;
  style: string;
  color_preference: string;
  ethnic_or_western: "ethnic" | "western" | "fusion";
  formality: "casual" | "smart casual" | "semi-formal" | "formal" | "festive";
  scan_analysis?: ScanAnalysis;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  color: string;
  fabric: string;
  occasion: string;
  store: string;
  buy_url: string;
  image_url: string;
};

function text(value: unknown) {
  const normalized = String(value ?? "").trim();
  return normalized;
}

function normalizedText(value: unknown) {
  return text(value).toLowerCase();
}

function firstText(...values: unknown[]) {
  for (const value of values) {
    const normalized = normalizedText(value);
    if (normalized) return normalized;
  }
  return "";
}

function genderForBackend(value: unknown) {
  const gender = normalizedText(value);
  if (gender === "women" || gender === "woman") return "female";
  if (gender === "men" || gender === "man") return "male";
  return gender;
}

async function request(url: string, init?: RequestInit) {
  console.log("Request:", url);
  try {
    const response = await fetch(url, init);
    console.log("Response:", response);
    if (!response.ok) {
      const message = await response.text();
      throw new ApiError(message || response.statusText, url, response.status);
    }
    return response;
  } catch (error) {
    const apiError = error instanceof ApiError
      ? error
      : new ApiError(error instanceof Error ? error.message : String(error), url);
    console.error("API Error:", apiError);
    throw apiError;
  }
}

function occasionForBackend(value: unknown) {
  const occasion = normalizedText(value);
  if (["daily", "travel", "date", "party"].includes(occasion)) return "casual";
  if (["office", "formal", "business", "work"].includes(occasion)) return "formal";
  if (["wedding", "festive"].includes(occasion)) return "festive";
  if (["workout", "gym"].includes(occasion)) return "workout";
  return occasion;
}

function weatherForBackend(value: unknown) {
  const weather = normalizedText(value);
  if (["hot", "warm", "humid"].includes(weather)) return "summer";
  if (["cool", "cold"].includes(weather)) return "winter";
  if (["rainy", "monsoon"].includes(weather)) return "monsoon";
  if (["mild", "spring", "autumn"].includes(weather)) return weather;
  return weather;
}

function styleForBackend(value: unknown) {
  const style = normalizedText(value);
  if (["minimal", "luxury", "editorial"].includes(style)) return "modern";
  if (style === "streetwear") return "street";
  if (style === "bohemian") return "boho";
  return style;
}

function clothingFamilyForBackend(style: string, occasion: string): RecommendationPayload["ethnic_or_western"] {
  const combined = `${style} ${occasion}`.toLowerCase();
  if (/(ethnic|festive|wedding|traditional|saree|kurta|lehenga)/.test(combined)) return "ethnic";
  if (/(fusion|indo)/.test(combined)) return "fusion";
  return "western";
}

function formalityForBackend(style: string, occasion: string): RecommendationPayload["formality"] {
  const combined = `${style} ${occasion}`.toLowerCase();
  if (/(wedding|festive)/.test(combined)) return "festive";
  if (/(formal|office|business|work)/.test(combined)) return "formal";
  if (/(date|party|street)/.test(combined)) return "smart casual";
  return "casual";
}

export function toRecommendationPayload(profile: Record<string, any>): RecommendationPayload {
  const scan = profile.scanAnalysis as ScanAnalysis | undefined;
  const occasion = occasionForBackend(profile.occasion ?? scan?.occasion);
  const style = styleForBackend(profile.style ?? scan?.style);
  return {
    gender: genderForBackend(profile.gender),
    age: Number.parseInt(text(profile.age), 10) || 0,
    body_type: firstText(profile.body_type, profile.bodyType),
    occasion,
    weather: weatherForBackend(profile.weather ?? profile.season),
    style,
    color_preference: firstText(
      profile.color_preference,
      profile.colorPreference,
      profile.favoriteColor,
      profile.preferredColor,
      scan?.colors?.[0],
      profile.skinTone,
    ),
    ethnic_or_western: clothingFamilyForBackend(style, occasion),
    formality: formalityForBackend(style, occasion),
    ...(scan ? { scan_analysis: scan } : {}),
  };
}

export function getMissingRecommendationFields(profile: Record<string, any>) {
  const payload = toRecommendationPayload(profile);
  const requiredFields: Array<keyof RecommendationPayload> = [
    "gender",
    "age",
    "body_type",
    "occasion",
    "weather",
    "style",
    "color_preference",
  ];
  return requiredFields.filter((key) => {
    if (key === "age") return !payload.age || payload.age <= 0;
    return !payload[key];
  });
}

function safeImage(product: BackendProduct) {
  return text(
    product.image
    ?? product.image_url
    ?? product.imageUrl
    ?? product.thumbnail
    ?? product.product_image
    ?? product.productImage,
  );
}

function safeProductUrl(product: BackendProduct) {
  return product.product_url || "";
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price || 0);
}

function dataUrlToUpload(dataUrl: string) {
  const [header, payload] = dataUrl.split(",");
  const mime = header.match(/^data:(.*?);base64$/)?.[1] ?? "image/jpeg";
  const binary = atob(payload ?? "");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return { blob: new Blob([bytes], { type: mime }), mime };
}

export async function scanFashionImage(dataUrl: string) {
  const { blob, mime } = dataUrlToUpload(dataUrl);
  const form = new FormData();
  form.append("file", blob, `scan.${mime.split("/")[1] ?? "jpg"}`);
  const url = `${API_BASE}/scan`;
  const res = await request(url, { method: "POST", body: form });
  const analysis = (await res.json()) as ScanAnalysis;
  return {
    status: "valid",
    reason: analysis.recommendations_context,
    analysis,
  };
}

export async function getRecommendations(profile: Record<string, any>, count = 12) {
  const url = `${API_BASE}/recommend`;
  const payload = toRecommendationPayload(profile);
  if (getMissingRecommendationFields(profile).length > 0) {
    throw new ApiError(INCOMPLETE_PREFERENCES_MESSAGE, url);
  }
  const res = await request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = (await res.json()) as { products: BackendProduct[] };
  return parsed.products.slice(0, count).map((product): Product => ({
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
    image_url: safeImage(product),
  }));
}
