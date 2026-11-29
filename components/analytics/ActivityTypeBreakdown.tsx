"use client"

import type { ActivityTypeBreakdown as ActivityTypeItem } from "@/services/analytics.service"

type ActivityTypeBreakdownProps = {
  data: ActivityTypeItem[]
}

const TYPE_CONFIG: Record<string, { label: string; colorClass: string }> = {
  ISSUE_CREATED: {
    label: "Issues created",
    colorClass: "bg-[#299DE6]",
  },
  ISSUE_STATUS_UPDATED: {
    label: "Status changed",
    colorClass: "bg-[#EDEDED]",
  },
  COMMENT_CREATED: {
    label: "Comments added",
    colorClass: "bg-[#929292]",
  },
  ISSUE_ASSIGNED: {
    label: "Assignee updated",
    colorClass: "bg-[#4B9CD3]",
  },
  ISSUE_UNASSIGNED: {
    label: "Unassigned",
    colorClass: "bg-[#666666]",
  },
  ISSUE_TITLE_UPDATED: {
    label: "Title edited",
    colorClass: "bg-[#B8B8B8]",
  },
  ISSUE_DESCRIPTION_UPDATED: {
    label: "Description edited",
    colorClass: "bg-[#7A7A7A]",
  },
  PROJECT_MEMBER_ADDED: {
    label: "Member added",
    colorClass: "bg-[#1E6FA3]",
  },
  PROJECT_MEMBER_REMOVED: {
    label: "Member removed",
    colorClass: "bg-[#525252]",
  },
}

const FALLBACK_COLORS = [
  "bg-[#299DE6]",
  "bg-[#EDEDED]",
  "bg-[#929292]",
  "bg-[#4B9CD3]",
  "bg-[#666666]",
]

function formatActionType(action: string, index: number): { label: string; colorClass: string } {
  if (action && TYPE_CONFIG[action]) {
    return TYPE_CONFIG[action]
  }

  const str = action || "Activity"
  const formatted = str
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())

  return {
    label: formatted,
    colorClass: FALLBACK_COLORS[index % FALLBACK_COLORS.length],
  }
}

export function ActivityTypeBreakdown({ data }: ActivityTypeBreakdownProps) {
  const items = Array.isArray(data) ? data : []
  const validItems = items.map((item) => ({
    type: String(item.activity_type || item.action_type || "UNKNOWN"),
    count: Number.isFinite(Number(item.count)) ? Number(item.count) : 0,
  }))

  const total = validItems.reduce((sum, item) => sum + item.count, 0)
  const sorted = [...validItems].sort((a, b) => b.count - a.count)

  return (
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="border-b border-[#262626] px-6 py-5">
        <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
          Activity breakdown
        </h3>
        <p className="mt-1 text-[13px] text-[#929292]">
          Distribution of actions performed across the period.
        </p>
      </div>

      {sorted.length === 0 || total === 0 ? (
        <div className="flex h-52 flex-col items-center justify-center px-6 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            No activity categories recorded
          </p>
          <p className="mt-1 text-[13px] text-[#929292]">
            Action proportions will appear once activity is logged.
          </p>
        </div>
      ) : (
        <div>
          <div className="border-b border-[#262626] px-6 py-4">
            <div className="flex h-2.5 w-full divide-x divide-[#151515] overflow-hidden rounded-full border border-[#262626] bg-[#101010]">
              {sorted.map((item, idx) => {
                const rawPct = total > 0 ? (item.count / total) * 100 : 0
                const pct = Number.isFinite(rawPct) ? Math.max(rawPct, 0) : 0
                const cfg = formatActionType(item.type, idx)
                return (
                  <div
                    key={item.type}
                    style={{ width: `${pct}%` }}
                    title={`${cfg.label}: ${item.count} (${pct.toFixed(1)}%)`}
                    className={`${cfg.colorClass} transition-all duration-200`}
                  />
                )
              })}
            </div>
          </div>

          <ul className="divide-y divide-[#262626]">
            {sorted.map((item, idx) => {
              const rawPct = total > 0 ? (item.count / total) * 100 : 0
              const pct = Number.isFinite(rawPct) ? Math.max(rawPct, 0) : 0
              const cfg = formatActionType(item.type, idx)

              return (
                <li
                  key={item.type}
                  className="flex items-center justify-between gap-4 px-6 py-3 text-[13px] transition-colors hover:bg-[#202020]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${cfg.colorClass}`}
                    />
                    <span className="truncate font-medium text-[#EDEDED]">
                      {cfg.label}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 font-mono text-[12px] tabular-nums">
                    <span className="font-medium text-[#EDEDED]">{item.count}</span>
                    <span className="w-10 text-right text-[#929292]">
                      {pct.toFixed(0)}%
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
