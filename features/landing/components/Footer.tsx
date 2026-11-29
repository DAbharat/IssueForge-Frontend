import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { GITHUB_REPO_URL } from "@/features/landing/data"

export function Footer() {
  return (
    <footer className="border-t border-if-border bg-if-rail">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg text-[15px] font-medium tracking-[-0.015em] text-if-ink transition-[color] duration-200 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md border border-if-border bg-if-hover">
                <span className="h-1.5 w-1.5 rounded-full bg-if-accent" aria-hidden="true" />
              </span>
              <span>IssueForge</span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-if-muted">
              Focused issue tracking and project management for engineering teams.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium"
          >
            <a
              href="#features"
              className="rounded-md py-1 text-if-muted transition-[color] duration-200 ease-out hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="rounded-md py-1 text-if-muted transition-[color] duration-200 ease-out hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              How it works
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md py-1 text-if-muted transition-[color] duration-200 ease-out hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              GitHub
            </a>
            <Link
              href="/login"
              className="rounded-md py-1 text-if-muted transition-[color] duration-200 ease-out hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-md py-1 text-if-ink transition-[color] duration-200 ease-out hover:text-if-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              Get started
            </Link>
          </nav>
        </div>

        <Separator className="my-6 bg-if-border" />

        <p className="text-xs text-if-muted">
          © {new Date().getFullYear()} IssueForge. Built for engineering teams.
        </p>
      </div>
    </footer>
  )
}
