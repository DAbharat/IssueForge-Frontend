"use client"

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"
import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  CircleDot,
  Columns3,
  CornerDownRight,
  List,
  Paperclip,
  User,
} from "lucide-react"
import {
  BOARD_COLUMN_META,
  SHOWCASE_INITIAL_ISSUES,
  type BoardStatusKey,
  type IssuePriorityKey,
  type ShowcaseIssue,
} from "@/features/landing/data"
import { cn } from "@/lib/utils"

type QuickScope = "all" | "assigned" | "created"
type ViewMode = "list" | "board"

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
  mq.addEventListener("change", callback)
  return () => mq.removeEventListener("change", callback)
}

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const getReducedMotionServerSnapshot = () => false

function StatusIcon({ status }: { status: BoardStatusKey }) {
  if (status === "in_progress") {
    return <CircleDot className="h-3.5 w-3.5 shrink-0 text-if-accent" aria-hidden="true" />
  }
  if (status === "done") {
    return <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
  }
  return <Circle className="h-3.5 w-3.5 shrink-0 text-if-muted" aria-hidden="true" />
}

function PriorityBars({ priority }: { priority: IssuePriorityKey }) {
  const level = priority === "high" ? 3 : priority === "medium" ? 2 : 1
  return (
    <span className="inline-flex items-end gap-0.5" aria-hidden="true">
      <span
        className={cn("h-1.5 w-[2.5px] rounded-full", level >= 1 ? "bg-if-ink" : "bg-if-border")}
      />
      <span
        className={cn("h-2 w-[2.5px] rounded-full", level >= 2 ? "bg-if-ink" : "bg-if-border")}
      />
      <span
        className={cn("h-2.5 w-[2.5px] rounded-full", level >= 3 ? "bg-if-accent" : "bg-if-border")}
      />
    </span>
  )
}

function AttachmentThumbnailSchematic() {
  return (
    <svg
      viewBox="0 0 40 28"
      fill="none"
      className="h-7 w-10 shrink-0 rounded border border-if-border bg-if-canvas"
      aria-hidden="true"
    >
      <circle cx="12" cy="14" r="5" stroke="#299DE6" strokeWidth="1.2" />
      <path d="M17 14H24" stroke="#666666" strokeWidth="1.2" />
      <rect x="24" y="9" width="10" height="10" rx="2" stroke="#EDEDED" strokeOpacity="0.6" strokeWidth="1.2" />
    </svg>
  )
}

export function ProductShowcase() {
  const [issues, setIssues] = useState<ShowcaseIssue[]>(SHOWCASE_INITIAL_ISSUES)
  const [scope, setScope] = useState<QuickScope>("all")
  const [viewMode, setViewMode] = useState<ViewMode>("list")
  const [selectedId, setSelectedId] = useState<number>(148)
  const [unreadCount, setUnreadCount] = useState<number>(2)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const [tilt, setTilt] = useState({ rx: 2.2, ry: -3.5, gx: 68, gy: 24 })
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  )

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || e.pointerType !== "mouse") return
      const el = stageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        const ry = (px - 0.5) * 9 - 2
        const rx = (0.5 - py) * 7 + 1.2
        setTilt({
          rx: Number(rx.toFixed(2)),
          ry: Number(ry.toFixed(2)),
          gx: Math.round(px * 100),
          gy: Math.round(py * 100),
        })
      })
    },
    [prefersReducedMotion]
  )

  const handlePointerLeave = useCallback(() => {
    if (prefersReducedMotion) return
    setTilt({ rx: 2.2, ry: -3.5, gx: 68, gy: 24 })
  }, [prefersReducedMotion])

  const visibleIssues = issues.filter((item) => {
    if (scope === "assigned") return item.assignedToMe
    if (scope === "created") return item.createdByMe
    return true
  })

  const selectedIssue =
    visibleIssues.find((item) => item.id === selectedId) ??
    visibleIssues[0] ??
    issues[0]

  const cycleIssueStatus = (issueId: number) => {
    setIssues((prev) =>
      prev.map((item) =>
        item.id === issueId
          ? { ...item, status: BOARD_COLUMN_META[item.status].nextStatus }
          : item
      )
    )
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="IssueForge interactive workspace preview"
      className="if-perspective-stage relative"
    >
      <div
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 340ms cubic-bezier(0.16, 1, 0.3, 1)",
              }
        }
        className="if-preserve-3d relative grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:flex lg:items-start lg:gap-0 lg:pb-10"
      >
        {/* Back-Left Workspace Plane */}
        <div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transform: "translateZ(-12px)",
                }
          }
          className="relative w-full overflow-hidden rounded-xl border border-if-border bg-if-surface shadow-[0_26px_70px_rgba(0,0,0,0.85)] lg:w-[58%] lg:shrink-0"
        >
          {/* Subtle top specular rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent 0%, rgba(237,237,237,0.22) ${tilt.gx}%, transparent 100%)`,
            }}
          />

          <div className="flex items-center justify-between border-b border-if-border bg-if-rail px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-if-ink">
              <span className="h-2 w-2 rounded-full bg-if-accent" aria-hidden="true" />
              <span>Backend API</span>
            </div>

            <div className="inline-flex items-center gap-1 rounded-md border border-if-border bg-if-surface p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={cn(
                  "inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                  viewMode === "list"
                    ? "bg-if-hover text-if-ink"
                    : "text-if-muted hover:text-if-ink"
                )}
              >
                <List className="h-3 w-3" aria-hidden="true" />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("board")}
                aria-label="Board view"
                aria-pressed={viewMode === "board"}
                className={cn(
                  "inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                  viewMode === "board"
                    ? "bg-if-hover text-if-ink"
                    : "text-if-muted hover:text-if-ink"
                )}
              >
                <Columns3 className="h-3 w-3" aria-hidden="true" />
                <span>Board</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-if-border bg-if-rail/70 px-3 py-2">
            <div className="flex items-center gap-1">
              {(
                [
                  { key: "all", label: "All" },
                  { key: "assigned", label: "Assigned" },
                  { key: "created", label: "Created" },
                ] as { key: QuickScope; label: string }[]
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setScope(item.key)}
                  aria-pressed={scope === item.key}
                  className={cn(
                    "h-7 rounded-md px-2.5 text-[11px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                    scope === item.key
                      ? "bg-if-hover text-if-ink"
                      : "text-if-muted hover:text-if-ink"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-if-muted">
              {visibleIssues.length} active
            </span>
          </div>

          {viewMode === "list" ? (
            <div key={`list-${scope}`} className="if-panel-swap divide-y divide-if-border">
              {visibleIssues.map((issue) => {
                const active = selectedIssue?.id === issue.id
                return (
                  <button
                    key={issue.id}
                    type="button"
                    onClick={() => setSelectedId(issue.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2.5 px-4 py-3 text-left text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-if-accent",
                      active ? "bg-if-hover" : "hover:bg-if-hover/55"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <StatusIcon status={issue.status} />
                      <span className="font-mono text-[11px] text-if-muted">
                        {issue.key}
                      </span>
                      <span className="truncate font-medium text-if-ink">
                        {issue.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <PriorityBars priority={issue.priority} />
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-if-border bg-if-rail text-[10px] font-medium text-if-ink">
                        {issue.assigneeInitials}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          ) : (
            <div
              key={`board-${scope}`}
              className="if-panel-swap grid grid-cols-3 divide-x divide-if-border bg-if-canvas/40"
            >
              {(["todo", "in_progress", "done"] as BoardStatusKey[]).map((colKey) => {
                const colIssues = visibleIssues.filter((item) => item.status === colKey)
                return (
                  <div key={colKey} className="min-w-0 p-2 sm:p-2.5">
                    <div className="mb-2 flex items-center justify-between gap-1 px-0.5">
                      <span className="truncate text-[10px] font-medium text-if-muted sm:text-[11px]">
                        {BOARD_COLUMN_META[colKey].label}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-if-muted">
                        {colIssues.length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {colIssues.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-if-border px-2 py-4 text-center text-[10px] text-if-muted">
                          Empty
                        </div>
                      ) : (
                        colIssues.map((issue) => {
                          const active = selectedIssue?.id === issue.id
                          return (
                            <button
                              key={issue.id}
                              type="button"
                              onClick={() => setSelectedId(issue.id)}
                              className={cn(
                                "w-full rounded-lg border p-2 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                                active
                                  ? "border-if-accent/60 bg-if-hover"
                                  : "border-if-border bg-if-surface hover:border-if-border-hover"
                              )}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-mono text-[10px] text-if-muted">
                                  {issue.key}
                                </span>
                                <PriorityBars priority={issue.priority} />
                              </div>
                              <p className="mt-1 line-clamp-2 text-[11px] font-medium leading-snug text-if-ink">
                                {issue.title}
                              </p>
                            </button>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Front-Right Overlapping 3D Inspector Plane */}
        {selectedIssue && (
          <div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transform: "translateZ(34px)",
                  }
            }
            className="relative w-full overflow-hidden rounded-xl border border-[#34383F] bg-if-rail shadow-[0_36px_96px_-12px_rgba(0,0,0,0.94),0_0_0_1px_rgba(41,157,230,0.14)] lg:z-20 lg:-ml-12 lg:mt-14 lg:flex-1"
          >
            {/* Dynamic light sheen across upper edge of elevated detail panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent 0%, rgba(41,157,230,0.48) ${tilt.gx}%, transparent 100%)`,
              }}
            />

            <div className="flex items-center justify-between border-b border-if-border bg-if-surface px-4 py-3 text-xs">
              <span className="font-mono font-medium text-if-accent">
                {selectedIssue.key}
              </span>
              <button
                type="button"
                onClick={() => cycleIssueStatus(selectedIssue.id)}
                aria-label={`Advance status for ${selectedIssue.key}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-if-border bg-if-rail px-2.5 py-1 text-[11px] font-medium text-if-ink transition-[border-color,background-color] duration-150 hover:border-if-accent/60 hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
              >
                <StatusIcon status={selectedIssue.status} />
                <span>{BOARD_COLUMN_META[selectedIssue.status].label}</span>
                <ArrowRight className="h-3 w-3 text-if-accent" aria-hidden="true" />
              </button>
            </div>

            <div key={selectedIssue.id} className="if-panel-swap space-y-4 p-4 sm:p-5">
              <div>
                <h2 className="text-[14px] font-medium leading-snug text-if-ink">
                  {selectedIssue.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-if-muted">
                  {selectedIssue.description}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-if-border pt-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-if-muted">
                    <User className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
                    Assignee
                  </span>
                  <span className="font-medium text-if-ink">
                    {selectedIssue.assigneeName}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-if-muted">
                    <Calendar className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
                    Due date
                  </span>
                  <span className="font-mono text-if-ink">{selectedIssue.dueDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-if-muted">Label</span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-if-border bg-if-surface px-2 py-0.5 text-[11px] font-medium text-if-ink">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: selectedIssue.labelColor }}
                      aria-hidden="true"
                    />
                    {selectedIssue.label}
                  </span>
                </div>
              </div>

              {selectedIssue.attachmentName && (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-if-border bg-if-surface px-3 py-2 text-[11px]">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <AttachmentThumbnailSchematic />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-if-ink">
                        {selectedIssue.attachmentName}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[10px] text-if-muted">
                        <Paperclip className="h-2.5 w-2.5 text-if-accent" aria-hidden="true" />
                        <span>Image attachment</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedIssue.latestReply && (
                <div className="border-l border-if-border pl-3 text-[11px]">
                  <div className="flex items-center gap-1.5 text-if-ink">
                    <CornerDownRight className="h-3 w-3 text-if-accent" aria-hidden="true" />
                    <span className="font-medium">{selectedIssue.latestReply.author}</span>
                    <span className="text-if-muted">· {selectedIssue.latestReply.time}</span>
                  </div>
                  <p className="mt-1 leading-relaxed text-if-muted">
                    {selectedIssue.latestReply.text}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Foreground Floating Z-Plane: Live Notification & Inbox Trigger */}
        <div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transform: "translateZ(56px)",
                }
          }
          className="flex md:col-span-2 lg:absolute lg:bottom-0 lg:left-2 lg:z-30 items-center justify-between gap-3 rounded-xl border border-[#30343B] bg-if-rail px-3.5 py-2.5 shadow-[0_22px_50px_rgba(0,0,0,0.92)]"
        >
          <div className="flex items-center gap-2.5 text-xs">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-if-border bg-if-surface">
              {unreadCount > 0 ? (
                <Bell className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
              ) : (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="font-medium text-if-ink">
                {unreadCount > 0
                  ? `${unreadCount} unread updates`
                  : "Inbox caught up"}
              </p>
              <p className="text-[11px] text-if-muted">
                {unreadCount > 0
                  ? "Reply on IF-148 · Assigned IF-143"
                  : "Zero self-notifications"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setUnreadCount((c) => (c > 0 ? 0 : 2))}
            className="h-7 rounded-md border border-if-border bg-if-surface px-2.5 text-[11px] font-medium text-if-ink transition-colors duration-150 hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
          >
            {unreadCount > 0 ? "Mark read" : "Reset"}
          </button>
        </div>
      </div>
    </div>
  )
}
