import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArchitecturalBackdrop } from "./ArchitecturalBackdrop"
import { ProductShowcase } from "./ProductShowcase"

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-if-canvas pt-14 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <ArchitecturalBackdrop variant="hero" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Editorial Left Column */}
          <div>
            <h1
              id="hero-heading"
              style={{ animationDelay: "40ms" }}
              className="if-hero-enter text-[40px] font-medium tracking-[-0.035em] leading-[1.03] text-if-ink sm:text-[52px] lg:text-[56px] xl:text-[62px]"
            >
              Turn complex
              <br />
              work into{" "}
              <span className="font-light italic text-if-accent">clear</span>
              <br />
              progress.
            </h1>

            <p
              style={{ animationDelay: "110ms" }}
              className="if-hero-enter mt-6 max-w-[42ch] text-[15px] leading-relaxed text-if-muted sm:text-base"
            >
              Developer-first issue tracking and project workspaces. Organize
              sprints, enforce workspace roles, and trace every change from backlog
              to release.
            </p>

            <div
              style={{ animationDelay: "180ms" }}
              className="if-hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                asChild
                variant="ghost"
                className="h-11 w-full rounded-lg bg-if-accent px-5 text-sm font-medium text-if-canvas shadow-none transition-[background-color,transform] duration-200 ease-out hover:bg-[#3daae9] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent focus-visible:ring-offset-2 focus-visible:ring-offset-if-canvas sm:w-auto"
              >
                <Link href="/register">
                  <span>Create workspace</span>
                  <ArrowRight className="h-4 w-4 text-if-canvas" aria-hidden="true" />
                </Link>
              </Button>

              <Button
                asChild
                variant="ghost"
                className="h-11 w-full rounded-lg border border-if-border bg-if-surface px-5 text-sm font-medium text-if-ink shadow-none transition-[border-color,background-color] duration-200 ease-out hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent sm:w-auto"
              >
                <a href="#how-it-works">Inspect workflow</a>
              </Button>
            </div>

            <div
              style={{ animationDelay: "240ms" }}
              className="if-hero-enter mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-if-border pt-5 text-xs text-if-muted"
            >
              <span className="text-if-ink">Isolated workspaces</span>
              <span className="text-if-subtle" aria-hidden="true">/</span>
              <span>Kanban &amp; list triage</span>
              <span className="text-if-subtle" aria-hidden="true">/</span>
              <span>Automatic audit log</span>
              <span className="text-if-subtle" aria-hidden="true">/</span>
              <span>Safe archive restore</span>
            </div>
          </div>

          {/* Interactive 3D Multi-Plane Product Showcase */}
          <div style={{ animationDelay: "150ms" }} className="if-showcase-enter">
            <ProductShowcase />
          </div>
        </div>
      </div>
    </section>
  )
}
