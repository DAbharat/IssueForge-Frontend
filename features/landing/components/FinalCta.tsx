import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GITHUB_REPO_URL } from "@/features/landing/data"
import { Reveal } from "./Reveal"

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-if-canvas py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-xl">
          <h2
            id="final-cta-heading"
            className="text-[32px] font-medium tracking-[-0.03em] leading-[1.12] text-if-ink sm:text-[42px]"
          >
            Bring clarity to your engineering workflow.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-if-muted sm:text-base">
            Keep projects organized, issues traceable and your team moving forward with
            IssueForge.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
                Explore on GitHub
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
