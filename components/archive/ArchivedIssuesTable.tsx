"use client"

import { useState } from "react"
import { RotateCcw } from "lucide-react"
import type { ArchivedIssue } from "@/services/archive.service"
import { formatArchiveDate } from "./archive-utils"
import RestoreConfirmationDialog from "./RestoreConfirmationDialog"
import ArchiveEmptyState from "./ArchiveEmptyState"

type ArchivedIssuesTableProps = {
  issues: ArchivedIssue[]
  isRestoring: boolean
  restoringId: string | number | null
  onRestore: (id: string | number, name: string) => Promise<void>
  isSearching?: boolean
  onClearSearch?: () => void
}

export default function ArchivedIssuesTable({
  issues,
  isRestoring,
  restoringId,
  onRestore,
  isSearching,
  onClearSearch,
}: ArchivedIssuesTableProps) {
  const [selectedIssue, setSelectedIssue] = useState<ArchivedIssue | null>(null)

  if (issues.length === 0) {
    return (
      <ArchiveEmptyState
        title={isSearching ? "No matching issues found" : "No archived issues"}
        description={
          isSearching
            ? "Try searching with a different term."
            : "Issues deleted from projects will appear here."
        }
        isSearching={isSearching}
        onClearSearch={onClearSearch}
      />
    )
  }

  const handleConfirmRestore = async () => {
    if (!selectedIssue) return
    await onRestore(selectedIssue.id, `#${selectedIssue.id} ${selectedIssue.title}`)
    setSelectedIssue(null)
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-[#262626] bg-[#151515]">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#262626] text-[12px] font-medium text-[#929292]">
              <th className="px-6 py-3 font-medium">Issue</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Project & Workspace</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Status & Priority</th>
              <th className="border-l border-[#262626] px-6 py-3 font-medium">Deleted Date</th>
              <th className="border-l border-[#262626] px-6 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {issues.map((issue) => {
              const isBeingRestored = isRestoring && restoringId === issue.id
              const statusUpper = (issue.status || "").toUpperCase()
              const priorityUpper = (issue.priority || "").toUpperCase()

              return (
                <tr
                  key={issue.id}
                  className="transition-colors hover:bg-[#202020]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-2.5">
                      <span className="shrink-0 font-mono text-xs tabular-nums text-[#929292]">
                        #{issue.id}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                          {issue.title}
                        </div>
                        <div className="mt-0.5 text-[12px] text-[#929292]">
                          Created by: {issue.creator_name || `User #${issue.created_by}`}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4">
                    <div className="text-[13px] font-medium text-[#EDEDED]">
                      {issue.project_name}
                    </div>
                    <div className="text-[12px] text-[#929292]">
                      {issue.workspace_name}
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#101010] px-2 py-0.5 text-[11px] font-medium text-[#EDEDED]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            statusUpper === "IN_PROGRESS"
                              ? "bg-[#FBBF24]"
                              : statusUpper === "DONE"
                                ? "bg-[#34D399]"
                                : "bg-[#929292]"
                          }`}
                        />
                        {statusUpper === "IN_PROGRESS"
                          ? "In Progress"
                          : statusUpper === "DONE"
                            ? "Done"
                            : "Todo"}
                      </span>
                      <span className="inline-flex items-center rounded-md border border-[#262626] bg-[#101010] px-2 py-0.5 text-[11px] font-medium text-[#929292]">
                        {priorityUpper || "LOW"}
                      </span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 font-mono text-xs tabular-nums text-[#929292]">
                    {formatArchiveDate(issue.deleted_at)}
                  </td>
                  <td className="whitespace-nowrap border-l border-[#262626] px-6 py-4 text-right">
                    <button
                      type="button"
                      disabled={isRestoring}
                      aria-label={`Restore issue #${issue.id} ${issue.title}`}
                      onClick={() => setSelectedIssue(issue)}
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
        isOpen={selectedIssue !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIssue(null)
        }}
        itemType="issue"
        itemName={selectedIssue ? `#${selectedIssue.id} ${selectedIssue.title}` : ""}
        onConfirm={handleConfirmRestore}
        isRestoring={isRestoring}
      />
    </>
  )
}
