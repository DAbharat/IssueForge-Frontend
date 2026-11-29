"use client"

import { useState } from "react"
import { Check, Copy, Globe, Pencil } from "lucide-react"
import { toast } from "@/components/ui/toast"

type WorkspaceDetailsProps = {
  workspaceId: string | number | null
  initialName: string
  initialDescription: string
  isAdmin: boolean
  onSave: (name: string, description: string) => Promise<void>
}

export default function WorkspaceDetails({
  workspaceId,
  initialName,
  initialDescription,
  isAdmin,
  onSave,
}: WorkspaceDetailsProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(initialName)
  const [description, setDescription] = useState(initialDescription)
  const [isSaving, setIsSaving] = useState(false)
  const [copied, setCopied] = useState(false)

  const [prevInitialName, setPrevInitialName] = useState(initialName)
  const [prevInitialDescription, setPrevInitialDescription] = useState(initialDescription)

  if (initialName !== prevInitialName || initialDescription !== prevInitialDescription) {
    setPrevInitialName(initialName)
    setPrevInitialDescription(initialDescription)
    setName(initialName)
    setDescription(initialDescription)
  }

  const handleCancel = () => {
    setName(initialName)
    setDescription(initialDescription)
    setIsEditing(false)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await onSave(name, description)
      setIsEditing(false)
    } catch (error) {
      console.error(error)
    } finally {
      setIsSaving(false)
    }
  }

  const formattedWorkspaceId = `ws_${workspaceId ?? ""}`

  const handleCopyId = () => {
    navigator.clipboard.writeText(formattedWorkspaceId)
    setCopied(true)
    toast.info("Copied to clipboard", "Workspace ID copied to clipboard.")
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="col-span-1 flex h-full flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515] lg:col-span-2">
      <div className="flex items-center justify-between border-b border-[#262626] px-6 py-5">
        <div>
          <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            Workspace Details
          </h2>
          <p className="mt-1 text-[13px] text-[#929292]">
            Configure your workspace name, description, and public identifier.
          </p>
        </div>
        <span
          className={[
            "inline-flex h-6 shrink-0 items-center rounded-md border px-2 text-[11.5px] font-medium",
            isEditing
              ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
              : "border-[#262626] bg-[#202020] text-[#929292]",
          ].join(" ")}
        >
          {isEditing ? "Editing" : "Saved"}
        </span>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-[#262626]">
        <div className="grid gap-3 px-6 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-center sm:gap-6">
          <div>
            <label
              htmlFor="workspace-details-name"
              className="block text-[13.5px] font-medium text-[#EDEDED]"
            >
              Workspace name <span className="text-red-400" aria-hidden="true">*</span>
            </label>
            <p className="mt-0.5 text-[12px] text-[#929292]">
              Shown in the switcher and header.
            </p>
          </div>
          <input
            id="workspace-details-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={!isEditing}
            className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13.5px] text-[#EDEDED] transition-colors enabled:hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:border-[#262626] disabled:bg-[#101010] disabled:text-[#EDEDED]"
          />
        </div>

        <div className="grid gap-3 px-6 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-start sm:gap-6">
          <div className="sm:pt-1">
            <label
              htmlFor="workspace-details-description"
              className="block text-[13.5px] font-medium text-[#EDEDED]"
            >
              Description
            </label>
            <p className="mt-0.5 text-[12px] text-[#929292]">
              What this workspace coordinates.
            </p>
          </div>
          <textarea
            id="workspace-details-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={!isEditing}
            placeholder="Describe what your team manages in this workspace"
            className="w-full resize-none rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 text-[13.5px] text-[#EDEDED] placeholder:text-[#929292] transition-colors enabled:hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:border-[#262626] disabled:bg-[#101010] disabled:text-[#929292]"
          />
        </div>

        <div className="grid gap-3 px-6 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-center sm:gap-6">
          <div>
            <label
              htmlFor="workspace-details-id"
              className="block text-[13.5px] font-medium text-[#EDEDED]"
            >
              Workspace ID
            </label>
            <p className="mt-0.5 text-[12px] text-[#929292]">
              Unique workspace identifier.
            </p>
          </div>
          <div className="flex h-10 items-center gap-2.5 rounded-lg border border-[#262626] bg-[#101010] px-3">
            <Globe className="h-4 w-4 shrink-0 text-[#666666]" aria-hidden="true" />
            <input
              id="workspace-details-id"
              type="text"
              readOnly
              value={formattedWorkspaceId}
              className="min-w-0 flex-1 bg-transparent font-mono text-[13px] tabular-nums text-[#929292] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyId}
              aria-label="Copy workspace ID"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#299DE6]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="mt-auto flex items-center justify-end gap-2.5 border-t border-[#262626] px-6 py-4">
          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
            >
              <Pencil className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
              <span>Edit details</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className="inline-flex h-10 items-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-50 sm:h-9"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || !name.trim()}
                className="inline-flex h-10 items-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] disabled:opacity-50 sm:h-9"
              >
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  )
}
