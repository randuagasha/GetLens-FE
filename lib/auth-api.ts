const apiBase = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api").replace(/\/$/, "");

type ApiError = { error?: { code?: string; message?: string }; message?: string };

export class AuthRequestError extends Error {
  constructor(message: string, readonly status: number, readonly code?: string) {
    super(message);
    this.name = "AuthRequestError";
  }
}

export async function authRequest<T>(path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBase}${path}`, {
      method: body === undefined ? "GET" : "POST",
      credentials: "include",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new Error("Server belum dapat dihubungi. Periksa koneksi lalu coba lagi.");
  }

  const result = await response.json().catch(() => ({})) as T & ApiError;
  if (!response.ok) {
    throw new AuthRequestError(result.error?.message || result.message || "Permintaan belum dapat diproses.", response.status, result.error?.code);
  }
  return result;
}
