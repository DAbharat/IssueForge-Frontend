"use client"

import { useState, type FormEvent } from "react"

export type CreateProjectPayload = {
  name: string
  description?: string
}

export type CreateProjectCardProps = {
  /** Called with { name, description } when the user clicks Create */
  onSubmit: (payload: CreateProjectPayload) => void
  /** Called when the user clicks Cancel */
  onCancel: () => void
  /** Disables the form while the parent is saving */
  isSubmitting?: boolean
}

const MAX_DESCRIPTION_LENGTH = 300

export default function CreateProjectCard({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: CreateProjectCardProps) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const canSubmit = name.trim().length > 0 && !isSubmitting

  function handleSubmit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()
    if (!canSubmit) return
    onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
    })
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      handleSubmit()
    }
    if (event.key === "Escape" && !isSubmitting) {
      onCancel()
    }
  }

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-project-title"
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      className="w-full max-w-xl overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
    >
      <div className="border-b border-[#262626] px-6 py-5">
        <h2
          id="create-project-title"
          className="text-[16px] font-medium text-[#EDEDED]"
        >
          Create project
        </h2>
        <p className="mt-1 text-[13px] text-[#929292]">
          Add a new project to organize issues and team members in this workspace.
        </p>
      </div>

      <div className="space-y-5 px-6 py-5">
        <div className="space-y-2">
          <label
            htmlFor="create-project-name"
            className="block text-[13px] font-medium text-[#EDEDED]"
          >
            Project name <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="create-project-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={isSubmitting}
            placeholder="e.g. IssueForge Web"
            autoFocus
            className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="create-project-description"
              className="block text-[13px] font-medium text-[#EDEDED]"
            >
              Description
            </label>
            <span className="text-[12px] tabular-nums text-[#929292]">
              {description.length}/{MAX_DESCRIPTION_LENGTH}
            </span>
          </div>
          <textarea
            id="create-project-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            disabled={isSubmitting}
            maxLength={MAX_DESCRIPTION_LENGTH}
            placeholder="Describe what this project tracks..."
            rows={4}
            className="w-full resize-none rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 text-[13px] leading-relaxed text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
          />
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
          {isSubmitting ? "Creating..." : "Create project"}
        </button>
      </div>
    </form>
  )
}
