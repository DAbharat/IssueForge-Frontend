"use client"

import { useState } from "react"

export type CreateWorkspacePayload = {
  name: string
}

export type CreateWorkspaceCardProps = {
  onSubmit: (payload: CreateWorkspacePayload) => void
  onCancel: () => void
  isSubmitting?: boolean
}

export default function CreateWorkspaceCard({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: CreateWorkspaceCardProps) {
  const [name, setName] = useState("")

  const trimmedName = name.trim()
  const isLengthValid = trimmedName.length >= 3 && trimmedName.length <= 30
  const canSubmit = isLengthValid && !isSubmitting

  function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault()
    if (!canSubmit) return
    onSubmit({
      name: trimmedName,
    })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
    if (e.key === "Escape" && !isSubmitting) {
      onCancel()
    }
  }

  return (
    <div
      className="w-full max-w-xl overflow-hidden rounded-xl border border-[#24242A] bg-[#0B0B0D]"
      onKeyDown={handleKeyDown}
    >
      <div className="border-b border-[#1E1E24] px-5 py-4">
        <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
          Create workspace
        </h2>
        <p className="mt-0.5 text-[13px] text-[#A1A1AA]">
          Create a new workspace to organize your projects and collaborate with your team.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4 px-5 py-5">
          <div className="space-y-1.5">
            <label
              htmlFor="workspace-name-input"
              className="block text-[12.5px] font-medium text-[#D4D4D8]"
            >
              Workspace name <span className="text-red-400">*</span>
            </label>
            <input
              id="workspace-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              placeholder="e.g. Design Team or Engineering"
              autoFocus
              maxLength={30}
              aria-describedby="workspace-name-help"
              className="h-10 w-full rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-[13.5px] text-[#F4F4F5] placeholder:text-[#8E8E98] transition-colors focus-visible:border-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <div
              id="workspace-name-help"
              className="flex items-center justify-between text-xs text-[#A1A1AA]"
            >
              <span>Must be between 3 and 30 characters.</span>
              <span className="font-mono tabular-nums">{trimmedName.length}/30</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#1E1E24] bg-[#08080A] px-5 py-3.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-[#5E5E68] bg-[#141418] px-3.5 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#DDE1E5] px-4 text-xs font-medium text-[#09090B] transition-colors hover:bg-[#EAEEF2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
          >
            {isSubmitting ? "Creating..." : "Create workspace"}
          </button>
        </div>
      </form>
    </div>
  )
}
