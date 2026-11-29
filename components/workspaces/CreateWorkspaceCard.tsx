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
      className="w-full max-w-xl overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      onKeyDown={handleKeyDown}
    >
      <div className="border-b border-[#262626] px-6 py-5">
        <h2 className="text-[16px] font-medium tracking-[-0.01em] text-[#EDEDED]">
          Create workspace
        </h2>
        <p className="mt-1 text-[13px] text-[#929292]">
          Create a new workspace to organize your projects and collaborate with your team.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4 px-6 py-5">
          <div className="space-y-2">
            <label
              htmlFor="workspace-name-input"
              className="block text-[13px] font-medium text-[#EDEDED]"
            >
              Workspace name <span className="text-red-400" aria-hidden="true">*</span>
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
              className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13.5px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <div
              id="workspace-name-help"
              className="flex items-center justify-between text-xs text-[#929292]"
            >
              <span>Must be between 3 and 30 characters.</span>
              <span className="font-mono tabular-nums">{trimmedName.length}/30</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#262626] px-6 py-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
          >
            {isSubmitting ? "Creating..." : "Create workspace"}
          </button>
        </div>
      </form>
    </div>
  )
}
