export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function getJSON<T>(
  path: string,
  fallback: T | null = null,
  revalidate: number = 60,
): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate } });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return (await res.json()) as T;
  } catch (error) {
    console.error(`GET ${path} failed`, error instanceof Error ? error.message : error);
    return fallback;
  }
}