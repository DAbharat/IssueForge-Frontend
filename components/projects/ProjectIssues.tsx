"use client"

import { useEffect, useMemo, useState } from "react"
import {
  ArrowUpDown,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  CircleDot,
  Columns3,
  List,
  Plus,
  Search,
  X,
} from "lucide-react"
import type { Label } from "@/services/labels.service"
import { useDebounce } from "@/hooks/use-debounce"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type ProjectIssueItem = {
  id?: string | number
  title: string
  description?: string
  status: "todo" | "in_progress" | "done"
  priority?: "low" | "medium" | "high"
  assignee?: string
  labels?: Label[]
  createdAt?: string
}

type StatusKey = ProjectIssueItem["status"]
type PriorityFilter = "all" | "high" | "medium" | "low"
type ViewMode = "list" | "board"

type ProjectIssuesProps = {
  projectName: string
  issues: ProjectIssueItem[]
  onCreateIssue?: () => void
  onSearchChange?: (value: string) => void
  onFilterChange?: () => void
  onSortChange?: (order: "asc" | "desc") => void
  onClick?: (issueId: string | number) => void
}

const STATUS_META: Record<StatusKey, { label: string; emptyCopy: string }> = {
  todo: { label: "To do", emptyCopy: "No queued issues" },
  in_progress: { label: "In progress", emptyCopy: "Nothing in progress" },
  done: { label: "Done", emptyCopy: "No completed issues" },
}

const PRIORITY_META: Record<
  Exclude<PriorityFilter, "all">,
  { label: string; textClass: string; barCount: 1 | 2 | 3 }
> = {
  low: { label: "Low", textClass: "text-[#929292]", barCount: 1 },
  medium: { label: "Medium", textClass: "text-[#929292]", barCount: 2 },
  high: { label: "High", textClass: "text-[#EDEDED]", barCount: 3 },
}

const PRIORITY_OPTIONS: { value: PriorityFilter; label: string }[] = [
  { value: "all", label: "All priorities" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
]

function StatusIndicator({ status }: { status: StatusKey }) {
  if (status === "in_progress") {
    return (
      <CircleDot className="h-3.5 w-3.5 shrink-0 text-[#299DE6]" aria-hidden="true" />
    )
  }
  if (status === "done") {
    return (
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#299DE6]" aria-hidden="true" />
    )
  }
  return <Circle className="h-3.5 w-3.5 shrink-0 text-[#929292]" aria-hidden="true" />
}

function PriorityBars({ count }: { count: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-end gap-0.5" aria-hidden="true">
      <span
        className={`w-[2.5px] rounded-full ${count >= 1 ? "h-1.5 bg-[#EDEDED]" : "h-1.5 bg-[#262626]"}`}
      />
      <span
        className={`w-[2.5px] rounded-full ${count >= 2 ? "h-2 bg-[#EDEDED]" : "h-2 bg-[#262626]"}`}
      />
      <span
        className={`w-[2.5px] rounded-full ${count >= 3 ? "h-2.5 bg-[#299DE6]" : "h-2.5 bg-[#262626]"}`}
      />
    </span>
  )
}

function formatIssueDate(dateStr?: string) {
  if (!dateStr) return ""
  try {
    const d = new Date(dateStr)
    if (Number.isNaN(d.getTime())) return ""
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  } catch {
    return ""
  }
}

function IssueLabelsInline({ labels }: { labels?: Label[] }) {
  if (!labels || labels.length === 0) return null
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {labels.map((label) => (
        <span
          key={label.id}
          className="inline-flex items-center gap-1.5 text-[12px] text-[#929292]"
        >
          {label.color && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: label.color }}
            />
          )}
          <span className="truncate max-w-28">{label.name}</span>
        </span>
      ))}
    </span>
  )
}

export default function ProjectIssues({
  projectName,
  issues,
  onCreateIssue,
  onSearchChange,
  onFilterChange,
  onSortChange,
  onClick,
}: ProjectIssuesProps) {
  const [searchValue, setSearchValue] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all")
  const [viewMode, setViewMode] = useState<ViewMode>("list")
  const debouncedSearch = useDebounce(searchValue, 250)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  useEffect(() => {
    onSearchChange?.(debouncedSearch)
  }, [debouncedSearch, onSearchChange])

  const isFiltered =
    debouncedSearch.trim().length > 0 || priorityFilter !== "all"

  const filteredIssues = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()

    const list = issues.filter((issue) => {
      if (priorityFilter !== "all" && issue.priority !== priorityFilter) {
        return false
      }
      if (!query) return true
      const haystack = `${issue.title} ${issue.description ?? ""}`.toLowerCase()
      return haystack.includes(query) || String(issue.id).includes(query)
    })

    return [...list].sort((a, b) => {
      const left = a.createdAt ?? a.title
      const right = b.createdAt ?? b.title

      if (sortOrder === "asc") {
        return String(left).localeCompare(String(right))
      }

      return String(right).localeCompare(String(left))
    })
  }, [issues, debouncedSearch, priorityFilter, sortOrder])

  const groupedIssues: Record<StatusKey, ProjectIssueItem[]> = useMemo(
    () => ({
      todo: filteredIssues.filter((i) => i.status === "todo"),
      in_progress: filteredIssues.filter((i) => i.status === "in_progress"),
      done: filteredIssues.filter((i) => i.status === "done"),
    }),
    [filteredIssues]
  )

  const activePriorityLabel =
    priorityFilter === "all"
      ? "Priority: All"
      : `Priority: ${PRIORITY_META[priorityFilter].label}`

  const handleSort = () => {
    const nextOrder = sortOrder === "asc" ? "desc" : "asc"
    setSortOrder(nextOrder)
    onSortChange?.(nextOrder)
  }

  const handleClearFilters = () => {
    setSearchValue("")
    setPriorityFilter("all")
    onFilterChange?.()
  }

  return (
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      {/* Header band */}
      <div className="flex flex-col gap-4 border-b border-[#262626] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
              Issues
            </h2>
            <span className="font-mono text-[12px] tabular-nums text-[#929292]">
              {issues.length}
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#929292]">
            Track tasks, bugs, and progress across {projectName}.
          </p>
        </div>

        {onCreateIssue && (
          <button
            type="button"
            onClick={onCreateIssue}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Create issue</span>
          </button>
        )}
      </div>

      {/* Filter & view toolbar */}
      <div className="flex flex-col gap-2.5 border-b border-[#262626] px-6 py-3.5 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
            aria-hidden="true"
          />
          <input
            type="text"
            aria-label="Search issues"
            value={searchValue}
            placeholder="Search by title, description, or #ID..."
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-9 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
          />
          {searchValue && (
            <button
              type="button"
              aria-label="Clear issue search"
              onClick={() => setSearchValue("")}
              className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Filter issues by priority"
              className="flex h-10 cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
            >
              <span>{activePriorityLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="min-w-[160px] rounded-xl border border-[#262626] bg-[#151515] p-1 text-[#EDEDED] shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
            >
              {PRIORITY_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.value}
                  onClick={() => {
                    setPriorityFilter(opt.value)
                    onFilterChange?.()
                  }}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#EDEDED] hover:bg-[#202020] focus:bg-[#202020]"
                >
                  <span>{opt.label}</span>
                  {priorityFilter === opt.value && (
                    <Check className="h-3.5 w-3.5 text-[#299DE6]" aria-hidden="true" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            onClick={handleSort}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            <span>{sortOrder === "desc" ? "Newest" : "Oldest"}</span>
          </button>

          <div
            role="group"
            aria-label="Issue layout view"
            className="inline-flex h-10 items-center rounded-lg border border-[#262626] bg-[#101010] p-0.5 sm:h-9"
          >
            <button
              type="button"
              aria-pressed={viewMode === "list"}
              aria-label="List view"
              title="List view"
              onClick={() => setViewMode("list")}
              className={[
                "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-7 sm:w-7",
                viewMode === "list"
                  ? "bg-[#202020] text-[#EDEDED]"
                  : "text-[#929292] hover:text-[#EDEDED]",
              ].join(" ")}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-pressed={viewMode === "board"}
              aria-label="Board view"
              title="Board view"
              onClick={() => setViewMode("board")}
              className={[
                "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-7 sm:w-7",
                viewMode === "board"
                  ? "bg-[#202020] text-[#EDEDED]"
                  : "text-[#929292] hover:text-[#EDEDED]",
              ].join(" ")}
            >
              <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {filteredIssues.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            {isFiltered ? "No matching issues" : "No issues yet"}
          </p>
          <p className="mt-1 max-w-sm text-[13px] text-[#929292]">
            {isFiltered
              ? "Adjust your search query or priority filter to view matching issues."
              : "Create an issue to start tracking tasks and bugs in this project."}
          </p>
          {isFiltered ? (
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-4 inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Clear filters
            </button>
          ) : (
            onCreateIssue && (
              <button
                type="button"
                onClick={onCreateIssue}
                className="mt-4 inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Create issue</span>
              </button>
            )
          )}
        </div>
      ) : viewMode === "list" ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-[#262626] text-[12px] font-medium text-[#929292]">
              <tr>
                <th className="px-6 py-3 font-medium">Issue</th>
                <th className="w-36 border-l border-[#262626] px-6 py-3 font-medium">
                  Status
                </th>
                <th className="w-32 border-l border-[#262626] px-6 py-3 font-medium">
                  Priority
                </th>
                <th className="hidden w-28 border-l border-[#262626] px-6 py-3 text-right font-medium sm:table-cell">
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {filteredIssues.map((issue) => {
                const statusMeta = STATUS_META[issue.status]
                const prioMeta = issue.priority
                  ? PRIORITY_META[issue.priority]
                  : null
                const createdLabel = formatIssueDate(issue.createdAt)

                return (
                  <tr
                    key={issue.id ?? issue.title}
                    onClick={() => {
                      if (issue.id != null) onClick?.(issue.id)
                    }}
                    className="group cursor-pointer transition-colors hover:bg-[#202020]"
                  >
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          if (issue.id != null) onClick?.(issue.id)
                        }}
                        className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                      >
                        <span className="block text-[14px] font-medium leading-snug text-[#EDEDED]">
                          {issue.title}
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#929292]">
                          {issue.id != null && (
                            <span className="font-mono tabular-nums">
                              #{issue.id}
                            </span>
                          )}
                          {issue.labels && issue.labels.length > 0 && (
                            <>
                              {issue.id != null && (
                                <span aria-hidden="true" className="text-[#666666]">
                                  &middot;
                                </span>
                              )}
                              <IssueLabelsInline labels={issue.labels} />
                            </>
                          )}
                        </span>
                      </button>
                    </td>

                    <td className="border-l border-[#262626] px-6 py-4 align-middle">
                      <div className="inline-flex items-center gap-2 text-[13px] text-[#EDEDED]">
                        <StatusIndicator status={issue.status} />
                        <span>{statusMeta.label}</span>
                      </div>
                    </td>

                    <td className="border-l border-[#262626] px-6 py-4 align-middle">
                      {prioMeta ? (
                        <div
                          className={`inline-flex items-center gap-2 text-[13px] ${prioMeta.textClass}`}
                        >
                          <PriorityBars count={prioMeta.barCount} />
                          <span>{prioMeta.label}</span>
                        </div>
                      ) : (
                        <span className="text-[13px] text-[#666666]">None</span>
                      )}
                    </td>

                    <td className="hidden border-l border-[#262626] px-6 py-4 text-right align-middle font-mono text-[12px] tabular-nums text-[#929292] sm:table-cell">
                      {createdLabel || "-"}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 divide-y divide-[#262626] md:grid-cols-3 md:divide-x md:divide-y-0">
          {(Object.keys(STATUS_META) as StatusKey[]).map((statusKey) => {
            const items = groupedIssues[statusKey]
            const meta = STATUS_META[statusKey]

            return (
              <section key={statusKey} className="flex min-w-0 flex-col">
                <div className="flex items-center justify-between border-b border-[#262626] px-5 py-3">
                  <div className="flex items-center gap-2">
                    <StatusIndicator status={statusKey} />
                    <h3 className="text-[13px] font-medium text-[#EDEDED]">
                      {meta.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[12px] tabular-nums text-[#929292]">
                    {items.length}
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="flex min-h-[160px] flex-1 items-center justify-center px-4 py-8 text-center text-[13px] text-[#929292]">
                    {meta.emptyCopy}
                  </div>
                ) : (
                  <ul className="max-h-[500px] divide-y divide-[#262626] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#262626_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#262626]">
                    {items.map((issue) => {
                      const prioMeta = issue.priority
                        ? PRIORITY_META[issue.priority]
                        : null

                      return (
                        <li key={issue.id ?? issue.title}>
                          <button
                            type="button"
                            onClick={() => {
                              if (issue.id != null) onClick?.(issue.id)
                            }}
                            className="flex w-full cursor-pointer flex-col gap-2 px-5 py-4 text-left transition-colors hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6]"
                          >
                            <span className="line-clamp-2 text-[13.5px] font-medium leading-snug text-[#EDEDED]">
                              {issue.title}
                            </span>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#929292]">
                              <div className="flex min-w-0 flex-wrap items-center gap-2">
                                {issue.id != null && (
                                  <span className="font-mono tabular-nums">
                                    #{issue.id}
                                  </span>
                                )}
                                <IssueLabelsInline labels={issue.labels} />
                              </div>
                              {prioMeta && (
                                <span
                                  className={`inline-flex items-center gap-1.5 ${prioMeta.textClass}`}
                                >
                                  <PriorityBars count={prioMeta.barCount} />
                                  <span>{prioMeta.label}</span>
                                </span>
                              )}
                            </div>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>
            )
          })}
        </div>
      )}
    </section>
  )
}
