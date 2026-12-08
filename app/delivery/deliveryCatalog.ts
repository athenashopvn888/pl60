export const DELIVERY_STORE_ID = "TP60";

export type PricedDeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  images: string[];
  priceOptions: { key: string; label: string; price: number }[];
  effects?: string[];
  category?: string;
  strain?: string;
  thc?: string;
  description?: string | null;
  offers?: unknown[];
};

export type LiveDeliveryMenu = {
  products: PricedDeliveryProduct[];
  importedAt: string;
};

const memory = globalThis as typeof globalThis & { __tp60DeliveryLastGood?: LiveDeliveryMenu };

/**
 * A count floor of 50 rejected the live 49-product menu.
 * Any non-empty, well-formed, same-store priced catalog is the menu.
 * A payload that cannot be used keeps the last good menu in this process.
 */
export function resetDeliveryCatalogCache(): void {
  memory.__tp60DeliveryLastGood = undefined;
}

export function readLastGoodDeliveryCatalog(): LiveDeliveryMenu | null {
  const saved = memory.__tp60DeliveryLastGood;
  return saved && saved.products.length > 0 ? saved : null;
}

export function pricedDeliveryProducts(raw: unknown): PricedDeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  const products: PricedDeliveryProduct[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const product = entry as PricedDeliveryProduct;
    if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) continue;
    if (typeof product.name !== "string" || product.name.trim().length === 0) continue;
    if (typeof product.tier !== "string" || product.tier.length === 0) continue;
    if (!Array.isArray(product.images)) continue;
    if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) continue;
    products.push({
      ...product,
      effects: Array.isArray(product.effects) ? product.effects : [],
    });
  }
  return products;
}

export function parseDeliveryCatalog(status: number, data: Record<string, unknown> | null, storeId: string): LiveDeliveryMenu | null {
  if (!data || data.code === "STORE_NOT_FOUND" || status < 200 || status >= 300 || data.ok === false) return null;
  if (data.storeId !== storeId) return null;
  const products = pricedDeliveryProducts(data.products);
  if (products.length === 0) return null;
  return { products, importedAt: String(data.importedAt || "") };
}

/** Live menu, else the in-process cache, else the shipped snapshot. */
export function resolveDeliveryMenu<T>(input: {
  status: number;
  data: Record<string, unknown> | null;
  storeId: string;
  snapshot: T[];
}): T[] {
  const parsed = parseDeliveryCatalog(input.status, input.data, input.storeId);
  if (parsed) {
    memory.__tp60DeliveryLastGood = parsed;
    return parsed.products as T[];
  }
  const saved = readLastGoodDeliveryCatalog();
  if (saved) return saved.products as T[];
  return input.snapshot;
}

const CATALOG_URL = "https://milestone-1-demo.vercel.app/api/catalog";

/** Server fetch. A browser fetch is origin-gated, so the menu is chosen here. */
export async function loadDeliveryCatalog<T>(snapshot: T[]): Promise<T[]> {
  try {
    const response = await fetch(`${CATALOG_URL}?store=${encodeURIComponent(DELIVERY_STORE_ID)}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    });
    const text = await response.text();
    let data: Record<string, unknown> | null = null;
    try { data = JSON.parse(text) as Record<string, unknown>; } catch { data = null; }
    return resolveDeliveryMenu({ status: response.status, data, storeId: DELIVERY_STORE_ID, snapshot });
  } catch {
    return resolveDeliveryMenu({ status: 0, data: null, storeId: DELIVERY_STORE_ID, snapshot });
  }
}
