import { UploadState } from "./uploadTypes"

export type UploadEvent =
  | { type: "SELECT_FILE" }
  | { type: "VALIDATED"; file: File }
  | { type: "START" }
  | { type: "PROGRESS"; uploaded: number; total: number }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "ERROR"; message: string }
  | { type: "COMPLETE" }

export function uploadReducer(
  state: UploadState,
  event: UploadEvent
): UploadState {
  switch (state.status) {
    case "idle":
      if (event.type === "SELECT_FILE") return { status: "validating" }
      return state

    case "validating":
      if (event.type === "VALIDATED")
        return { status: "ready", file: event.file }
      return state

    case "ready":
      if (event.type === "START")
        return {
          status: "uploading",
          progress: { uploadedBytes: 0, totalBytes: state.file.size }
        }
      return state

    case "uploading":
      if (event.type === "PROGRESS")
        return {
          status: "uploading",
          progress: {
            uploadedBytes: event.uploaded,
            totalBytes: event.total
          }
        }
      if (event.type === "PAUSE") return { status: "paused", progress: state.progress }
      if (event.type === "ERROR") return { status: "error", message: event.message }
      if (event.type === "COMPLETE") return { status: "completed" }
      return state

    case "paused":
      if (event.type === "RESUME") return { status: "uploading", progress: state.progress }
      return state

    case "error":
      if (event.type === "RESUME") return { status: "resuming", progress: { uploadedBytes: 0, totalBytes: 0 } }
      return state

    default:
      return state
  }
}
