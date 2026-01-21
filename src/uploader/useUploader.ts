import { useReducer, useRef } from "react"
import { uploadReducer } from "./uploadReducer"
import { UploadState } from "./uploadTypes"
import { createChunks } from "./chunker"
import { hashChunk } from "./checksum"
import { saveUpload, loadUpload, clearUpload } from "./persistence"
import { uploadChunk, hasChunk } from "./mockServer"

const initialState: UploadState = { status: "idle" }

export function useUploader(failAt: number | null) {
  const [state, dispatch] = useReducer(uploadReducer, initialState)
  const abortRef = useRef(false)

  function selectFile(file: File) {
    dispatch({ type: "SELECT_FILE" })
    dispatch({ type: "VALIDATED", file })
  }

  async function startUpload(file: File) {
    dispatch({ type: "START" })
    abortRef.current = false

    const chunks = createChunks(file)
    const uploadKey = `${file.name}-${file.size}`

    const stored = loadUpload(uploadKey)
    const uploadedChecksums = new Set<string>(stored?.uploaded ?? [])

    let uploadedBytes = 0

    for (let i = 0; i < chunks.length; i++) {
      if (abortRef.current) return

      const chunk = chunks[i]
      if (!chunk) {
        dispatch({ type: "ERROR", message: "Chunk missing – data corrupted" })
        return
      }

      const checksum = await hashChunk(chunk)

      // Already uploaded (resume support)
      if (uploadedChecksums.has(checksum) || hasChunk(checksum)) {
        uploadedBytes += chunk.size
        continue
      }

      try {
        await uploadChunk(checksum, failAt, i)
        uploadedChecksums.add(checksum)
        uploadedBytes += chunk.size

        saveUpload(uploadKey, {
          fileName: file.name,
          size: file.size,
          uploaded: Array.from(uploadedChecksums)
        })

        dispatch({
          type: "PROGRESS",
          uploaded: uploadedBytes,
          total: file.size
        })
      } catch (err) {
        dispatch({
          type: "ERROR",
          message: (err as Error).message || "Upload failed"
        })
        return
      }
    }

    clearUpload(uploadKey)
    dispatch({ type: "COMPLETE" })
  }

  function pause() {
    abortRef.current = true
    dispatch({ type: "PAUSE" })
  }

  function resume(file: File) {
    abortRef.current = false
    dispatch({ type: "RESUME" })
    startUpload(file)
  }

  return {
    state,
    selectFile,
    startUpload,
    pause,
    resume
  }
}
