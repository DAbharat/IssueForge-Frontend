"use client"

import React, { useRef, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Crop as CropIcon,
  Loader2,
  Upload,
  X,
} from "lucide-react"
import ImageCropModal from "@/components/common/ImageCropModal"

export type StagedImage = {
  /** Unique key for React lists */
  key: string
  /** Original File object */
  file: File
  /** Object URL for preview */
  previewUrl: string
  /** After cropping this becomes the blob to upload; null = use original file */
  croppedBlob: Blob | null
  /** Whether a crop has been applied */
  cropped: boolean
}

type ImageUploadWithCropProps = {
  /**
   * Called once after crop decisions are made.
   * The parent is responsible for calling createAttachment / the service.
   */
  onUpload: (images: Array<{ file: File; blob: Blob }>) => Promise<void>
  /** Optional: currently uploading state driven by the parent */
  isUploading?: boolean
  /** Max simultaneous images allowed (default: 10) */
  maxImages?: number
  /** Accept string for the file input (default: image/*) */
  accept?: string
}

function uid() {
  return Math.random().toString(36).slice(2)
}

async function fileToBlob(file: File): Promise<Blob> {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      const ab = reader.result as ArrayBuffer
      resolve(new Blob([ab], { type: file.type }))
    }
    reader.readAsArrayBuffer(file)
  })
}

export default function ImageUploadWithCrop({
  onUpload,
  isUploading = false,
  maxImages = 10,
  accept = "image/*",
}: ImageUploadWithCropProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [staged, setStaged] = useState<StagedImage[]>([])
  const [activeIdx, setActiveIdx] = useState(0)
  const [cropIdx, setCropIdx] = useState<number | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  function addFiles(files: FileList | File[]) {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"))
    const remaining = maxImages - staged.length
    const toAdd = arr.slice(0, remaining)

    const newStaged: StagedImage[] = toAdd.map((file) => ({
      key: uid(),
      file,
      previewUrl: URL.createObjectURL(file),
      croppedBlob: null,
      cropped: false,
    }))

    setStaged((prev) => {
      const next = [...prev, ...newStaged]
      setActiveIdx(next.length - 1)
      return next
    })

    if (newStaged.length > 0) {
      const firstNewIdx = staged.length
      setCropIdx(firstNewIdx)
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) addFiles(e.target.files)
    e.target.value = ""
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files)
  }

  function removeImage(idx: number) {
    setStaged((prev) => {
      const next = [...prev]
      URL.revokeObjectURL(next[idx].previewUrl)
      next.splice(idx, 1)
      setActiveIdx((cur) => Math.max(0, Math.min(cur, next.length - 1)))
      return next
    })
  }

  function handleCropComplete(blob: Blob | null) {
    if (cropIdx === null) return

    setStaged((prev) => {
      const next = [...prev]
      next[cropIdx] = {
        ...next[cropIdx],
        croppedBlob: blob,
        cropped: blob !== null,
      }
      return next
    })

    const nextIdx = staged.findIndex(
      (_, i) => i > cropIdx && !staged[i].cropped
    )
    if (nextIdx !== -1) {
      setCropIdx(nextIdx)
    } else {
      setCropIdx(null)
    }
  }

  async function handleUpload() {
    const images: Array<{ file: File; blob: Blob }> = await Promise.all(
      staged.map(async (s) => {
        const blob = s.croppedBlob ?? (await fileToBlob(s.file))
        return { file: s.file, blob }
      })
    )
    await onUpload(images)
    staged.forEach((s) => URL.revokeObjectURL(s.previewUrl))
    setStaged([])
    setActiveIdx(0)
  }

  const canGoPrev = activeIdx > 0
  const canGoNext = activeIdx < staged.length - 1

  return (
    <div className="space-y-3">
      {staged.length > 0 && (
        <div className="relative overflow-hidden rounded-xl border border-[#262626] bg-[#101010]">
          <div className="relative flex h-52 items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={staged[activeIdx]?.previewUrl}
              alt={`Staged preview ${activeIdx + 1}`}
              className="h-full w-full object-contain"
            />

            {staged.length > 1 && (
              <span className="absolute right-3 top-3 rounded-md border border-[#262626] bg-[#151515] px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#EDEDED]">
                {activeIdx + 1}/{staged.length}
              </span>
            )}

            {staged[activeIdx]?.cropped && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#299DE6]/40 bg-[#151515] px-2 py-0.5 text-[11px] font-medium text-[#299DE6]">
                <CropIcon className="h-3 w-3" aria-hidden="true" />
                <span>Cropped</span>
              </span>
            )}

            {canGoPrev && (
              <button
                type="button"
                aria-label="Previous staged image"
                onClick={() => setActiveIdx((i) => i - 1)}
                className="absolute left-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#262626] bg-[#151515] text-[#EDEDED] transition-colors hover:border-[#666666] hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {canGoNext && (
              <button
                type="button"
                aria-label="Next staged image"
                onClick={() => setActiveIdx((i) => i + 1)}
                className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#262626] bg-[#151515] text-[#EDEDED] transition-colors hover:border-[#666666] hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {staged.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-t border-[#262626] bg-[#151515] p-2.5">
              {staged.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  aria-label={`Select staged image ${i + 1}`}
                  onClick={() => setActiveIdx(i)}
                  className={[
                    "relative h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]",
                    i === activeIdx
                      ? "border-[#299DE6]"
                      : "border-[#262626] hover:border-[#666666]",
                  ].join(" ")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.previewUrl}
                    alt={`Thumbnail ${i + 1}`}
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                  {s.cropped && (
                    <span className="absolute bottom-1 right-1 rounded bg-[#151515] p-0.5 text-[#299DE6]">
                      <CropIcon className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] bg-[#151515] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveIdx(activeIdx)
                  setCropIdx(activeIdx)
                }}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <CropIcon className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
                <span>{staged[activeIdx]?.cropped ? "Re-crop" : "Crop"}</span>
              </button>

              <button
                type="button"
                onClick={() => removeImage(activeIdx)}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#929292] transition-colors hover:border-red-500/40 hover:bg-red-950/30 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleUpload}
              disabled={isUploading}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none text-[#299DE6]"
                    aria-hidden="true"
                  />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Upload {staged.length > 1 ? `${staged.length} images` : "image"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {staged.length < maxImages && (
        <label
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragOver(true)
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={[
            "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-6 text-center transition-colors focus-within:border-[#299DE6] focus-within:ring-2 focus-within:ring-[#299DE6]/25",
            isDragOver
              ? "border-[#299DE6] bg-[#299DE6]/10"
              : "border-[#262626] bg-[#101010] hover:border-[#666666]",
          ].join(" ")}
        >
          <Upload className="h-4 w-4 text-[#929292]" aria-hidden="true" />
          <span className="text-[13px] font-medium text-[#EDEDED]">
            {staged.length > 0
              ? "Add more images"
              : "Drag and drop images, or click to browse"}
          </span>
          <span className="text-[12px] text-[#929292]">
            Images only, max 10MB each
            {maxImages > 1 && `, up to ${maxImages}`}
          </span>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={accept}
            className="sr-only"
            onChange={handleFileChange}
          />
        </label>
      )}

      {cropIdx !== null && staged[cropIdx] && (
        <ImageCropModal
          src={staged[cropIdx].previewUrl}
          filename={staged[cropIdx].file.name}
          index={cropIdx}
          total={staged.length}
          onCropComplete={handleCropComplete}
          onClose={() => setCropIdx(null)}
        />
      )}
    </div>
  )
}
