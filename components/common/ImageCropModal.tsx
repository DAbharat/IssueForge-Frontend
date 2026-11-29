"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import ReactCrop, {
  type Crop,
  centerCrop,
  makeAspectCrop,
} from "react-image-crop"
import "react-image-crop/dist/ReactCrop.css"
import { CropIcon, SkipForward, X } from "lucide-react"

type ImageCropModalProps = {
  /** Object URL of the image to crop */
  src: string
  /** Original filename to preserve in the output Blob */
  filename: string
  /** Current image index (0-based) */
  index: number
  /** Total number of images queued */
  total: number
  /** Called with the cropped Blob, or null if user skips crop */
  onCropComplete: (blob: Blob | null) => void
  /** Called when user closes or cancels the modal */
  onClose: () => void
}

async function getCroppedBlob(
  image: HTMLImageElement,
  crop: Crop
): Promise<Blob | null> {
  const canvas = document.createElement("canvas")
  const scaleX = image.naturalWidth / image.width
  const scaleY = image.naturalHeight / image.height

  canvas.width = Math.floor(crop.width * scaleX)
  canvas.height = Math.floor(crop.height * scaleY)

  const ctx = canvas.getContext("2d")
  if (!ctx) return null

  ctx.drawImage(
    image,
    crop.x * scaleX,
    crop.y * scaleY,
    crop.width * scaleX,
    crop.height * scaleY,
    0,
    0,
    canvas.width,
    canvas.height
  )

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.92)
  })
}

export default function ImageCropModal({
  src,
  filename,
  index,
  total,
  onCropComplete,
  onClose,
}: ImageCropModalProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [crop, setCrop] = useState<Crop>()
  const [isCropping, setIsCropping] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isCropping) {
        event.preventDefault()
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isCropping, onClose])

  const onImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      const { width, height } = e.currentTarget
      const initial = centerCrop(
        makeAspectCrop({ unit: "%", width: 80 }, 4 / 3, width, height),
        width,
        height
      )
      setCrop(initial)
    },
    []
  )

  async function handleApplyCrop() {
    if (!imgRef.current || !crop || crop.width === 0 || crop.height === 0) {
      onCropComplete(null)
      return
    }
    setIsCropping(true)
    try {
      const blob = await getCroppedBlob(imgRef.current, crop)
      onCropComplete(blob)
    } finally {
      setIsCropping(false)
    }
  }

  function handleSkip() {
    onCropComplete(null)
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isCropping) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-crop-modal-title"
        className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515] shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#262626] px-5 py-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <CropIcon
              className="h-4 w-4 shrink-0 text-[#929292]"
              aria-hidden="true"
            />
            <h2
              id="image-crop-modal-title"
              className="truncate text-[14px] font-medium text-[#EDEDED]"
            >
              Crop image
            </h2>
            {total > 1 && (
              <span className="rounded-md border border-[#262626] bg-[#101010] px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#929292]">
                {index + 1} / {total}
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label="Close crop dialog"
            disabled={isCropping}
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Crop area */}
        <div className="flex max-h-[60vh] items-center justify-center overflow-auto bg-[#101010] p-4">
          <ReactCrop
            crop={crop}
            onChange={(c) => setCrop(c)}
            minWidth={20}
            minHeight={20}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={src}
              alt={`Crop preview for ${filename}`}
              onLoad={onImageLoad}
              style={{ maxHeight: "55vh", maxWidth: "100%", objectFit: "contain" }}
            />
          </ReactCrop>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-[#262626] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[#929292]">
            Drag selection handles to adjust the cropped region.
          </p>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleSkip}
              disabled={isCropping}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SkipForward className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
              <span>Use original</span>
            </button>

            <button
              type="button"
              onClick={handleApplyCrop}
              disabled={isCropping}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CropIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isCropping ? "Cropping..." : "Apply crop"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
