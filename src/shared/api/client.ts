import { API_URL, LAB_API_KEY } from './config';

const TOKEN_KEY = 'vestia.token';

export const getToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setToken = (token: string | null): void => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* almacenamiento no disponible: la sesión dura lo que dure la pestaña */
  }
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
  }
}

function authHeaders(init: RequestInit): Headers {
  const headers = new Headers(init.headers);
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (LAB_API_KEY) headers.set('x-api-key', LAB_API_KEY);
  return headers;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { ...init, headers: authHeaders(init) });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string; code?: string };
    throw new ApiError(body.message ?? `Error ${res.status}`, res.status, body.code);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export function apiJson<T>(path: string, method: string, body?: unknown): Promise<T> {
  return apiFetch<T>(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

/** URL para <img>: las etiquetas no envían cabeceras, así que la sesión viaja en la URL. */
export function imgSrc(path: string): string {
  const token = getToken();
  const sep = path.includes('?') ? '&' : '?';
  return `${API_URL}${path}${token ? `${sep}access_token=${token}` : ''}`;
}

/** Descarga una imagen protegida y devuelve una URL local para mostrarla o descargarla. */
export async function apiBlobUrl(path: string): Promise<string> {
  const res = await fetch(`${API_URL}${path}`, { headers: authHeaders({}) });
  if (!res.ok) throw new ApiError(`Error ${res.status}`, res.status);
  return URL.createObjectURL(await res.blob());
}
