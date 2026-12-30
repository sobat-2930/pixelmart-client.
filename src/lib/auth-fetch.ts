import { authClient } from "./auth-client";
import { API_URL } from "./api";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const FALLBACK_TTL = 5 * 60 * 1000;
const REFRESH_MARGIN = 60 * 1000;

let cached: { token: string; expiresAt: number } | null = null;
let pending: Promise<string> | null = null;

function tokenExpiry(token: string): number {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))) as {
      exp?: number;
    };
    return payload.exp ? payload.exp * 1000 : Date.now() + FALLBACK_TTL;
  } catch {
    return Date.now() + FALLBACK_TTL;
  }
}

// Call on logout so the next user never reuses the previous token.
export function clearAuthToken() {
  cached = null;
  pending = null;
}

async function getToken(): Promise<string> {
  if (cached && cached.expiresAt - Date.now() > REFRESH_MARGIN) return cached.token;

  if (!pending) {
    pending = (async () => {
      const { data, error } = await authClient.token();
      if (error || !data?.token) throw new ApiError("Please log in to continue", 401);
      cached = { token: data.token, expiresAt: tokenExpiry(data.token) };
      return data.token;
    })().finally(() => {
      pending = null;
    });
  }
  return pending;
}

export async function authFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = typeof FormData !== "undefined" && init.body instanceof FormData;

  const send = (token: string) =>
    fetch(`${API_URL}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        ...(isForm ? {} : { "Content-Type": "application/json" }),
        ...((init.headers as Record<string, string> | undefined) ?? {}),
        Authorization: `Bearer ${token}`,
      },
    });

  let res = await send(await getToken());
  if (res.status === 401) {
    clearAuthToken();
    res = await send(await getToken());
  }

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError((body as { message?: string }).message ?? "Request failed", res.status);
  }
  return body as T;
}