export const SRL_STORE_IDS = ["PL60", "pl60"];
export const DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SIX_RED_LEAF_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

function storeIsDisabled(disabledStores: unknown): boolean {
  if (!Array.isArray(disabledStores)) return false;
  const mine = new Set(SRL_STORE_IDS.map((id) => id.toLowerCase()));
  return disabledStores.some((entry) => mine.has(String(entry).trim().toLowerCase()));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function resolveSixRedLeafBannerConfig(rows: unknown): SixRedLeafBannerConfig {
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!isRecord(row)) return HIDDEN_SIX_RED_LEAF_BANNER_CONFIG;
  if (row.enabled !== true) return HIDDEN_SIX_RED_LEAF_BANNER_CONFIG;
  if (storeIsDisabled(row.disabled_stores)) return HIDDEN_SIX_RED_LEAF_BANNER_CONFIG;

  return {
    visible: true,
    href: nonEmptyString(row.href) ?? DEFAULT_HREF,
    desktopImage: nonEmptyString(row.desktop_image),
    mobileImage: nonEmptyString(row.mobile_image),
  };
}
