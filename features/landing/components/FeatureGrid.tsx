"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Check,
  Layers,
  Minus,
  RotateCcw,
  ShieldCheck,
  UserPlus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ANALYTICS_SERIES,
  ARCHIVE_PREVIEW_ITEMS,
  INVITE_PREVIEW_ITEMS,
  ROLE_PERMISSION_ROWS,
  STATUS_DISTRIBUTION,
  TEAM_HIGHLIGHT_PILLARS,
} from "@/features/landing/data"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"

function RoleMark({ allowed }: { allowed: boolean }) {
  if (allowed) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-if-ink">
        <Check className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
        <span>Yes</span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs text-if-muted">
      <Minus className="h-3.5 w-3.5 text-if-subtle" aria-hidden="true" />
      <span>No</span>
    </span>
  )
}

export function FeatureGrid() {
  const [restoredIds, setRestoredIds] = useState<string[]>([])
  const [canceledInviteIds, setCanceledInviteIds] = useState<string[]>([])
  const [hoveredDay, setHoveredDay] = useState<string | null>(null)

  const toggleArchiveItem = (id: string) => {
    setRestoredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleInviteState = (id: string) => {
    setCanceledInviteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const maxThroughput = 10

  return (
    <section
      id="access"
      aria-labelledby="access-heading"
      className="bg-if-canvas py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
            {/* Left Matte Slate Architectural Backdrop with Jutting 3D Workbench */}
            <div
              className="if-perspective-stage relative rounded-2xl bg-if-stage-slate p-5 sm:p-8 lg:px-10 lg:py-6"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 22% 18%, rgba(41, 157, 230, 0.08) 0%, rgba(23, 27, 32, 0) 64%)",
              }}
            >
              <div
                className={cn(
                  "overflow-hidden rounded-xl border border-[#2F343D] bg-if-rail shadow-[0_34px_90px_-14px_rgba(0,0,0,0.92)]",
                  "transition-transform duration-500 ease-out lg:-my-10 lg:[transform:rotateY(3deg)] lg:hover:[transform:rotateY(0deg)]"
                )}
              >
                <Tabs defaultValue="analytics" className="gap-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-if-border bg-if-surface px-4 py-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-if-ink">
                      <Layers className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
                      <span>Acme Engineering</span>
                    </div>

                    <TabsList className="bg-if-rail p-0.5">
                      <TabsTrigger value="analytics" className="h-9 gap-1.5 px-2.5 text-[11px] sm:h-7">
                        <BarChart3 className="h-3 w-3" aria-hidden="true" />
                        <span>Analytics</span>
                      </TabsTrigger>
                      <TabsTrigger value="roles" className="h-9 gap-1.5 px-2.5 text-[11px] sm:h-7">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        <span>Roles</span>
                      </TabsTrigger>
                      <TabsTrigger value="archive" className="h-9 gap-1.5 px-2.5 text-[11px] sm:h-7">
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>Archive</span>
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  {/* Analytics SVG Velocity & Status Panel */}
                  <TabsContent value="analytics" className="if-panel-swap p-4 sm:p-5">
                    <div className="space-y-5">
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-if-ink">
                            Issue resolution cadence
                          </span>
                          <span className="font-mono text-[11px] text-if-muted">
                            {hoveredDay
                              ? `${hoveredDay}: ${
                                  ANALYTICS_SERIES.find((d) => d.day === hoveredDay)?.completed ?? 0
                                } closed`
                              : "Workspace velocity"}
                          </span>
                        </div>

                        <div
                          className="mt-3 grid h-36 grid-cols-5 items-end gap-3 rounded-lg border border-if-border bg-if-canvas/70 px-4 pt-5 pb-3"
                          role="img"
                          aria-label="Sample weekly issue velocity chart across Monday to Friday"
                        >
                          {ANALYTICS_SERIES.map((item, idx) => {
                            const completedHeight = Math.round(
                              (item.completed / maxThroughput) * 100
                            )
                            const activeHeight = Math.round((item.active / maxThroughput) * 100)
                            const isHighlighted = hoveredDay === item.day

                            return (
                              <button
                                key={item.day}
                                type="button"
                                onMouseEnter={() => setHoveredDay(item.day)}
                                onMouseLeave={() => setHoveredDay(null)}
                                onFocus={() => setHoveredDay(item.day)}
                                onBlur={() => setHoveredDay(null)}
                                aria-label={`${item.day}: ${item.completed} completed, ${item.active} active`}
                                className="flex h-full flex-col items-center justify-end gap-1.5 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                              >
                                <div className="flex min-h-0 w-full flex-1 items-end justify-center gap-1.5">
                                  <span
                                    style={{
                                      height: `${activeHeight}%`,
                                      animationDelay: `${idx * 65}ms`,
                                    }}
                                    className="if-bar-rise w-2.5 rounded-t bg-[#666666] transition-colors duration-150"
                                  />
                                  <span
                                    style={{
                                      height: `${completedHeight}%`,
                                      animationDelay: `${idx * 65 + 40}ms`,
                                    }}
                                    className={cn(
                                      "if-bar-rise w-2.5 rounded-t transition-colors duration-150",
                                      isHighlighted ? "bg-[#4db2f0]" : "bg-if-accent"
                                    )}
                                  />
                                </div>
                                <span
                                  className={cn(
                                    "font-mono text-[10px] transition-colors",
                                    isHighlighted ? "text-if-ink" : "text-if-muted"
                                  )}
                                >
                                  {item.day}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-if-ink">Issues by status</span>
                          <span className="text-[11px] text-if-muted">Sample preview</span>
                        </div>

                        <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-if-surface">
                          {STATUS_DISTRIBUTION.map((seg) => (
                            <div
                              key={seg.label}
                              style={{
                                width: `${seg.widthPercent}%`,
                                backgroundColor: seg.color,
                              }}
                              title={`${seg.label}: ${seg.widthPercent}%`}
                            />
                          ))}
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
                          {STATUS_DISTRIBUTION.map((seg) => (
                            <div key={seg.label} className="flex items-center gap-1.5">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: seg.color }}
                                aria-hidden="true"
                              />
                              <span className="text-if-muted">{seg.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Roles & Invitations Tab */}
                  <TabsContent value="roles" className="if-panel-swap">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[380px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-if-border text-if-muted">
                            <th scope="col" className="px-4 py-2.5 font-medium">
                              Permission
                            </th>
                            <th scope="col" className="px-3 py-2.5 font-medium text-if-ink">
                              Owner
                            </th>
                            <th scope="col" className="px-3 py-2.5 font-medium">
                              Admin
                            </th>
                            <th scope="col" className="px-3 py-2.5 font-medium">
                              Member
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-if-border">
                          {ROLE_PERMISSION_ROWS.map((row) => (
                            <tr
                              key={row.action}
                              className="transition-colors hover:bg-if-hover/40"
                            >
                              <td className="px-4 py-2.5 font-medium text-if-ink">
                                {row.action}
                              </td>
                              <td className="px-3 py-2.5">
                                <RoleMark allowed={row.owner} />
                              </td>
                              <td className="px-3 py-2.5">
                                <RoleMark allowed={row.admin} />
                              </td>
                              <td className="px-3 py-2.5">
                                <RoleMark allowed={row.member} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="divide-y divide-if-border border-t border-if-border bg-if-surface">
                      {INVITE_PREVIEW_ITEMS.map((invite) => {
                        const isCanceled = canceledInviteIds.includes(invite.id)
                        return (
                          <div
                            key={invite.id}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <UserPlus
                                className="h-3.5 w-3.5 shrink-0 text-if-accent"
                                aria-hidden="true"
                              />
                              <span className="truncate font-medium text-if-ink">
                                {invite.target}
                              </span>
                              <span className="text-if-muted">· {invite.role}</span>
                            </div>

                            {invite.status === "Pending" ? (
                              <button
                                type="button"
                                onClick={() => toggleInviteState(invite.id)}
                                className={cn(
                                  "h-7 shrink-0 rounded-md border px-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                                  isCanceled
                                    ? "border-if-border bg-if-rail text-if-muted"
                                    : "border-if-accent/45 bg-if-accent/15 text-if-ink hover:border-if-accent"
                                )}
                              >
                                {isCanceled ? "Canceled (Undo)" : "Pending · Cancel"}
                              </button>
                            ) : (
                              <span className="rounded-md border border-emerald-400/30 bg-if-rail px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                                Accepted
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </TabsContent>

                  {/* Safe Archive & Restore Tab */}
                  <TabsContent value="archive" className="if-panel-swap divide-y divide-if-border">
                    {ARCHIVE_PREVIEW_ITEMS.map((entry) => {
                      const isRestored = restoredIds.includes(entry.id)
                      return (
                        <div
                          key={entry.id}
                          className="flex items-center justify-between gap-4 px-4 py-3.5 text-xs transition-colors hover:bg-if-hover/40"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-if-ink">{entry.name}</p>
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
                              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                              isRestored
                                ? "border-emerald-400/35 bg-if-surface text-emerald-400 hover:border-if-border-hover"
                                : "border-if-border bg-if-hover text-if-ink hover:border-if-border-hover"
                            )}
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            <span>{isRestored ? "Restored" : "Restore"}</span>
                          </button>
                        </div>
                      )
                    })}
                    <div className="bg-if-surface px-4 py-3 text-[11px] text-if-muted">
                      Soft-deleted workspaces, projects, issues and attachments can be restored
                      anytime.
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {/* Right Editorial Spec Column */}
            <div>
              <h2
                id="access-heading"
                className="text-[32px] font-medium tracking-[-0.03em] leading-[1.06] text-if-ink sm:text-[42px] lg:text-[46px]"
              >
                Team control,
                <br />
                built to <span className="font-light italic text-if-accent">scale</span>{" "}
                cleanly.
              </h2>

              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-if-muted">
                Inspect workspace throughput, manage Owner, Admin and Member permissions, and
                restore archived items without risking permanent loss.
              </p>

              <div className="mt-8 grid grid-cols-1 divide-y divide-if-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {TEAM_HIGHLIGHT_PILLARS.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className={cn(
                      "py-3 sm:py-0",
                      index === 0 ? "pt-0 sm:pr-5" : "sm:px-5"
                    )}
                  >
                    <p className="text-base font-medium text-if-ink">{pillar.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-if-muted">
                      {pillar.subtitle}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Button
                  asChild
                  variant="ghost"
                  className="h-11 rounded-lg bg-if-accent px-5 text-sm font-medium text-if-canvas shadow-none transition-[background-color,transform] duration-200 hover:bg-[#3daae9] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent focus-visible:ring-offset-2 focus-visible:ring-offset-if-canvas"
                >
                  <Link href="/register">
                    <span>Create workspace</span>
                    <ArrowRight className="h-4 w-4 text-if-canvas" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
