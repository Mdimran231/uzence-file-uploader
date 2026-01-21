const uploaded = new Set<string>()

export async function uploadChunk(
  checksum: string,
  failAt: number | null,
  index: number
) {
  await new Promise(r => setTimeout(r, 400))

  if (failAt === index) {
    throw new Error("Simulated server failure")
  }

  uploaded.add(checksum)
}

export function hasChunk(checksum: string) {
  return uploaded.has(checksum)
}
