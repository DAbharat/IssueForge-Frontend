import Link from "next/link"
import { GITHUB_REPO_URL } from "@/features/landing/data"
import { ArchitecturalBackdrop } from "./ArchitecturalBackdrop"

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-if-border bg-if-rail">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.35fr_0.85fr_0.9fr_0.9fr]">
          {/* Asymmetric Left Identity Block */}
          <div className="max-w-xs space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.015em] text-if-ink transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-if-border bg-if-surface">
                <span className="h-2 w-2 rounded-full bg-if-accent" aria-hidden="true" />
              </span>
              <span>IssueForge</span>
            </Link>
            <p className="text-xs leading-relaxed text-if-muted">
              Focused issue tracking, scoped workspaces, role-gated collaboration and
              reversible archiving for software teams.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-medium text-if-ink">Workflows</h3>
            <ul className="space-y-2.5 text-xs text-if-muted">
              <li>
                <a
                  href="#hero-heading"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  Interactive workspace
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  Boards &amp; discussions
                </a>
              </li>
              <li>
                <a
                  href="#access"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  Analytics &amp; roles
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-medium text-if-ink">Platform</h3>
            <ul className="space-y-2.5 text-xs text-if-muted">
              <li>
                <a
                  href="#engineering"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  System architecture
                </a>
              </li>
              <li>
                <a
                  href="#access"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  Archive &amp; restore
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  GitHub repository
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-medium text-if-ink">Account</h3>
            <ul className="space-y-2.5 text-xs text-if-muted">
              <li>
                <Link
                  href="/login"
                  className="inline-block py-1 transition-colors duration-150 hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="inline-block py-1 font-medium text-if-ink transition-colors duration-150 hover:text-if-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  Create workspace
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Engraved Horizon Signature Band */}
        <div className="relative mt-20 flex flex-col items-center justify-end pt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[17px] font-medium tracking-[-0.02em] text-if-ink transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-md border border-if-border bg-if-surface">
              <span className="h-1.5 w-1.5 rounded-full bg-if-accent" aria-hidden="true" />
            </span>
            <span>IssueForge</span>
          </Link>
          <p className="mt-2.5 text-xs text-if-muted">
            © {new Date().getFullYear()} IssueForge. Built for engineering teams.
          </p>
        </div>
      </div>

      <ArchitecturalBackdrop variant="horizon" />
    </footer>
  )
}
