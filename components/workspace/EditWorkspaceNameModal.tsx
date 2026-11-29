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
        className="w-full max-w-md overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      >
        <div className="flex items-center justify-between border-b border-[#262626] px-6 py-4">
          <h2
            id="rename-workspace-title"
            className="text-[15px] font-medium text-[#EDEDED]"
          >
            Rename workspace
          </h2>
          <button
            type="button"
            aria-label="Close rename workspace dialog"
            disabled={isSaving}
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:pointer-events-none"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-2 px-6 py-5">
            <label
              htmlFor="workspace-name-input"
              className="block text-[13px] font-medium text-[#EDEDED]"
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
              className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13.5px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:opacity-50"
            />
            {error && (
              <p role="alert" className="text-xs text-red-300">
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] px-6 py-4">
            {onManageMembers ? (
              <button
                type="button"
                disabled={isSaving}
                onClick={() => {
                  onClose()
                  onManageMembers()
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:pointer-events-none disabled:opacity-50"
              >
                <Users className="h-3.5 w-3.5 shrink-0 text-[#929292]" aria-hidden="true" />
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
                className="inline-flex h-9 items-center rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:pointer-events-none disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-9 items-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:pointer-events-none disabled:opacity-40"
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
