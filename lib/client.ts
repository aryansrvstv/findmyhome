export async function api<T>(url: string, options?: RequestInit): Promise<T> { const r = await fetch(url, { cache: 'no-store', ...options }); const data = await r.json(); if (!r.ok)
    throw Error(data.error || 'Request failed'); return data as T; }
