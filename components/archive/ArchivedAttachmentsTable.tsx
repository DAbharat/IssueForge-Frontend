"use client"

import { useState } from "react"
import { FileIcon, RotateCcw, ShieldAlert } from "lucide-react"
import type { ArchivedAttachment } from "@/services/archive.service"
import { formatArchiveDate, formatFileSize } from "./archive-utils"
import RestoreConfirmationDialog from "./RestoreConfirmationDialog"
import ArchiveEmptyState from "./ArchiveEmptyState"

type ArchivedAttachmentsTableProps = {
  attachments: ArchivedAttachment[]
  isRestoring: boolean
  restoringId: string | number | null
  onRestore: (id: string | number, name: string) => Promise<void>
  isSearching?: boolean
  onClearSearch?: () => void
}

export default function ArchivedAttachmentsTable({
  attachments,
  isRestoring,
  restoringId,
  onRestore,
  isSearching,
  onClearSearch,
}: ArchivedAttachmentsTableProps) {
  const [selectedAttachment, setSelectedAttachment] = useState<ArchivedAttachment | null>(null)

  if (attachments.length === 0) {
    return (
      <ArchiveEmptyState
        title={isSearching ? "No matching attachments found" : "No archived attachments"}
        description={
          isSearching
            ? "Try searching with a different filename."
            : "Deleted attachments from issues and comments will appear here."
        }
        isSearching={isSearching}
        onClearSearch={onClearSearch}
      />
    )
  }

  const handleConfirmRestore = async () => {
    if (!selectedAttachment) return
    await onRestore(selectedAttachment.id, selectedAttachment.original_name)
    setSelectedAttachment(null)
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-[#262626] bg-[#151515]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#262626] text-[12px] font-medium text-[#929292]">
              <th className="px-6 py-3 font-medium">Attachment</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Associated Issue</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Project</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Size & Type</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Deleted Date</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Status</th>
              <th className="border-l border-[#262626] px-6 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {attachments.map((attachment) => {
              const isBeingRestored = isRestoring && restoringId === attachment.id

              return (
                <tr
                  key={attachment.id}
                  className="transition-colors hover:bg-[#202020]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#101010] text-[#666666]"
                      >
                        <FileIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                          {attachment.original_name}
                        </div>
                        <div className="text-[12px] text-[#929292]">
                          Uploaded by: {attachment.uploader_name || `User #${attachment.uploaded_by}`}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4">
                    <div className="text-[13px] font-medium text-[#EDEDED]">
                      {attachment.issue_title}
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-[#929292]">
                      Issue #{attachment.issue_id}
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 text-[13px] text-[#929292]">
                    {attachment.project_name || `Project #${attachment.project_id}`}
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4">
                    <div className="font-mono text-xs tabular-nums text-[#EDEDED]">
                      {formatFileSize(attachment.file_size)}
                    </div>
                    <div className="text-[11px] uppercase text-[#929292]">
                      {attachment.mime_type?.split("/")[1] || attachment.resource_type || "file"}
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 font-mono text-xs tabular-nums text-[#929292]">
                    {formatArchiveDate(attachment.deleted_at)}
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4">
                    <span
                      title="The file binary was permanently purged from cloud storage on deletion in accordance with retention policy, but the metadata record can be restored."
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#101010] px-2.5 py-0.5 text-[11px] font-medium text-[#929292]"
                    >
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                      <span>Purged from storage</span>
                    </span>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 text-right">
                    <button
                      type="button"
                      disabled={isRestoring}
                      aria-label={`Restore attachment ${attachment.original_name}`}
                      onClick={() => setSelectedAttachment(attachment)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-[12px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:text-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <RotateCcw
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 ${isBeingRestored ? "animate-spin text-[#299DE6]" : "text-[#929292]"}`}
                      />
                      <span>{isBeingRestored ? "Restoring..." : "Restore"}</span>
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <RestoreConfirmationDialog
        isOpen={selectedAttachment !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedAttachment(null)
        }}
        itemType="attachment"
        itemName={selectedAttachment?.original_name ?? ""}
        onConfirm={handleConfirmRestore}
        isRestoring={isRestoring}
      />
    </>
  )
}
