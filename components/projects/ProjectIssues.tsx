"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowUpDown, Plus, Search, X } from "lucide-react"
import type { Label } from "@/services/labels.service"
import { useDebounce } from "@/hooks/use-debounce"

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

type PriorityFilter = "all" | "high" | "medium" | "low"

type ProjectIssuesProps = {
  projectName: string
  issues: ProjectIssueItem[]
  onCreateIssue?: () => void
  onSearchChange?: (value: string) => void
  onFilterChange?: () => void
  onSortChange?: (order: "asc" | "desc") => void
  onClick?: (issueId: string | number) => void
}

const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
} as const

const STATUS_COLORS: Record<keyof typeof STATUS_LABELS, string> = {
  todo: "bg-[#929292]",
  in_progress: "bg-[#FBBF24]",
  done: "bg-[#34D399]",
}

const PRIORITY_CONFIG = {
  low: { label: "Low", dot: "bg-[#929292]" },
  medium: { label: "Medium", dot: "bg-[#FBBF24]" },
  high: { label: "High", dot: "bg-[#F87171]" },
}

function IssueCard({
  issue,
  onClick,
}: {
  issue: ProjectIssueItem
  onClick?: (issueId: string | number) => void
}) {
  const prio = issue.priority ? PRIORITY_CONFIG[issue.priority] : null

  return (
    <button
      type="button"
      onClick={() => {
        if (issue.id == null) return
        onClick?.(issue.id)
      }}
      className="flex w-full flex-col rounded-lg border border-[#262626] bg-[#101010] p-3.5 text-left transition-colors hover:border-[#666666] hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
    >
      <p className="line-clamp-2 text-[13px] font-medium leading-snug text-[#EDEDED]">
        {issue.title}
      </p>

      <div className="mt-3 flex w-full items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {issue.labels?.map((label) => (
            <span
              key={label.id}
              className="inline-flex max-w-28 items-center gap-1.5 truncate rounded-md border border-[#262626] bg-[#151515] px-2 py-0.5 text-[11px] font-medium text-[#EDEDED]"
            >
              {label.color && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: label.color }}
                />
              )}
              <span className="truncate">{label.name}</span>
            </span>
          ))}

          {prio && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#151515] px-2 py-0.5 text-[11px] font-medium text-[#929292]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${prio.dot}`}
              />
              <span>{prio.label}</span>
            </span>
          )}
        </div>

        {issue.id != null && (
          <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-[#929292]">
            #{issue.id}
          </span>
        )}
      </div>
    </button>
  )
}

function EmptyColumnState({
  status,
  isFiltered,
  onClearFilters,
  onCreateIssue,
}: {
  status: keyof typeof STATUS_LABELS
  isFiltered: boolean
  onClearFilters: () => void
  onCreateIssue?: () => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center">
      <p className="text-[13px] font-medium text-[#EDEDED]">
        {isFiltered
          ? `No matching ${STATUS_LABELS[status].toLowerCase()} issues`
          : `No issues in ${STATUS_LABELS[status]}`}
      </p>
      <p className="mt-1 max-w-[220px] text-[12px] text-[#929292]">
        {isFiltered
          ? "Adjust search or priority filters to view issues here."
          : status === "todo"
            ? "New issues created for this project start in To do."
            : "Issues moved to this stage will appear here."}
      </p>
      {isFiltered ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-4 inline-flex h-8 items-center justify-center rounded-md border border-[#262626] bg-[#202020] px-3 text-[12px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
        >
          Clear filters
        </button>
      ) : (
        status === "todo" &&
        onCreateIssue && (
          <button
            type="button"
            onClick={onCreateIssue}
            className="mt-4 inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#262626] bg-[#202020] px-3 text-[12px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Create issue</span>
          </button>
        )
      )}
    </div>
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

  const groupedIssues = {
    todo: filteredIssues.filter((i) => i.status === "todo"),
    in_progress: filteredIssues.filter((i) => i.status === "in_progress"),
    done: filteredIssues.filter((i) => i.status === "done"),
  }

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
          <h2 className="text-[15px] font-medium text-[#EDEDED]">Issues</h2>
          <p className="mt-1 text-[13px] text-[#929292]">
            Track tasks and bugs across stages in {projectName}.
          </p>
        </div>

        {onCreateIssue && (
          <button
            type="button"
            onClick={onCreateIssue}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#299DE6] px-4 text-[13px] font-medium text-[#101010] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Create issue</span>
          </button>
        )}
      </div>

      {/* Controls band */}
      <div className="flex flex-col gap-2.5 border-b border-[#262626] px-6 py-3.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
            aria-hidden="true"
          />
          <input
            type="text"
            aria-label="Search issues"
            value={searchValue}
            placeholder="Search issues by title, description, or ID..."
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-10 w-full rounded-lg border border-[#666666] bg-[#101010] pl-9 pr-9 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
          />
          {searchValue && (
            <button
              type="button"
              aria-label="Clear issue search"
              onClick={() => setSearchValue("")}
              className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:shrink-0">
          <select
            aria-label="Filter issues by priority"
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value as PriorityFilter)
              onFilterChange?.()
            }}
            className="h-10 rounded-lg border border-[#666666] bg-[#101010] px-3 text-[13px] font-medium text-[#EDEDED] transition-colors focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
          >
            <option value="all">All priorities</option>
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>

          <button
            type="button"
            onClick={handleSort}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            <span>{sortOrder === "desc" ? "Newest" : "Oldest"}</span>
          </button>
        </div>
      </div>

      {/* Kanban matrix */}
      <div className="grid grid-cols-1 divide-y divide-[#262626] md:grid-cols-3 md:divide-x md:divide-y-0">
        {Object.entries(STATUS_LABELS).map(([statusKey, label]) => {
          const key = statusKey as keyof typeof STATUS_LABELS
          const items = groupedIssues[key]
          const isEmpty = items.length === 0

          return (
            <section
              key={statusKey}
              className="flex min-h-[380px] min-w-0 flex-col bg-[#151515]"
            >
              {/* Column header */}
              <div className="flex h-11 items-center justify-between border-b border-[#262626] px-4">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${STATUS_COLORS[key]}`}
                  />
                  <h3 className="text-[13px] font-medium text-[#EDEDED]">
                    {label}
                  </h3>
                </div>
                <span className="inline-flex h-5 min-w-[22px] items-center justify-center rounded-md border border-[#262626] bg-[#202020] px-1.5 text-[11px] font-medium tabular-nums text-[#EDEDED]">
                  {items.length}
                </span>
              </div>

              {/* Column body */}
              <div
                className={`flex flex-1 flex-col p-3 ${
                  isEmpty ? "items-center justify-center" : ""
                }`}
              >
                {isEmpty ? (
                  <EmptyColumnState
                    status={key}
                    isFiltered={isFiltered}
                    onClearFilters={handleClearFilters}
                    onCreateIssue={onCreateIssue}
                  />
                ) : (
                  <div className="flex max-h-[500px] w-full flex-col gap-2.5 overflow-y-auto">
                    {items.map((issue) => (
                      <IssueCard
                        key={issue.id ?? issue.title}
                        issue={issue}
                        onClick={onClick}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}
