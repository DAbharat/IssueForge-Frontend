"use client"

import { useEffect, useRef, useState } from "react"
import { Users, X } from "lucide-react"

type EditWorkspaceNameModalProps = {
  currentName: string
  isSaving: boolean
  error?: string | null
  onSave: (newName: string) => void
  onClose: () => void
  onManageMembers?: () => void
}

export default function EditWorkspaceNameModal({
  currentName,
  isSaving,
  error,
  onSave,
  onClose,
  onManageMembers,
}: EditWorkspaceNameModalProps) {
  const [name, setName] = useState(currentName)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    inputRef.current?.select()
  }, [])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !isSaving) onClose()
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [isSaving, onClose])

  const trimmed = name.trim()
  const isUnchanged = trimmed === currentName.trim()
  const canSubmit = trimmed.length > 0 && !isUnchanged && !isSaving

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    onSave(trimmed)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSaving) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="rename-workspace-title"
        className="w-full max-w-md overflow-hidden rounded-xl border border-[#24242A] bg-[#0B0B0D] shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between border-b border-[#1E1E24] px-5 py-4">
          <h2
            id="rename-workspace-title"
            className="text-[15px] font-medium text-[#F4F4F5]"
          >
            Rename workspace
          </h2>
          <button
            type="button"
            aria-label="Close rename workspace dialog"
            disabled={isSaving}
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:pointer-events-none"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-2 px-5 py-5">
            <label
              htmlFor="workspace-name-input"
              className="block text-[12.5px] font-medium text-[#D4D4D8]"
            >
              Workspace name
            </label>
            <input
              id="workspace-name-input"
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSaving}
              maxLength={80}
              placeholder="Enter workspace name"
              className="h-10 w-full rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-[13.5px] text-[#F4F4F5] placeholder:text-[#8E8E98] transition-colors focus-visible:border-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 disabled:opacity-50"
            />
            {error && (
              <p role="alert" className="text-xs text-red-300">
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E1E24] bg-[#08080A] px-5 py-3.5">
            {onManageMembers ? (
              <button
                type="button"
                disabled={isSaving}
                onClick={() => {
                  onClose()
                  onManageMembers()
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:pointer-events-none disabled:opacity-50"
              >
                <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Manage members</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={onClose}
                className="inline-flex h-9 items-center rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:pointer-events-none disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-9 items-center rounded-lg bg-[#DDE1E5] px-3.5 text-xs font-medium text-[#09090B] transition-colors hover:bg-[#EAEEF2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:pointer-events-none disabled:opacity-40"
              >
                {isSaving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
