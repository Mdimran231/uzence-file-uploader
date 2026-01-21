export const CHUNK_SIZE = 1024 * 1024 // 1MB

export function createChunks(file: File): Blob[] {
  const chunks: Blob[] = []
  let start = 0

  while (start < file.size) {
    chunks.push(file.slice(start, start + CHUNK_SIZE))
    start += CHUNK_SIZE
  }

  return chunks
}
