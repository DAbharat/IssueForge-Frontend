"use client"

import { useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  CircleDot,
  Columns3,
  List,
  RotateCcw,
} from "lucide-react"
import {
  BOARD_COLUMN_META,
  SHOWCASE_INITIAL_ISSUES,
  SHOWCASE_PRIORITY_META,
  SHOWCASE_PROJECTS,
  type BoardStatusKey,
  type IssuePriorityKey,
  type ProjectKey,
  type ShowcaseIssue,
} from "@/features/landing/data"
import { cn } from "@/lib/utils"

type ViewMode = "board" | "list"
type PriorityFilter = "all" | IssuePriorityKey

const COLUMN_ORDER: BoardStatusKey[] = ["todo", "in_progress", "done"]

function StatusGlyph({ status }: { status: BoardStatusKey }) {
  if (status === "in_progress") {
    return <CircleDot className="h-3.5 w-3.5 shrink-0 text-if-accent" aria-hidden="true" />
  }
  if (status === "done") {
    return <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-if-accent" aria-hidden="true" />
  }
  return <Circle className="h-3.5 w-3.5 shrink-0 text-if-muted" aria-hidden="true" />
}

function PriorityBars({ count }: { count: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-end gap-0.5" aria-hidden="true">
      <span
        className={cn(
          "h-1.5 w-[2.5px] rounded-full",
          count >= 1 ? "bg-if-ink" : "bg-if-border"
        )}
      />
      <span
        className={cn(
          "h-2 w-[2.5px] rounded-full",
          count >= 2 ? "bg-if-ink" : "bg-if-border"
        )}
      />
      <span
        className={cn(
          "h-2.5 w-[2.5px] rounded-full",
          count >= 3 ? "bg-if-accent" : "bg-if-border"
        )}
      />
    </span>
  )
}

export function ProductShowcase() {
  const [activeProject, setActiveProject] = useState<ProjectKey>("backend")
  const [issues, setIssues] = useState<ShowcaseIssue[]>(SHOWCASE_INITIAL_ISSUES)
  const [viewMode, setViewMode] = useState<ViewMode>("board")
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all")

  const projectMeta = SHOWCASE_PROJECTS[activeProject]
  const projectIssues = issues.filter((issue) => issue.projectKey === activeProject)

  const filteredIssues =
    priorityFilter === "all"
      ? projectIssues
      : projectIssues.filter((issue) => issue.priority === priorityFilter)

  const moveIssueToNextStatus = (issueId: number) => {
    setIssues((prev) =>
      prev.map((item) => {
        if (item.id !== issueId) return item
        return { ...item, status: BOARD_COLUMN_META[item.status].nextStatus }
      })
    )
  }

  const resetPreview = () => {
    setActiveProject("backend")
    setIssues(SHOWCASE_INITIAL_ISSUES)
    setViewMode("board")
    setPriorityFilter("all")
  }

  const hasChanges =
    activeProject !== "backend" ||
    viewMode !== "board" ||
    priorityFilter !== "all" ||
    issues.some((issue, idx) => issue.status !== SHOWCASE_INITIAL_ISSUES[idx].status)

  return (
    <div
      aria-label="IssueForge project workspace preview"
      className="overflow-hidden rounded-xl border border-if-border bg-if-surface"
    >
      {/* Top Workspace Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-if-border bg-if-rail px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-if-muted">
            <span className="flex h-5 w-5 items-center justify-center rounded-md border border-if-border bg-if-hover text-[11px] text-if-ink">
              A
            </span>
            <span>Acme Engineering</span>
            <span aria-hidden="true">/</span>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-lg border border-if-border bg-if-surface p-0.5"
            role="group"
            aria-label="Switch sample project"
          >
            {(["backend", "web"] as ProjectKey[]).map((key) => {
              const active = activeProject === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveProject(key)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                    active ? "bg-if-hover text-if-ink" : "text-if-muted hover:text-if-ink"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      active ? "bg-if-accent" : "bg-if-subtle"
                    )}
                    aria-hidden="true"
                  />
                  <span>{SHOWCASE_PROJECTS[key].name}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-lg border border-if-border bg-if-surface p-0.5"
            role="group"
            aria-label="Filter showcase issues by priority"
          >
            {(["all", "high", "medium", "low"] as PriorityFilter[]).map((prio) => {
              const active = priorityFilter === prio
              const label =
                prio === "all" ? "All" : SHOWCASE_PRIORITY_META[prio].label

              return (
                <button
                  key={prio}
                  type="button"
                  onClick={() => setPriorityFilter(prio)}
                  aria-pressed={active}
                  className={cn(
                    "h-7 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                    active ? "bg-if-hover text-if-ink" : "text-if-muted hover:text-if-ink"
                  )}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <div className="inline-flex items-center gap-0.5 rounded-lg border border-if-border bg-if-surface p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("board")}
              aria-pressed={viewMode === "board"}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                viewMode === "board" ? "bg-if-hover text-if-ink" : "text-if-muted hover:text-if-ink"
              )}
            >
              <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Board</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                viewMode === "list" ? "bg-if-hover text-if-ink" : "text-if-muted hover:text-if-ink"
              )}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>List</span>
            </button>
          </div>

          {hasChanges && (
            <button
              type="button"
              onClick={resetPreview}
              aria-label="Reset showcase board"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-if-border bg-if-surface px-2.5 text-xs font-medium text-if-muted transition-[border-color,color] duration-150 ease-out hover:border-if-border-hover hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Subheader context */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-if-border px-4 py-3 text-xs sm:px-6">
        <p className="text-if-muted">{projectMeta.description}</p>
        <span className="text-if-muted">Lead: {projectMeta.lead}</span>
      </div>

      {/* Spacious Workspace Canvas */}
      <div className="bg-if-canvas p-4 sm:p-6">
        {viewMode === "board" ? (
          <div className="overflow-x-auto pb-1">
            <div className="grid min-w-[700px] grid-cols-3 gap-4">
              {COLUMN_ORDER.map((statusKey) => {
                const colIssues = filteredIssues.filter(
                  (issue) => issue.status === statusKey
                )
                const columnMeta = BOARD_COLUMN_META[statusKey]

                return (
                  <div
                    key={statusKey}
                    className="flex flex-col rounded-xl border border-if-border bg-if-rail p-3"
                  >
                    <div className="flex items-center justify-between px-1 pb-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-if-ink">
                        <StatusGlyph status={statusKey} />
                        <span>{columnMeta.label}</span>
                      </div>
                      <span className="font-mono text-xs text-if-muted">
                        {colIssues.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {colIssues.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-if-border px-3 py-8 text-center text-xs text-if-muted">
                          No issues in {columnMeta.label}
                        </div>
                      ) : (
                        colIssues.map((issue) => {
                          const prioMeta = SHOWCASE_PRIORITY_META[issue.priority]
                          return (
                            <div
                              key={issue.id}
                              className="group rounded-lg border border-if-border bg-if-surface p-3.5 transition-[border-color,background-color] duration-150 ease-out hover:border-if-border-hover hover:bg-if-hover/40"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] text-if-muted">
                                  {issue.key}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-if-muted">
                                  <PriorityBars count={prioMeta.bars} />
                                  <span>{prioMeta.label}</span>
                                </span>
                              </div>

                              <p className="mt-2.5 text-[13.5px] font-medium leading-snug text-if-ink">
                                {issue.title}
                              </p>

                              <div className="mt-3.5 flex items-center justify-between gap-2 pt-2 text-[11px]">
                                <div className="flex items-center gap-2">
                                  <span className="rounded-md border border-if-border bg-if-rail px-2 py-0.5 font-medium text-if-muted">
                                    {issue.label}
                                  </span>
                                  <span
                                    title={issue.assigneeName}
                                    aria-label={`Assigned to ${issue.assigneeName}`}
                                    className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-if-hover text-[10px] font-medium text-if-ink"
                                  >
                                    {issue.assigneeInitials}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => moveIssueToNextStatus(issue.id)}
                                  aria-label={`Move ${issue.key} to ${BOARD_COLUMN_META[columnMeta.nextStatus].label}`}
                                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium text-if-accent transition-[background-color,color] duration-150 ease-out hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                                >
                                  <span>{columnMeta.nextActionLabel}</span>
                                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-if-border bg-if-surface">
            <div className="min-w-[660px] divide-y divide-if-border">
              {filteredIssues.map((issue) => {
                const statusMeta = BOARD_COLUMN_META[issue.status]
                const prioMeta = SHOWCASE_PRIORITY_META[issue.priority]
                return (
                  <div
                    key={issue.id}
                    className="grid grid-cols-[74px_1fr_114px_88px_80px_112px] items-center gap-3 px-4 py-3 text-xs transition-[background-color] duration-150 ease-out hover:bg-if-hover/60"
                  >
                    <span className="font-mono text-if-muted">{issue.key}</span>
                    <span className="truncate text-[13px] font-medium text-if-ink">
                      {issue.title}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-if-ink">
                      <StatusGlyph status={issue.status} />
                      <span>{statusMeta.label}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-if-muted">
                      <PriorityBars count={prioMeta.bars} />
                      <span>{prioMeta.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-if-muted">
                      {issue.dueDate}
                    </span>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => moveIssueToNextStatus(issue.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-if-border bg-if-rail px-2 py-1 text-[11px] font-medium text-if-ink transition-[border-color,background-color] duration-150 ease-out hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                      >
                        <span>{statusMeta.nextActionLabel}</span>
                        <ArrowRight className="h-3 w-3 text-if-accent" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
