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
    <div className="col-span-1 flex h-full flex-col overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D] lg:col-span-2">
      <div className="flex items-center justify-between border-b border-[#1E1E24] px-5 py-3.5">
        <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
          Workspace Details
        </h2>
        <span className="text-xs text-[#A1A1AA]">
          {isEditing ? "Editing" : "Configuration"}
        </span>
      </div>

      <div className="flex flex-1 flex-col space-y-4 p-5">
        <div className="space-y-1.5">
          <label
            htmlFor="workspace-details-name"
            className="block text-[12.5px] font-medium text-[#D4D4D8]"
          >
            Workspace name <span className="text-red-400">*</span>
          </label>
          <input
            id="workspace-details-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={!isEditing}
            className="h-10 w-full rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-[13.5px] text-[#F4F4F5] transition-colors focus-visible:border-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 disabled:border-[#1E1E24] disabled:bg-[#08080A] disabled:text-[#D4D4D8]"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="workspace-details-description"
            className="block text-[12.5px] font-medium text-[#D4D4D8]"
          >
            Description
          </label>
          <textarea
            id="workspace-details-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={!isEditing}
            placeholder="Describe what your team manages in this workspace"
            className="w-full resize-none rounded-lg border border-[#5E5E68] bg-[#141418] px-3 py-2.5 text-[13.5px] text-[#F4F4F5] placeholder:text-[#8E8E98] transition-colors focus-visible:border-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 disabled:border-[#1E1E24] disabled:bg-[#08080A] disabled:text-[#A1A1AA]"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="workspace-details-id"
            className="block text-[12.5px] font-medium text-[#D4D4D8]"
          >
            Workspace ID
          </label>
          <div className="flex h-10 items-center gap-2.5 rounded-lg border border-[#1E1E24] bg-[#08080A] px-3">
            <Globe className="h-4 w-4 shrink-0 text-[#8E8E98]" aria-hidden="true" />
            <input
              id="workspace-details-id"
              type="text"
              readOnly
              value={formattedWorkspaceId}
              className="min-w-0 flex-1 bg-transparent font-mono text-[13px] tabular-nums text-[#A1A1AA] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyId}
              aria-label="Copy workspace ID"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="mt-auto flex items-center justify-end gap-2.5 border-t border-[#1E1E24] bg-[#08080A] px-5 py-3">
          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#5E5E68] bg-[#141418] px-3.5 text-[13px] font-medium text-[#F4F4F5] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:h-9"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit details</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className="inline-flex h-10 items-center rounded-lg border border-[#5E5E68] bg-[#141418] px-3.5 text-[13px] font-medium text-[#E4E4E7] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:opacity-50 sm:h-9"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || !name.trim()}
                className="inline-flex h-10 items-center rounded-lg bg-[#DDE1E5] px-4 text-[13px] font-medium text-[#09090B] transition-colors hover:bg-[#EAEEF2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:opacity-50 sm:h-9"
              >
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
