"use client"

import { CheckCircle2, Circle, CircleDot } from "lucide-react"

export type IssueStatusValue = "TODO" | "IN_PROGRESS" | "DONE"
export type IssuePriorityValue = "LOW" | "MEDIUM" | "HIGH"

export const ISSUE_STATUS_LABELS: Record<IssueStatusValue, string> = {
  TODO: "Todo",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
}

export const ISSUE_PRIORITY_LABELS: Record<IssuePriorityValue, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
}

export function IssueStatusIndicator({ status }: { status: IssueStatusValue }) {
  if (status === "IN_PROGRESS") {
    return (
      <CircleDot
        className="h-3.5 w-3.5 shrink-0 text-[#299DE6]"
        aria-hidden="true"
      />
    )
  }
  if (status === "DONE") {
    return (
      <CheckCircle2
        className="h-3.5 w-3.5 shrink-0 text-[#299DE6]"
        aria-hidden="true"
      />
    )
  }
  return (
    <Circle
      className="h-3.5 w-3.5 shrink-0 text-[#929292]"
      aria-hidden="true"
    />
  )
}

export function IssuePriorityBars({
  priority,
}: {
  priority: IssuePriorityValue
}) {
  const count = priority === "HIGH" ? 3 : priority === "MEDIUM" ? 2 : 1
  return (
    <span className="inline-flex items-end gap-0.5" aria-hidden="true">
      <span
        className={`h-1.5 w-[2.5px] rounded-full ${count >= 1 ? "bg-[#EDEDED]" : "bg-[#262626]"}`}
      />
      <span
        className={`h-2 w-[2.5px] rounded-full ${count >= 2 ? "bg-[#EDEDED]" : "bg-[#262626]"}`}
      />
      <span
        className={`h-2.5 w-[2.5px] rounded-full ${count >= 3 ? "bg-[#299DE6]" : "bg-[#262626]"}`}
      />
    </span>
  )
}

