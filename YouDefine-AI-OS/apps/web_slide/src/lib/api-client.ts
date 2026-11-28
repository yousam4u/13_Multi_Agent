export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body ? { "content-type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    throw new ApiError(data.error || "요청을 처리하지 못했어요.", response.status);
  }
  return data;
}

export async function startClass(deckId: string) {
  return api<{ code: string; resumed: boolean }>("/api/sessions", {
    method: "POST",
    body: JSON.stringify({ deckId }),
  });
}
