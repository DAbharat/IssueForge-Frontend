"use client"

import { useState } from "react"
import { RotateCcw } from "lucide-react"
import type { ArchivedWorkspace } from "@/services/archive.service"
import { formatArchiveDate } from "./archive-utils"
import RestoreConfirmationDialog from "./RestoreConfirmationDialog"
import ArchiveEmptyState from "./ArchiveEmptyState"

type ArchivedWorkspacesTableProps = {
  workspaces: ArchivedWorkspace[]
  isRestoring: boolean
  restoringId: string | number | null
  onRestore: (id: string | number, name: string) => Promise<void>
  isSearching?: boolean
  onClearSearch?: () => void
}

export default function ArchivedWorkspacesTable({
  workspaces,
  isRestoring,
  restoringId,
  onRestore,
  isSearching,
  onClearSearch,
}: ArchivedWorkspacesTableProps) {
  const [selectedWorkspace, setSelectedWorkspace] = useState<ArchivedWorkspace | null>(null)

  if (workspaces.length === 0) {
    return (
      <ArchiveEmptyState
        title={isSearching ? "No matching workspaces found" : "No archived workspaces"}
        description={
          isSearching
            ? "Try searching with a different term."
            : "Workspaces deleted by workspace administrators will appear here."
        }
        isSearching={isSearching}
        onClearSearch={onClearSearch}
      />
    )
  }

  const handleConfirmRestore = async () => {
    if (!selectedWorkspace) return
    await onRestore(selectedWorkspace.id, selectedWorkspace.name)
    setSelectedWorkspace(null)
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-[#262626] bg-[#151515]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#262626] text-[12px] font-medium text-[#929292]">
              <th className="px-6 py-3 font-medium">Workspace</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Deleted Date</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Created Date</th>
              <th className="border-l border-[#262626] px-6 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {workspaces.map((workspace) => {
              const isBeingRestored = isRestoring && restoringId === workspace.id

              return (
                <tr
                  key={workspace.id}
                  className="transition-colors hover:bg-[#202020]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#101010] text-xs font-medium text-[#EDEDED]"
                      >
                        {workspace.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                          {workspace.name}
                        </div>
                        <div className="font-mono text-[11.5px] tabular-nums text-[#929292]">
                          ID: #{workspace.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 font-mono text-xs tabular-nums text-[#929292]">
                    {formatArchiveDate(workspace.deleted_at)}
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 font-mono text-xs tabular-nums text-[#929292]">
                    {formatArchiveDate(workspace.created_at)}
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 text-right">
                    <button
                      type="button"
                      disabled={isRestoring}
                      aria-label={`Restore workspace ${workspace.name}`}
                      onClick={() => setSelectedWorkspace(workspace)}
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
        isOpen={selectedWorkspace !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedWorkspace(null)
        }}
        itemType="workspace"
        itemName={selectedWorkspace?.name ?? ""}
        onConfirm={handleConfirmRestore}
        isRestoring={isRestoring}
      />
    </>
  )
}
