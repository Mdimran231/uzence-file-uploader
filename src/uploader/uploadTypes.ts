export type UploadStatus =
  | "idle"
  | "validating"
  | "ready"
  | "uploading"
  | "paused"
  | "error"
  | "completed"
  | "resuming"

export interface UploadProgress {
  uploadedBytes: number
  totalBytes: number
}

export type UploadState =
  | { status: "idle" }
  | { status: "validating" }
  | { status: "ready"; file: File }
  | { status: "uploading"; progress: UploadProgress }
  | { status: "paused"; progress: UploadProgress }
  | { status: "error"; message: string }
  | { status: "completed" }
  | { status: "resuming"; progress: UploadProgress }
