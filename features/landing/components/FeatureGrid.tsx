"use client"

import { useState } from "react"
import {
  Calendar,
  Check,
  CircleDot,
  CornerDownRight,
  FolderKanban,
  Layers,
  Minus,
  Paperclip,
  RotateCcw,
  User,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  ACTIVITY_FEED_ROWS,
  ARCHIVE_PREVIEW_ITEMS,
  ROLE_PERMISSION_ROWS,
} from "@/features/landing/data"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"

type AccessView = "roles" | "archive"
type RoleFocus = "owner" | "admin" | "member"

function AccessIcon({ allowed }: { allowed: boolean }) {
  if (allowed) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-if-ink">
        <Check className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
        <span>Yes</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-if-muted">
      <Minus className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
      <span>No</span>
    </span>
  )
}

export function FeatureGrid() {
  const [accessView, setAccessView] = useState<AccessView>("roles")
  const [roleFocus, setRoleFocus] = useState<RoleFocus>("owner")
  const [restoredIds, setRestoredIds] = useState<string[]>([])

  const toggleArchiveItem = (id: string) => {
    setRestoredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-if-border bg-if-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="features-heading"
              className="text-[30px] font-medium tracking-[-0.025em] leading-[1.14] text-if-ink sm:text-[38px]"
            >
              Everything your engineering team needs.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-if-muted sm:text-base">
              Focus on building software. IssueForge keeps your projects, issues and team
              activity organized.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 space-y-24 sm:mt-24 sm:space-y-32">
          {/* Spotlight 1: Issue Tracking + Labels & Priorities (Text Left / UI Right) */}
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-if-accent">Issue Tracking</p>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] leading-[1.2] text-if-ink sm:text-[28px]">
                    Clear ownership from backlog to done.
                  </h3>
                  <p className="text-sm leading-relaxed text-if-muted sm:text-[15px]">
                    Track every task with structured statuses, four priority tiers, project-scoped
                    labels, due dates, file attachments and threaded comment replies.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-if-border pt-6 text-xs">
                  <div className="space-y-1.5">
                    <p className="font-medium text-if-ink">Four priority tiers</p>
                    <p className="leading-relaxed text-if-muted">
                      Urgent, High, Medium and Low keep triage unambiguous.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-medium text-if-ink">Project labels</p>
                    <p className="leading-relaxed text-if-muted">
                      Categorize issues with custom project-scoped labels.
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-if-border bg-if-surface">
                <div className="flex items-center justify-between border-b border-if-border bg-if-rail px-5 py-3 text-xs">
                  <span className="font-mono text-if-ink">IF-148</span>
                  <span className="text-if-muted">Backend API</span>
                </div>

                <div className="space-y-5 p-6">
                  <div>
                    <h4 className="text-[15px] font-medium tracking-[-0.01em] text-if-ink">
                      Implement JWT token rotation
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-if-muted">
                      Rotate short-lived session tokens cleanly across concurrent requests so active
                      tabs stay signed in smoothly.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="border-amber-400/35 bg-if-rail text-amber-400">
                      <CircleDot className="h-3 w-3" aria-hidden="true" />
                      In progress
                    </Badge>
                    <Badge className="border-red-500/40 bg-red-950/30 text-red-300">
                      High priority
                    </Badge>
                    <Badge variant="accent">auth</Badge>
                    <Badge variant="default">security</Badge>
                  </div>

                  <Separator className="bg-if-border" />

                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-if-muted">
                    <span className="inline-flex items-center gap-1.5 text-if-ink">
                      <User className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
                      Backend Lead
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
                      Due Nov 04
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Paperclip className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
                      session-trace.png
                    </span>
                  </div>

                  <div className="border-l border-if-border pl-4 text-xs">
                    <div className="flex items-center gap-2 text-if-ink">
                      <CornerDownRight className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
                      <span className="font-medium">Frontend Lead</span>
                      <span className="text-if-muted">· 6m ago</span>
                    </div>
                    <p className="mt-1 leading-relaxed text-if-muted">
                      Client retry hook verified against two simultaneous expired requests.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Spotlight 2: Workspaces, Role Access & Archive Restore (UI Left / Text Right) */}
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div className="order-2 overflow-hidden rounded-xl border border-if-border bg-if-surface lg:order-1">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-if-border bg-if-rail px-5 py-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-if-ink">
                    <Layers className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
                    <span>Acme Engineering</span>
                  </div>

                  <div
                    className="inline-flex rounded-lg border border-if-border bg-if-surface p-0.5"
                    role="group"
                    aria-label="Switch workspace feature preview"
                  >
                    <button
                      type="button"
                      onClick={() => setAccessView("roles")}
                      aria-pressed={accessView === "roles"}
                      className={cn(
                        "h-7 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                        accessView === "roles"
                          ? "bg-if-hover text-if-ink"
                          : "text-if-muted hover:text-if-ink"
                      )}
                    >
                      Roles &amp; Access
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccessView("archive")}
                      aria-pressed={accessView === "archive"}
                      className={cn(
                        "h-7 rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                        accessView === "archive"
                          ? "bg-if-hover text-if-ink"
                          : "text-if-muted hover:text-if-ink"
                      )}
                    >
                      Archive &amp; Restore
                    </button>
                  </div>
                </div>

                {accessView === "roles" ? (
                  <div>
                    <div className="flex items-center justify-between border-b border-if-border px-5 py-3 text-xs">
                      <span className="text-if-muted">Inspect role permissions</span>
                      <div className="flex items-center gap-1">
                        {(["owner", "admin", "member"] as RoleFocus[]).map((role) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => setRoleFocus(role)}
                            aria-pressed={roleFocus === role}
                            className={cn(
                              "h-7 rounded-md px-2 text-xs font-medium capitalize transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                              roleFocus === role
                                ? "bg-if-hover text-if-ink"
                                : "text-if-muted hover:text-if-ink"
                            )}
                          >
                            {role}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[440px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-if-border text-if-muted">
                            <th scope="col" className="px-5 py-2.5 font-medium">
                              Action
                            </th>
                            <th
                              scope="col"
                              className={cn(
                                "px-4 py-2.5 font-medium",
                                roleFocus === "owner" ? "text-if-accent" : "text-if-muted"
                              )}
                            >
                              Owner
                            </th>
                            <th
                              scope="col"
                              className={cn(
                                "px-4 py-2.5 font-medium",
                                roleFocus === "admin" ? "text-if-accent" : "text-if-muted"
                              )}
                            >
                              Admin
                            </th>
                            <th
                              scope="col"
                              className={cn(
                                "px-4 py-2.5 font-medium",
                                roleFocus === "member" ? "text-if-accent" : "text-if-muted"
                              )}
                            >
                              Member
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-if-border">
                          {ROLE_PERMISSION_ROWS.map((row) => (
                            <tr key={row.action}>
                              <td className="px-5 py-3 font-medium text-if-ink">
                                {row.action}
                              </td>
                              <td
                                className={cn(
                                  "px-4 py-3",
                                  roleFocus === "owner" && "bg-if-hover/40"
                                )}
                              >
                                <AccessIcon allowed={row.owner} />
                              </td>
                              <td
                                className={cn(
                                  "px-4 py-3",
                                  roleFocus === "admin" && "bg-if-hover/40"
                                )}
                              >
                                <AccessIcon allowed={row.admin} />
                              </td>
                              <td
                                className={cn(
                                  "px-4 py-3",
                                  roleFocus === "member" && "bg-if-hover/40"
                                )}
                              >
                                <AccessIcon allowed={row.member} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-if-border">
                    {ARCHIVE_PREVIEW_ITEMS.map((entry) => {
                      const isRestored = restoredIds.includes(entry.id)
                      return (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between gap-4 px-5 py-4 text-xs"
                        >
                          <div>
                            <p className="text-sm font-medium text-if-ink">{entry.name}</p>
                            <p className="mt-1 text-if-muted">
                              {entry.scope} ·{" "}
                              {isRestored
                                ? "Restored to active workspace"
                                : `Archived ${entry.archivedAt}`}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleArchiveItem(entry.id)}
                            className={cn(
                              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-[border-color,background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                              isRestored
                                ? "border-emerald-400/35 bg-if-rail text-emerald-400 hover:border-if-border-hover"
                                : "border-if-border bg-if-hover text-if-ink hover:border-if-border-hover"
                            )}
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isRestored ? "Restored" : "Restore"}</span>
                          </button>
                        </div>
                      )
                    })}
                    <div className="bg-if-rail px-5 py-3 text-xs text-if-muted">
                      Deleted workspaces, projects, issues and attachments remain safely restorable.
                    </div>
                  </div>
                )}
              </div>

              <div className="order-1 space-y-6 lg:order-2">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-if-accent">
                    Workspaces, Access &amp; Recovery
                  </p>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] leading-[1.2] text-if-ink sm:text-[28px]">
                    Scoped teams with reversible actions.
                  </h3>
                  <p className="text-sm leading-relaxed text-if-muted sm:text-[15px]">
                    Organize teams inside isolated workspaces with designated project leads,
                    explicit Owner, Admin and Member roles, and one-click archive restore.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-if-border pt-6 text-xs">
                  <div className="space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 font-medium text-if-ink">
                      <FolderKanban className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
                      Project leads
                    </p>
                    <p className="leading-relaxed text-if-muted">
                      Dedicated project members keep work separated by stream.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 font-medium text-if-ink">
                      <RotateCcw className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
                      Archive center
                    </p>
                    <p className="leading-relaxed text-if-muted">
                      Restore inactive or deleted workspaces and projects anytime.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Spotlight 3: Activity & Audit History (Text Left / Feed Right) */}
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="space-y-4">
                <p className="text-xs font-medium text-if-accent">
                  Activity &amp; Audit History
                </p>
                <h3 className="text-2xl font-medium tracking-[-0.02em] leading-[1.2] text-if-ink sm:text-[28px]">
                  Every project change recorded in context.
                </h3>
                <p className="text-sm leading-relaxed text-if-muted sm:text-[15px]">
                  Keep track of status updates, priority shifts, assignments, due date edits and
                  discussions in a clear chronological timeline without manual status meetings.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-if-border bg-if-surface">
                <div className="flex items-center justify-between border-b border-if-border bg-if-rail px-5 py-3 text-xs">
                  <span className="font-medium text-if-ink">Audit stream</span>
                  <span className="text-if-muted">Automatic timeline</span>
                </div>
                <ul className="divide-y divide-if-border text-xs">
                  {ACTIVITY_FEED_ROWS.map((row) => (
                    <li
                      key={row.id}
                      className="flex items-center justify-between gap-4 px-5 py-3.5 transition-[background-color] duration-150 ease-out hover:bg-if-hover/40"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-if-hover text-[10px] font-medium text-if-ink">
                          {row.initials}
                        </span>
                        <span className="truncate font-medium text-if-ink">{row.text}</span>
                      </div>
                      <span className="shrink-0 text-if-muted">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
