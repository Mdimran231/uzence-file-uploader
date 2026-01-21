export async function hashChunk(chunk: Blob): Promise<string> {
  const buffer = await chunk.arrayBuffer()
  const hash = await crypto.subtle.digest("SHA-256", buffer)

  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("")
}
