"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  CircleDot,
  CornerDownRight,
  GitCommitHorizontal,
  Paperclip,
  UserPlus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { WORKFLOW_STAGE_ITEMS, type WorkflowStageId } from "@/features/landing/data"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"

function StageCardBody({ id }: { id: WorkflowStageId }) {
  if (id === "boards") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-if-border pb-2.5 text-[11px]">
          <span className="font-medium text-if-ink">Core API · Sprint Board</span>
          <span className="font-mono text-if-accent">4 statuses</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg border border-if-border bg-if-surface px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <CircleDot className="h-3.5 w-3.5 shrink-0 text-if-accent" aria-hidden="true" />
              <span className="truncate text-xs font-medium text-if-ink">
                JWT refresh race guard
              </span>
            </div>
            <span className="ml-2 shrink-0 rounded border border-if-border bg-if-rail px-1.5 py-0.5 text-[10px] font-medium text-if-ink">
              Urgent
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-if-border bg-if-surface px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span className="truncate text-xs font-medium text-if-ink">
                Batch label attach route
              </span>
            </div>
            <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded border border-if-border bg-if-rail px-1.5 py-0.5 text-[10px] text-if-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-if-accent" aria-hidden="true" />
              labels
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 text-[11px] text-if-muted">
          <span>Backlog · Todo · In Progress · Done</span>
          <span className="font-mono text-if-ink">Assigned to me</span>
        </div>
      </div>
    )
  }

  if (id === "discussion") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-if-border pb-2.5 text-[11px]">
          <span className="font-mono font-medium text-if-accent">IF-148</span>
          <span className="text-if-muted">2 threaded replies</span>
        </div>

        <div className="rounded-lg border border-if-border bg-if-surface p-3 text-xs">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-if-ink">Backend Lead</span>
            <span className="text-if-muted">12m ago</span>
          </div>
          <p className="mt-1.5 leading-relaxed text-if-muted">
            Attached updated sequence diagram for concurrent session refresh.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded border border-if-border bg-if-rail px-2 py-1 text-[10px] text-if-ink">
            <Paperclip className="h-3 w-3 text-if-accent" aria-hidden="true" />
            <span>token-flow.png</span>
          </div>
        </div>

        <div className="flex items-start gap-2 border-l border-if-border pl-3 text-[11px]">
          <CornerDownRight className="mt-0.5 h-3 w-3 shrink-0 text-if-accent" aria-hidden="true" />
          <div>
            <span className="font-medium text-if-ink">Frontend Lead</span>
            <p className="mt-0.5 text-if-muted">Confirmed across active browser tabs.</p>
          </div>
        </div>
      </div>
    )
  }

  if (id === "audit") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-if-border pb-2.5 text-[11px]">
          <span className="font-medium text-if-ink">Project Activity Ledger</span>
          <span className="text-if-muted">Automatic</span>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5">
            <GitCommitHorizontal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-if-accent" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-if-ink">
                Status moved <span className="text-if-muted">Todo -&gt; In Progress</span>
              </p>
              <p className="text-[10px] text-if-muted">IF-148 · 8m ago</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <GitCommitHorizontal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-if-muted" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-if-ink">
                Priority elevated <span className="text-if-muted">Medium -&gt; High</span>
              </p>
              <p className="text-[10px] text-if-muted">IF-146 · 19m ago</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <GitCommitHorizontal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-if-muted" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-if-ink">
                Due date updated <span className="text-if-muted">Nov 07</span>
              </p>
              <p className="text-[10px] text-if-muted">IF-143 · 1h ago</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-if-border pb-2.5 text-[11px]">
        <span className="font-medium text-if-ink">Team Access &amp; Inbox</span>
        <span className="font-mono text-if-accent">Pending invite</span>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-if-border bg-if-surface px-3 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <UserPlus className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
          <div>
            <p className="font-medium text-if-ink">rachel.dev</p>
            <p className="text-[10px] text-if-muted">Invited as Admin</p>
          </div>
        </div>
        <span className="rounded border border-if-accent/40 bg-if-accent/15 px-2 py-0.5 text-[10px] font-medium text-if-ink">
          Pending
        </span>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-if-border bg-if-surface px-3 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <Bell className="h-3.5 w-3.5 text-if-accent" aria-hidden="true" />
          <div>
            <p className="font-medium text-if-ink">Assigned to IF-143</p>
            <p className="text-[10px] text-if-muted">Unread notification · Platform</p>
          </div>
        </div>
        <span className="h-2 w-2 rounded-full bg-if-accent" aria-hidden="true" />
      </div>
    </div>
  )
}

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = WORKFLOW_STAGE_ITEMS.length
  const activeStage = WORKFLOW_STAGE_ITEMS[activeIndex]

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-if-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="how-it-works-heading"
              className="text-[32px] font-medium tracking-[-0.03em] leading-[1.08] text-if-ink sm:text-[42px] lg:text-[46px]"
            >
              From workspace setup to{" "}
              <span className="font-light italic text-if-accent">shipped</span> work
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-if-muted sm:text-[15px]">
              Four views of one coherent workflow, engineered to keep priorities, replies and
              history connected.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80} className="mt-12 sm:mt-14">
          <div className="overflow-hidden rounded-2xl border border-if-border bg-if-surface shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <div className="grid grid-cols-1 lg:grid-cols-[0.84fr_1.16fr]">
              {/* Left Narrative Panel */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                <div key={activeStage.id} className="if-panel-swap">
                  <span className="text-xs font-medium text-if-accent">
                    {activeStage.badge}
                  </span>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] leading-[1.15] text-if-ink sm:text-[29px]">
                    {activeStage.heading}
                  </h3>
                  <p className="mt-3.5 max-w-md text-sm leading-relaxed text-if-muted">
                    {activeStage.description}
                  </p>
                  <p className="mt-5 font-mono text-xs text-if-ink">
                    {activeStage.metaLabel}
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-if-border pt-6">
                  <Button
                    asChild
                    variant="ghost"
                    className="h-11 rounded-lg border border-if-border bg-if-hover px-4 text-sm font-medium text-if-ink shadow-none transition-[border-color,background-color] duration-150 hover:border-if-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                  >
                    <Link href="/register">Create workspace</Link>
                  </Button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous workflow preview"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-if-border bg-if-rail text-if-ink transition-[border-color,background-color] duration-150 hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-1.5 px-1" aria-label="Workflow views">
                      {WORKFLOW_STAGE_ITEMS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Show ${item.title}`}
                          aria-pressed={idx === activeIndex}
                          className={cn(
                            "h-2 rounded-full transition-[width,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent",
                            idx === activeIndex
                              ? "w-7 bg-if-accent"
                              : "w-2 bg-if-border hover:bg-if-subtle"
                          )}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next workflow preview"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-if-border bg-if-rail text-if-ink transition-[border-color,background-color] duration-150 hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 3D Fanned Carousel Stage */}
              <div
                className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-if-stage-sky px-4 py-10 sm:min-h-[390px] sm:px-8"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 68% 65% at 50% 45%, rgba(41, 157, 230, 0.14) 0%, #131E29 66%)",
                }}
              >
                <div className="if-perspective-stage relative flex h-[285px] w-full max-w-[480px] items-center justify-center">
                  {WORKFLOW_STAGE_ITEMS.map((item, idx) => {
                    let offset = idx - activeIndex
                    if (offset > total / 2) offset -= total
                    if (offset < -total / 2) offset += total

                    const isCenter = offset === 0
                    const isLeft = offset === -1
                    const isRight = offset === 1
                    const isVisibleFlank = isCenter || isLeft || isRight

                    let transform = "translate3d(0, 0, -100px) scale(0.75)"
                    if (isCenter) {
                      transform = "translate3d(0, 0, 42px) scale(1) rotateY(0deg)"
                    } else if (isLeft) {
                      transform = "translate3d(-56%, 0, -34px) scale(0.84) rotateY(13deg)"
                    } else if (isRight) {
                      transform = "translate3d(56%, 0, -34px) scale(0.84) rotateY(-13deg)"
                    }

                    return (
                      <div
                        key={item.id}
                        style={{
                          transform,
                          transition:
                            "transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease, border-color 240ms ease",
                        }}
                        className={cn(
                          "absolute flex min-h-[252px] w-full max-w-[330px] flex-col justify-between rounded-xl border bg-if-rail p-4 sm:p-5",
                          isCenter
                            ? "z-20 border-[#364454] opacity-100 shadow-[0_28px_72px_rgba(0,0,0,0.88),0_0_0_1px_rgba(41,157,230,0.16)]"
                            : isVisibleFlank
                              ? "z-10 hidden border-if-border opacity-45 shadow-[0_18px_40px_rgba(0,0,0,0.72)] sm:block"
                              : "pointer-events-none z-0 opacity-0"
                        )}
                      >
                        {!isCenter && isVisibleFlank && (
                          <button
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Focus ${item.title}`}
                            className="absolute inset-0 z-30 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                          />
                        )}

                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-medium text-if-ink">
                            {item.title}
                          </span>
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isCenter ? "bg-if-accent" : "bg-if-border"
                            )}
                            aria-hidden="true"
                          />
                        </div>

                        <StageCardBody id={item.id} />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
