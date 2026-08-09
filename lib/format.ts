export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatPKR(amount: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function parseImages(json: string): string[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export type ProductAttribute = { label: string; value: string };

export function parseAttributes(
  json: string | null | undefined,
): ProductAttribute[] {
  if (!json) return [];
  try {
    const parsed = JSON.parse(json);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (x): x is ProductAttribute =>
          Boolean(x) &&
          typeof x === "object" &&
          typeof (x as ProductAttribute).label === "string" &&
          typeof (x as ProductAttribute).value === "string",
      )
      .map((x) => ({ label: x.label, value: x.value }));
  } catch {
    return [];
  }
}

export function discountPercent(
  price: number,
  compareAtPrice?: number | null,
) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export const defaultPlantAttributes: ProductAttribute[] = [
  { label: "Delivery Time", value: "1–4 Days Across Pakistan" },
  { label: "Plant Type", value: "Nursery-grown premium plant" },
  { label: "Pot", value: "Nursery pot included" },
  { label: "Sunlight", value: "As per variety" },
  { label: "Watering", value: "Moderate — keep soil lightly moist" },
  { label: "Packing", value: "Safe & Secure Packing" },
  { label: "Warranty", value: "6-Day Damage Replacement Guarantee" },
];

/** Accepts a bare Maps embed URL or a full <iframe …> snippet. */
export function normalizeMapEmbedUrl(input: string | null | undefined) {
  if (!input) return "";
  const trimmed = input.trim();
  const srcMatch = trimmed.match(/src=["']([^"']+)["']/i);
  if (srcMatch?.[1]) return srcMatch[1].trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return trimmed;
}

export function generateOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.floor(Math.random() * 900 + 100);
  return `PNF-${stamp}-${rand}`;
}
