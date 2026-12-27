export const PAGE_SIZE = 9;

export const FILE_TYPES = ["ZIP", "PDF", "PSD", "FIG", "AI", "SVG", "PNG", "MP4", "EPUB", "PPTX"];

export const SORT_OPTIONS = [
  { value: "recent", label: "Recently Added" },
  { value: "popular", label: "Best Selling" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

const ALLOWED_KEYS = [
  "search",
  "category",
  "minPrice",
  "maxPrice",
  "rating",
  "fileType",
  "sort",
  "page",
] as const;

export type ExploreParams = Partial<Record<(typeof ALLOWED_KEYS)[number], string>>;

export function normalizeParams(
  sp: Record<string, string | string[] | undefined>,
): ExploreParams {
  const out: ExploreParams = {};
  for (const key of ALLOWED_KEYS) {
    const raw = sp[key];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (value && value.trim()) out[key] = value.trim();
  }
  return out;
}

export function toQueryString(
  params: ExploreParams,
  extra: Record<string, string | undefined> = {},
): string {
  const merged: Record<string, string | undefined> = { ...params, ...extra };
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(merged)) {
    if (v) qs.set(k, v);
  }
  return qs.toString();
}