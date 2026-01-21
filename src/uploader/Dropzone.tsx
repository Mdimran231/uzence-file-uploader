import { useRef } from "react"

interface Props {
  onFile: (file: File) => void
}

export function Dropzone({ onFile }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return

    const file = files[0]
    if (!file) return

    onFile(file)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload file"
      onClick={() => inputRef.current?.click()}
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
      onDragOver={e => e.preventDefault()}
      onDrop={e => {
        e.preventDefault()
        handleFiles(e.dataTransfer.files)
      }}
      className="border-2 border-dashed border-primary p-10 rounded-xl text-center cursor-pointer focus:outline-none focus:ring-2"
    >
      <p className="text-lg font-medium">
        Drop file here or press Enter
      </p>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={e => handleFiles(e.target.files)}
      />
    </div>
  )
}
