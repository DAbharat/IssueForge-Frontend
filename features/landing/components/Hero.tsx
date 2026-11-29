import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GITHUB_REPO_URL } from "@/features/landing/data"
import { ProductShowcase } from "./ProductShowcase"

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-if-canvas pt-20 pb-24 sm:pt-28 sm:pb-32"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 68% 44% at 50% 60%, #171717 0%, #101010 72%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="if-hero-enter inline-flex items-center gap-2 text-[13px] font-medium text-if-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-if-accent" aria-hidden="true" />
            <span>Developer-first issue management</span>
          </p>

          <h1
            id="hero-heading"
            style={{ animationDelay: "60ms" }}
            className="if-hero-enter mt-5 text-[40px] font-medium tracking-[-0.035em] leading-[1.06] text-if-ink sm:text-[56px] lg:text-[62px]"
          >
            Turn complex work into clear progress.
          </h1>

          <p
            style={{ animationDelay: "120ms" }}
            className="if-hero-enter mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-if-muted sm:text-[17px]"
          >
            Organize projects, track issues, manage your team, and keep engineering work moving
            in one focused workspace.
          </p>

          <div
            style={{ animationDelay: "180ms" }}
            className="if-hero-enter mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button
              asChild
              variant="ghost"
              className="h-10 w-full rounded-lg bg-if-accent px-5 text-sm font-medium text-if-canvas shadow-none transition-[background-color] duration-200 ease-out hover:bg-if-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent focus-visible:ring-offset-2 focus-visible:ring-offset-if-canvas sm:w-auto"
            >
              <Link href="/register">
                <span>Get started</span>
                <ArrowRight className="h-4 w-4 text-if-canvas" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="h-10 w-full rounded-lg border border-if-border bg-if-hover px-5 text-sm font-medium text-if-ink shadow-none transition-[border-color,background-color,color] duration-200 ease-out hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent sm:w-auto"
            >
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore GitHub
              </a>
            </Button>
          </div>
        </div>

        <div style={{ animationDelay: "240ms" }} className="if-hero-enter mt-16 sm:mt-20">
          <ProductShowcase />
        </div>
      </div>
    </section>
  )
}
