"use client"

import type { ReactNode } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ISSUE_PRIORITY_LABELS,
  ISSUE_STATUS_LABELS,
  IssuePriorityBars,
  IssueStatusIndicator,
  type IssuePriorityValue,
  type IssueStatusValue,
} from "./issue-indicators"

export type IssueStatus = IssueStatusValue
export type IssuePriority = IssuePriorityValue

export type IssueStatusAndPriorityProps = {
  status: IssueStatus
  priority: IssuePriority
  assignee?: {
    initials: string
    name: string
    email?: string
  }
  project?: {
    initials: string
    name: string
  }
  milestone?: string
  /** When true the status/priority selects are locked to read-only */
  disabled?: boolean
  onStatusChange?: (status: IssueStatus) => void
  onPriorityChange?: (priority: IssuePriority) => void
}

function SelectFieldRow<T extends string>({
  id,
  label,
  value,
  labels,
  renderIcon,
  onChange,
  disabled,
}: {
  id: string
  label: string
  value: T
  labels: Record<T, string>
  renderIcon: (key: T) => ReactNode
  onChange?: (value: T) => void
  disabled?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-3.5">
      <label
        htmlFor={id}
        className="text-[12.5px] font-medium text-[#929292]"
      >
        {label}
      </label>

      <Select
        value={value}
        onValueChange={(v) => !disabled && onChange?.(v as T)}
        disabled={disabled}
      >
        <SelectTrigger
          id={id}
          className={[
            "h-8 w-auto min-w-[136px] gap-2 rounded-lg border-[#262626] bg-[#101010] text-xs font-medium text-[#EDEDED] focus-visible:border-[#299DE6] focus-visible:ring-2 focus-visible:ring-[#299DE6]/25",
            disabled
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer hover:border-[#666666]",
          ].join(" ")}
        >
          <span className="flex items-center gap-2">
            {renderIcon(value)}
            <SelectValue>{labels[value]}</SelectValue>
          </span>
        </SelectTrigger>

        <SelectContent className="rounded-xl border-[#262626] bg-[#151515] text-[#EDEDED]">
          {(Object.keys(labels) as T[]).map((key) => (
            <SelectItem
              key={key}
              value={key}
              className="cursor-pointer rounded-lg text-xs text-[#EDEDED] focus:bg-[#202020] focus:text-[#EDEDED]"
            >
              <span className="flex items-center gap-2">
                {renderIcon(key)}
                <span>{labels[key]}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function StaticFieldRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-3.5">
      <span className="text-[12.5px] font-medium text-[#929292]">{label}</span>
      {children}
    </div>
  )
}

export default function IssueStatusAndPriority({
  status,
  priority,
  assignee = { initials: "U", name: "Unassigned" },
  project = { initials: "P", name: "Project" },
  milestone,
  disabled = false,
  onStatusChange,
  onPriorityChange,
}: IssueStatusAndPriorityProps) {
  return (
    <section className="w-full overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="flex h-12 items-center border-b border-[#262626] px-5">
        <h2 className="text-[13.5px] font-medium text-[#EDEDED]">Properties</h2>
      </div>

      <div className="divide-y divide-[#262626]">
        <SelectFieldRow
          id="issue-status-select"
          label="Status"
          value={status}
          labels={ISSUE_STATUS_LABELS}
          renderIcon={(key) => <IssueStatusIndicator status={key} />}
          onChange={onStatusChange}
          disabled={disabled}
        />

        <SelectFieldRow
          id="issue-priority-select"
          label="Priority"
          value={priority}
          labels={ISSUE_PRIORITY_LABELS}
          renderIcon={(key) => <IssuePriorityBars priority={key} />}
          onChange={onPriorityChange}
          disabled={disabled}
        />

        <StaticFieldRow label="Assignee">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[10px] font-medium text-[#EDEDED]"
            >
              {assignee.initials}
            </span>
            <div className="min-w-0 text-right">
              <p className="truncate text-[13px] font-medium text-[#EDEDED]">
                {assignee.name}
              </p>
              {assignee.email && (
                <p className="truncate text-[11px] text-[#929292]">
                  {assignee.email}
                </p>
              )}
            </div>
          </div>
        </StaticFieldRow>

        <StaticFieldRow label="Project">
          <span className="truncate text-[13px] font-medium text-[#EDEDED]">
            {project.name}
          </span>
        </StaticFieldRow>

        {milestone && milestone !== "No milestone" && (
          <StaticFieldRow label="Milestone">
            <span className="truncate text-[13px] text-[#929292]">
              {milestone}
            </span>
          </StaticFieldRow>
        )}
      </div>
    </section>
  )
}
