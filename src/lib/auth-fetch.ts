import { authClient } from "./auth-client";
import { API_URL } from "./api";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function authFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new ApiError("Please log in to continue", 401);
  }

  const isForm = typeof FormData !== "undefined" && init.body instanceof FormData;

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      ...(isForm ? {} : { "Content-Type": "application/json" }),
      ...((init.headers as Record<string, string> | undefined) ?? {}),
      Authorization: `Bearer ${data.token}`,
    },
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError((body as { message?: string }).message ?? "Request failed", res.status);
  }
  return body as T;
}