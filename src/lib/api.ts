export type ApiRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  headers?: Record<string, string>
  body?: unknown
  auth?: boolean
}

export function getApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('token')
}

export async function apiFetch<T = any>(path: string, options: ApiRequestOptions = {}): Promise<Response> {
  const baseUrl = getApiUrl()
  const url = path.startsWith('http') ? path : `${baseUrl}${path}`

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }

  if (options.auth) {
    const token = getToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }

  const init: RequestInit = {
    method: options.method || 'GET',
    headers,
  }

  if (options.body !== undefined) {
    init.body = typeof options.body === 'string' ? options.body : JSON.stringify(options.body)
  }

  return fetch(url, init)
}

export function sseUrl(path: string): string {
  const baseUrl = getApiUrl()
  const token = getToken()
  const url = path.startsWith('http') ? path : `${baseUrl}${path}`
  if (!token) return url
  const sep = url.includes('?') ? '&' : '?'
  return `${url}${sep}token=${encodeURIComponent(token)}`
}

export const api = {
  get: (path: string, auth = false, headers?: Record<string, string>) =>
    apiFetch(path, { method: 'GET', auth, headers }),
  post: (path: string, body?: unknown, auth = false, headers?: Record<string, string>) =>
    apiFetch(path, { method: 'POST', body, auth, headers }),
}


