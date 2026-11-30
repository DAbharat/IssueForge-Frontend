import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GITHUB_REPO_URL } from "@/features/landing/data"
import { ArchitecturalBackdrop } from "./ArchitecturalBackdrop"
import { Reveal } from "./Reveal"

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-if-canvas py-24 sm:py-32 lg:py-36"
    >
      <ArchitecturalBackdrop variant="aperture" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-6 sm:gap-10">
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-if-border sm:block"
            />
            <h2
              id="final-cta-heading"
              className="mx-auto max-w-lg text-center text-[32px] font-medium tracking-[-0.03em] leading-[1.08] text-if-ink sm:text-[42px] lg:text-[48px]"
            >
              Bring clarity to your{" "}
              <span className="font-light italic text-if-accent">workflow.</span>
            </h2>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-if-border sm:block"
            />
          </div>

          <p className="mx-auto mt-5 max-w-lg text-center text-sm leading-relaxed text-if-muted sm:text-base">
            Set up a team workspace, invite members by email or username, and keep every
            project issue traceable from intake to done.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              variant="ghost"
              className="h-11 w-full rounded-lg bg-if-accent px-5 text-sm font-medium text-if-canvas shadow-none transition-[background-color,transform] duration-200 hover:bg-[#3daae9] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent focus-visible:ring-offset-2 focus-visible:ring-offset-if-canvas sm:w-auto"
            >
              <Link href="/register">
                <span>Create workspace</span>
                <ArrowRight className="h-4 w-4 text-if-canvas" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className="h-11 w-full rounded-lg border border-if-border bg-if-surface px-5 text-sm font-medium text-if-ink shadow-none transition-[border-color,background-color] duration-200 hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent sm:w-auto"
            >
              <Link href="/login">Sign in</Link>
            </Button>
          </div>

          <div className="mt-5 text-center">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-md px-3 text-xs font-medium text-if-muted transition-colors hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              View repository on GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
