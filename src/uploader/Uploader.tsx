import { useState } from "react"
import { useUploader } from "./useUploader"
import { Dropzone } from "./Dropzone"

interface Props {
  failAt: number | null
}

export function Uploader({ failAt }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const { state, selectFile, startUpload, pause, resume } = useUploader(failAt)

  function onFile(f: File) {
    setFile(f)
    selectFile(f)
  }

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      <Dropzone onFile={onFile} />

      {file && state.status === "ready" && (
        <button
          onClick={() => startUpload(file)}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          Start Upload
        </button>
      )}

      {state.status === "uploading" && (
        <>
          <progress
            value={state.progress.uploadedBytes}
            max={state.progress.totalBytes}
            className="w-full"
            aria-live="polite"
          />
          <button onClick={pause}>Pause</button>
        </>
      )}

      {state.status === "paused" && file && (
        <button onClick={() => resume(file)}>Resume</button>
      )}

      {state.status === "error" && (
        <div role="alert" className="text-red-600">
          {state.message}
        </div>
      )}

      {state.status === "completed" && (
        <div role="status" className="text-green-600">
          Upload complete
        </div>
      )}
    </div>
  )
}
