"use client"

import { ImageIcon } from "lucide-react"
import { useRef } from "react"

export type CommentBoxProps = {
  /** Current value of the textarea */
  value: string
  /** Called whenever the user types */
  onChange: (value: string) => void
  /** Called when the user picks an image file */
  onImageSelect: (file: File) => void
  /** Called when the user clicks Submit */
  onSubmit: () => void
  /** Disables both the textarea and the submit button */
  disabled?: boolean
  /** Shows a loading/submitting state on the submit button */
  isSubmitting?: boolean
  placeholder?: string
  selectedFileName?: string | null
}

export default function CommentBox({
  value,
  onChange,
  onImageSelect,
  onSubmit,
  disabled = false,
  isSubmitting = false,
  placeholder = "Write a comment",
  selectedFileName = null,
}: CommentBoxProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file)
      e.target.value = ""
    }
  }

  return (
    <div
      className={[
        "flex flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515] transition-colors focus-within:border-[#299DE6]",
        disabled ? "pointer-events-none opacity-50" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <label htmlFor="issue-comment-textarea" className="sr-only">
        {placeholder}
      </label>
      <textarea
        id="issue-comment-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        rows={4}
        className="w-full resize-none bg-[#101010] px-4 py-3 text-[13.5px] leading-relaxed text-[#EDEDED] placeholder:text-[#929292] focus:outline-none"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            aria-label="Upload image"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <ImageIcon className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            <span>Attach image</span>
          </button>

          {selectedFileName && (
            <span className="max-w-48 truncate font-mono text-[11px] text-[#929292]">
              {selectedFileName}
            </span>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          aria-hidden="true"
          tabIndex={-1}
        />

        <button
          type="button"
          onClick={onSubmit}
          disabled={disabled || isSubmitting || value.trim() === ""}
          className="inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  )
}
