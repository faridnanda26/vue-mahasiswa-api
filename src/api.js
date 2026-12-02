const BASE_URL = import.meta.env.VITE_API_URL

export class ApiError extends Error {
  constructor(status, kode, pesan) {
    super(pesan)
    this.status = status
    this.kode = kode
  }
}

export function ambilToken() {
  return localStorage.getItem('token')
}

export function simpanToken(token) {
  localStorage.setItem('token', token)
}

export function hapusToken() {
  localStorage.removeItem('token')
}

let saatSesiHabis = () => {}

export function aturSaatSesiHabis(fn) {
  saatSesiHabis = fn
}

export async function api(path, { method = 'GET', body, signal } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  const token = ambilToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    })
  } catch (e) {
    if (e.name === 'AbortError') throw e
    throw new ApiError(0, 'JARINGAN', 'Tidak bisa terhubung ke server')
  }

  if (res.status === 204) return null

  const json = await res.json().catch(() => null)

  if (!res.ok) {
    if (res.status === 401 && token) saatSesiHabis()
    throw new ApiError(
      res.status,
      json?.error?.kode ?? 'ERROR',
      json?.error?.pesan ?? 'Terjadi kesalahan pada server',
    )
  }

  return json
}
