// lib/fetcher.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface FetchOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
  // ISR options
  revalidate?: number | false; // seconds — false = no cache, 0 = no cache, 60 = 60s ISR
  tags?: string[]; // for on-demand revalidation: revalidateTag('products')
  cache?: RequestCache; // 'force-cache' | 'no-store'
  // Auth
  token?: string;
}

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

export async function apiFetch<TResponse, TBody = unknown>(
  endpoint: string,
  options: FetchOptions<TBody> = {},
): Promise<ApiResponse<TResponse>> {
  const {
    method = "GET",
    body,
    headers = {},
    revalidate,
    tags,
    cache,
    token,
  } = options;

  // Build next cache config
  const nextConfig: NextFetchRequestConfig = {};
  if (revalidate !== undefined) nextConfig.revalidate = revalidate;
  if (tags?.length) nextConfig.tags = tags;

  // Resolve cache strategy
  let cacheStrategy: RequestCache | undefined = cache;
  if (!cache && revalidate === false) cacheStrategy = "no-store";
  if (!cache && revalidate === 0) cacheStrategy = "no-store";

  const resolvedHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (token) {
    resolvedHeaders["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers: resolvedHeaders,
      body: body ? JSON.stringify(body) : undefined,
      cache: cacheStrategy,
      next: nextConfig,
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return {
        data: null,
        error: errData?.message || `HTTP error ${res.status}`,
        status: res.status,
      };
    }

    const data: TResponse = await res.json();
    return { data, error: null, status: res.status };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : "Network error",
      status: 0,
    };
  }
}

// ─── Shorthand helpers ───────────────────────────────────────────

export const fetchApi = {
  get: <T>(endpoint: string, options?: Omit<FetchOptions, "method" | "body">) =>
    apiFetch<T>(endpoint, { ...options, method: "GET" }),

  post: <T, B = unknown>(
    endpoint: string,
    body: B,
    options?: Omit<FetchOptions<B>, "method">,
  ) => apiFetch<T, B>(endpoint, { ...options, method: "POST", body }),

  put: <T, B = unknown>(
    endpoint: string,
    body: B,
    options?: Omit<FetchOptions<B>, "method">,
  ) => apiFetch<T, B>(endpoint, { ...options, method: "PUT", body }),

  patch: <T, B = unknown>(
    endpoint: string,
    body: B,
    options?: Omit<FetchOptions<B>, "method">,
  ) => apiFetch<T, B>(endpoint, { ...options, method: "PATCH", body }),

  delete: <T>(
    endpoint: string,
    options?: Omit<FetchOptions, "method" | "body">,
  ) => apiFetch<T>(endpoint, { ...options, method: "DELETE" }),
};
