"use client";

export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "https://cis.kku.ac.th/api";
export const API_KEY =
  process.env.NEXT_PUBLIC_API_KEY ?? "12f7a8ca65653eb46a7c28a7d98b6ea4ff722785c058f0ae7c0d318312afa49d";

type ApiRequestInit = RequestInit & { skipAuth?: boolean };

type JsonUnknown = Record<string, unknown> | Array<unknown>;

export const api = {
  login: `${API_BASE}/classroom/signin`,
  me: `${API_BASE}/classroom/profile`,
  statuses: `${API_BASE}/status`,
  like: (id: string | number) => `${API_BASE}/status/${id}/like`,
  unlike: (id: string | number) => `${API_BASE}/status/${id}/unlike`,
  comments: (id: string | number) => `${API_BASE}/status/${id}/comments`,
  studentsByYear: (year: string) => `${API_BASE}/students?year=${encodeURIComponent(year)}`,
} as const;

function normaliseErrorMessage(payload: unknown, fallback: string) {
  if (!payload) return fallback;
  if (typeof payload === "string") return payload;
  if (typeof payload === "object") {
    const data = payload as JsonUnknown;
    const message =
      (data as Record<string, unknown>)?.message ??
      (data as Record<string, unknown>)?.error ??
      (Array.isArray(data) && data[0]) ??
      null;
    if (typeof message === "string") return message;
  }
  try {
    return JSON.stringify(payload);
  } catch {
    return fallback;
  }
}

export async function apiFetch<T = unknown>(url: string, options: ApiRequestInit = {}): Promise<T> {
  const { skipAuth, headers, ...rest } = options;
  const token = !skipAuth && typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(API_KEY ? { "x-api-key": API_KEY } : {}),
    ...((headers as Record<string, string>) ?? {}),
  };

  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    cache: "no-store",
    ...rest,
    headers: requestHeaders,
  });

  const contentType = response.headers.get("content-type") ?? "";
  const payload = contentType.includes("application/json") ? await response.json() : await response.text();

  if (!response.ok) {
    if (response.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
    const message = normaliseErrorMessage(payload, `${response.status} ${response.statusText}`);
    throw new Error(message);
  }

  return payload as T;
}
