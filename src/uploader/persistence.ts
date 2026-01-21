interface StoredUpload {
  fileName: string
  size: number
  uploaded: string[]
}

export function saveUpload(key: string, data: StoredUpload) {
  localStorage.setItem(key, JSON.stringify(data))
}

export function loadUpload(key: string): StoredUpload | null {
  const raw = localStorage.getItem(key)
  return raw ? (JSON.parse(raw) as StoredUpload) : null
}

export function clearUpload(key: string) {
  localStorage.removeItem(key)
}
