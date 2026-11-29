"use client"

import {
  CircleDot,
  MessageSquare,
  Pencil,
  UserPlus,
} from "lucide-react"

export type IssueActivityTabItem = {
  id?: string | number
  actor: string
  action: string
  timestamp: string
  details?: string
  type?: "status" | "comment" | "assignee" | "update"
}

type IssueActivityTabProps = {
  activities: IssueActivityTabItem[]
  embedded?: boolean
}

const ACTIVITY_ICONS = {
  status: CircleDot,
  comment: MessageSquare,
  assignee: UserPlus,
  update: Pencil,
}

export default function IssueActivityTab({
  activities,
  embedded = false,
}: IssueActivityTabProps) {
  return (
    <section
      className={
        embedded
          ? ""
          : "overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      }
    >
      <div className="border-b border-[#262626] px-6 py-4">
        <h2 className="text-[14px] font-medium text-[#EDEDED]">Activity</h2>
        <p className="mt-0.5 text-[12.5px] text-[#929292]">
          Changes and updates recorded on this issue.
        </p>
      </div>

      {activities.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-[13px] font-medium text-[#EDEDED]">
            No activity yet
          </p>
          <p className="mt-1 text-[12.5px] text-[#929292]">
            Status changes, assignments, and edits will appear here.
          </p>
        </div>
      ) : (
        <div className="px-6 py-5">
          {activities.map((activity, index) => {
            const Icon = ACTIVITY_ICONS[activity.type ?? "update"]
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

                <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[#929292]">
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      activity.type === "status" ? "text-[#299DE6]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-1.5 text-[13px]">
                    <span className="font-medium text-[#EDEDED]">
                      {activity.actor}
                    </span>
                    <span className="text-[#929292]">{activity.action}</span>
                  </div>

                  {activity.details && (
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#929292]">
                      {activity.details}
                    </p>
                  )}

                  <p className="mt-1.5 font-mono text-[11px] tabular-nums text-[#929292]">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
