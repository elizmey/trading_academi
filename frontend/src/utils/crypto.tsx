const STORAGE_KEY_PREFIX = 'ta_'

function deriveKey() {
  const stored = sessionStorage.getItem('ta_session_key')
  if (stored) return stored
  const storedLocal = localStorage.getItem('ta_session_key')
  if (storedLocal) {
    sessionStorage.setItem('ta_session_key', storedLocal)
    return storedLocal
  }
  const key = Array.from({ length: 32 }, () => Math.random().toString(36)[2]).join('')
  sessionStorage.setItem('ta_session_key', key)
  localStorage.setItem('ta_session_key', key)
  return key
}

function xorEncode(str: string, key: string): string {
  return Array.from(str).map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ key.charCodeAt(i % key.length))).join('')
}

function toBase64(str: string): string {
  try { return btoa(unescape(encodeURIComponent(str))) } catch { return btoa(str) }
}

function fromBase64(str: string): string {
  try { return decodeURIComponent(escape(atob(str))) } catch { return atob(str) }
}

export function encryptData(data: unknown): string {
  const key = deriveKey()
  const json = JSON.stringify(data)
  const encoded = xorEncode(json, key)
  return toBase64(encoded)
}

export function decryptData(encrypted: string): unknown {
  try {
    const key = deriveKey()
    const decoded = fromBase64(encrypted)
    const json = xorEncode(decoded, key)
    return JSON.parse(json)
  } catch {
    return null
  }
}

export function getSecureStore(key: string): unknown[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREFIX + key)
    if (!raw) return []
    const decrypted = decryptData(raw)
    return (decrypted as unknown[]) || []
  } catch {
    return []
  }
}

export function setSecureStore(key: string, data: unknown): void {
  try {
    const encrypted = encryptData(data)
    localStorage.setItem(STORAGE_KEY_PREFIX + key, encrypted)
  } catch (e: unknown) {
    throw new Error('Error al guardar datos: ' + (e as Error).message)
  }
}

export function clearSecureStore(key: string): void {
  localStorage.removeItem(STORAGE_KEY_PREFIX + key)
}

export function clearAllSecureStores() {
  Object.keys(localStorage)
    .filter(k => k.startsWith(STORAGE_KEY_PREFIX))
    .forEach(k => localStorage.removeItem(k))
  localStorage.removeItem('ta_session_key')
  sessionStorage.removeItem('ta_session_key')
}
