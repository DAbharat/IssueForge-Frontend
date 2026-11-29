"use client"

import { useState } from "react"
import { ChevronDown, Plus } from "lucide-react"
import type { Project } from "@/services/projects.service"
import type { ProjectIssueItem } from "@/components/projects/ProjectIssues"
import type { ProjectMemberItem } from "@/components/projects/ProjectMembers"

const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  done: "Completed",
} as const

const STATUS_DOTS = {
  todo: "bg-[#929292]",
  in_progress: "bg-[#299DE6]",
  done: "bg-[#EDEDED]",
} as const

const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
} as const

const PRIORITY_DOTS = {
  low: "bg-[#929292]",
  medium: "bg-[#EDEDED]",
  high: "bg-[#299DE6]",
} as const

type ProjectOverviewProps = {
  project: Project
  issues: ProjectIssueItem[]
  members: ProjectMemberItem[]
  onCreateIssue: () => void
  onIssueSelect: (issueId: string | number) => void
  onViewIssues: () => void
  onViewMembers: () => void
}

export default function ProjectOverview({
  project,
  issues,
  members,
  onCreateIssue,
  onIssueSelect,
  onViewIssues,
  onViewMembers,
}: ProjectOverviewProps) {
  const [summaryOpen, setSummaryOpen] = useState(true)

  const counts = {
    total: issues.length,
    todo: issues.filter((issue) => issue.status === "todo").length,
    inProgress: issues.filter((issue) => issue.status === "in_progress").length,
    done: issues.filter((issue) => issue.status === "done").length,
  }

  const completionPercent =
    counts.total > 0 ? Math.round((counts.done / counts.total) * 100) : 0

  const recentIssues = [...issues]
    .sort((left, right) => {
      const leftDate = left.createdAt ? new Date(left.createdAt).getTime() : 0
      const rightDate = right.createdAt ? new Date(right.createdAt).getTime() : 0
      return rightDate - leftDate
    })
    .slice(0, 5)

  const summaryItems = [
    { label: "Total issues", count: counts.total, dotClass: null },
    { label: "To do", count: counts.todo, dotClass: STATUS_DOTS.todo },
    { label: "In progress", count: counts.inProgress, dotClass: STATUS_DOTS.in_progress },
    { label: "Completed", count: counts.done, dotClass: STATUS_DOTS.done },
  ]

  return (
    <div className="space-y-6">
      {/* Structured summary card */}
      <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
        <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-medium text-[#EDEDED]">Project summary</h2>
            <p className="mt-1 text-[13px] text-[#929292]">
              Issue distribution and completion status for {project.name}.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onCreateIssue}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Create issue</span>
            </button>

            <button
              type="button"
              aria-expanded={summaryOpen}
              aria-label={summaryOpen ? "Collapse project summary" : "Expand project summary"}
              onClick={() => setSummaryOpen((prev) => !prev)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9 sm:w-9"
            >
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-150 ${summaryOpen ? "" : "-rotate-90"}`}
              />
            </button>
          </div>
        </div>

        {summaryOpen && (
          <>
            <div className="grid grid-cols-2 gap-px border-t border-[#262626] bg-[#262626] lg:grid-cols-4">
              {summaryItems.map(({ label, count, dotClass }) => (
                <div key={label} className="bg-[#151515] px-6 py-4">
                  <div className="flex items-center gap-2">
                    {dotClass && (
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`}
                      />
                    )}
                    <p className="text-[12.5px] font-medium text-[#929292]">{label}</p>
                  </div>
                  <p className="mt-2 text-[24px] font-medium leading-none tracking-tight tabular-nums text-[#EDEDED]">
                    {count}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 border-t border-[#262626] px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12.5px] text-[#929292]">
                {counts.total === 0
                  ? "No issues tracked yet."
                  : `${counts.done} of ${counts.total} issues completed`}
              </span>
              <div className="flex items-center gap-3">
                <div
                  role="progressbar"
                  aria-label="Project completion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={completionPercent}
                  className="h-1.5 w-36 overflow-hidden rounded-full bg-[#202020]"
                >
                  <div
                    className="h-full rounded-full bg-[#299DE6] transition-all duration-200"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[12.5px] font-medium tabular-nums text-[#EDEDED]">
                  {completionPercent}%
                </span>
              </div>
            </div>
          </>
        )}
      </section>

      {issues.length === 0 ? (
        <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515] px-6 py-12 text-center">
          <h3 className="text-[15px] font-medium text-[#EDEDED]">
            No issues in this project yet
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-[13px] text-[#929292]">
            Create the first issue to start tracking tasks, bugs, and priorities across the team.
          </p>
          <button
            type="button"
            onClick={onCreateIssue}
            className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Create first issue</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          {/* Recent issues matrix card */}
          <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
            <div className="flex items-center justify-between gap-3 border-b border-[#262626] px-6 py-5">
              <div>
                <h3 className="text-[15px] font-medium text-[#EDEDED]">Recent issues</h3>
                <p className="mt-1 text-[13px] text-[#929292]">
                  Newest issues opened in this project.
                </p>
              </div>
              <button
                type="button"
                onClick={onViewIssues}
                className="inline-flex h-8 shrink-0 items-center rounded-md px-2.5 text-[12.5px] font-medium text-[#299DE6] transition-colors hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                View all issues
              </button>
            </div>

            {/* Matrix column headers */}
            <div className="hidden grid-cols-[minmax(0,1fr)_130px_110px] border-b border-[#262626] text-[12px] font-medium text-[#929292] sm:grid">
              <div className="px-6 py-2.5">Issue</div>
              <div className="border-l border-[#262626] px-4 py-2.5 text-center">Stage</div>
              <div className="border-l border-[#262626] px-4 py-2.5 text-center">Priority</div>
            </div>

            <div className="divide-y divide-[#262626]">
              {recentIssues.map((issue) => (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => issue.id != null && onIssueSelect(issue.id)}
                  className="grid w-full grid-cols-1 text-left transition-colors hover:bg-[#202020] focus-visible:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6] sm:grid-cols-[minmax(0,1fr)_130px_110px]"
                >
                  <div className="min-w-0 px-6 py-4">
                    <p className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                      {issue.title}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[12px] tabular-nums text-[#929292]">
                      #{issue.id}
                      {issue.assignee ? ` · ${issue.assignee}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 px-6 pb-3 sm:justify-center sm:border-l sm:border-[#262626] sm:px-4 sm:py-4">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOTS[issue.status]}`}
                    />
                    <span className="text-[12.5px] text-[#929292]">
                      {STATUS_LABELS[issue.status]}
                    </span>
                  </div>

                  <div className="flex items-center px-6 pb-4 sm:justify-center sm:border-l sm:border-[#262626] sm:px-4 sm:py-4">
                    {issue.priority ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#101010] px-2 py-0.5 text-[11.5px] font-medium text-[#EDEDED]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${PRIORITY_DOTS[issue.priority]}`}
                        />
                        <span>{PRIORITY_LABELS[issue.priority]}</span>
                      </span>
                    ) : (
                      <span className="text-[12px] text-[#929292]">None</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Team Members Card */}
          <section className="flex flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
            <div className="flex items-center justify-between gap-3 border-b border-[#262626] px-6 py-5">
              <div>
                <h3 className="text-[15px] font-medium text-[#EDEDED]">Members</h3>
                <p className="mt-1 text-[13px] tabular-nums text-[#929292]">
                  {members.length} {members.length === 1 ? "member" : "members"} assigned
                </p>
              </div>
              <button
                type="button"
                onClick={onViewMembers}
                className="inline-flex h-8 shrink-0 items-center rounded-md px-2.5 text-[12.5px] font-medium text-[#299DE6] transition-colors hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                View all
              </button>
            </div>

            {members.length === 0 ? (
              <div className="flex-1 px-6 py-8 text-[13px] text-[#929292]">
                No members assigned yet.
              </div>
            ) : (
              <div className="flex-1 divide-y divide-[#262626]">
                {members.slice(0, 5).map((member) => {
                  const isLead = member.role === "Lead"
                  return (
                    <div
                      key={member.id ?? member.username}
                      className="flex min-w-0 items-center justify-between gap-3 px-6 py-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[11px] font-medium text-[#EDEDED]"
                        >
                          {member.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-[#EDEDED]">
                            {member.fullname}
                          </p>
                          <p className="truncate text-[12px] text-[#929292]">
                            {member.username ? `@${member.username}` : "Workspace member"}
                          </p>
                        </div>
                      </div>
                      <span
                        className={[
                          "shrink-0 text-[12px] font-medium",
                          isLead ? "text-[#299DE6]" : "text-[#929292]",
                        ].join(" ")}
                      >
                        {member.role}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
