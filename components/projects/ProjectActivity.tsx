"use client"

import {
  AlertCircle,
  Archive,
  CircleDot,
  Crown,
  FolderPlus,
  Pencil,
  RefreshCw,
  RotateCcw,
  Trash2,
  UserMinus,
  UserPlus,
} from "lucide-react"
import type { ProjectActivityItem } from "@/hooks/use-project-activities"

export type { ProjectActivityItem }

type ProjectActivityProps = {
  activities?: ProjectActivityItem[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  onViewIssues?: () => void
}

const ACTIVITY_ICONS = {
  created: FolderPlus,
  update: Pencil,
  member_add: UserPlus,
  member_remove: UserMinus,
  lead: Crown,
  archive: Archive,
  delete: Trash2,
  restore: RotateCcw,
  issue: CircleDot,
}

export default function ProjectActivity({
  activities = [],
  isLoading = false,
  error = null,
  onRetry,
  onViewIssues,
}: ProjectActivityProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="flex items-center justify-between gap-4 border-b border-[#262626] px-6 py-5">
        <div>
          <h2 className="text-[15px] font-medium text-[#EDEDED]">Activity</h2>
          <p className="mt-1 text-[13px] text-[#929292]">
            Recent changes and updates made to this project.
          </p>
        </div>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            disabled={isLoading}
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-[12.5px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#929292] ${isLoading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        )}
      </div>

      {isLoading && activities.length === 0 ? (
        <div aria-busy="true" className="space-y-5 px-6 py-5">
          <p className="text-[13px] text-[#929292]">Loading project activity...</p>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3">
              <div className="h-7 w-7 shrink-0 animate-pulse rounded-full border border-[#262626] bg-[#202020]" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-3 w-52 animate-pulse rounded bg-[#202020]" />
                <div className="h-2.5 w-32 animate-pulse rounded bg-[#202020]" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="px-6 py-10 text-center">
          <AlertCircle className="mx-auto h-5 w-5 text-red-400" aria-hidden="true" />
          <p className="mt-2.5 text-[13px] text-red-300">{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Retry
            </button>
          )}
        </div>
      ) : activities.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">No activity recorded yet.</p>
          <p className="mt-1 text-[13px] text-[#929292]">
            Updates to issues, members, and project settings will appear here.
          </p>
          {onViewIssues && (
            <button
              type="button"
              onClick={onViewIssues}
              className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              View issues
            </button>
          )}
        </div>
      ) : (
        <div className="px-6 py-5">
          {activities.map((activity, index) => {
            const Icon = ACTIVITY_ICONS[activity.type] ?? Pencil
            const isLast = index === activities.length - 1

            return (
              <div
                key={activity.id ?? `${activity.actor}-${index}`}
                className={`relative flex gap-3.5 ${isLast ? "" : "pb-6"}`}
              >
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="absolute left-[13px] top-7 h-[calc(100%-16px)] w-px bg-[#262626]"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[#929292]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="text-[13px] font-medium text-[#EDEDED]">
                      {activity.actor}
                    </span>
                    <span className="text-[13px] text-[#929292]">{activity.action}</span>
                  </div>

                  {activity.details && (
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#929292]">
                      {activity.details}
                    </p>
                  )}

                  <p className="mt-1.5 text-[11.5px] text-[#929292]">{activity.timestamp}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
