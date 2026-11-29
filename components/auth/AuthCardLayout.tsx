import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

type AuthCardLayoutProps = {
  variant?: "login" | "register"
  paneTitle: string
  paneSubtitle: string
  paneBadge: string
  title: string
  subtitle: string
  errorMessage?: string
  footerPrompt: string
  footerLinkLabel: string
  footerLinkHref: string
  children: ReactNode
}

export const AUTH_INPUT_CLASS =
  "h-10 rounded-lg border-[#262626] bg-[#151515] px-3.5 text-[14px] text-[#EDEDED] shadow-none placeholder:text-[#666666] transition-colors hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:ring-2 focus-visible:ring-[#299DE6]/20"

export const AUTH_LABEL_CLASS =
  "text-[13px] font-medium text-[#929292]"

export const AUTH_SUBMIT_CLASS =
  "inline-flex h-10 items-center justify-center rounded-full border border-[#299DE6]/45 bg-[#1B5E8C] px-7 text-[13px] font-medium text-[#EDEDED] transition-colors hover:bg-[#1E689B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/35 disabled:cursor-not-allowed disabled:opacity-50"

export const AUTH_SECONDARY_CLASS =
  "inline-flex h-10 items-center justify-center gap-2.5 rounded-full border border-[#262626] bg-[#151515] px-5 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"

type AuthFormActionsProps = {
  googleLabel: string
  submitLabel: string
  submittingLabel: string
  isSubmitting: boolean
  onGoogleClick?: () => void
  className?: string
  buttonClassName?: string
}

function GoogleMark() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

export function AuthFormActions({
  googleLabel,
  submitLabel,
  submittingLabel,
  isSubmitting,
  onGoogleClick,
  className,
  buttonClassName,
}: AuthFormActionsProps) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <button
        type="button"
        onClick={onGoogleClick}
        disabled={isSubmitting || !onGoogleClick}
        className={cn(AUTH_SECONDARY_CLASS, "w-full sm:w-auto", buttonClassName)}
      >
        <GoogleMark />
        <span>{googleLabel}</span>
      </button>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          AUTH_SUBMIT_CLASS,
          "w-full sm:min-w-[148px] sm:w-auto",
          buttonClassName
        )}
      >
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            <span>{submittingLabel}</span>
          </span>
        ) : (
          submitLabel
        )}
      </button>
    </div>
  )
}

export default function AuthCardLayout({
  variant = "register",
  paneTitle,
  paneSubtitle,
  paneBadge,
  title,
  subtitle,
  errorMessage,
  footerPrompt,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthCardLayoutProps) {
  const isLogin = variant === "login"

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#101010] text-[#EDEDED] lg:grid lg:grid-cols-[42%_58%]">
      {/* Left Brand & Geometric Panel: Sticky full-height flat-matte composition without stock photo */}
      <aside className="relative hidden border-r border-[#262626] bg-[#151515] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:p-10 xl:p-12">
        {/* Clipped geometric layer so edge circles never introduce horizontal overflow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Quiet structural grid lines */}
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#202020]" />
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#202020]" />

          {/* Top-left matte architectural circle */}
          <div className="absolute -left-6 -top-8 h-32 w-32 rounded-full border border-[#262626] bg-[#1A1A1A] p-4">
            <div className="h-full w-full rounded-full border border-[#262626]" />
          </div>

          {/* Upper-center issue cycle disc */}
          <div className="absolute left-1/2 top-[22%] flex h-40 w-40 -translate-x-1/2 items-center justify-center rounded-full border border-[#262626] bg-[#111111]">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#299DE6]/35 bg-[#1B5E8C]/15">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#299DE6]/60 bg-[#151515]">
                <span className="h-2 w-2 rounded-full bg-[#299DE6]" />
              </div>
            </div>
          </div>

          {/* Bottom-left matte ring */}
          <div className="absolute bottom-14 left-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#262626] bg-[#111111]/70">
            <div className="h-12 w-12 rounded-full border border-[#262626] bg-[#202020]" />
          </div>
        </div>

        {/* Seam node straddling the 42% / 58% column divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-7 top-[58%] z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#262626] bg-[#151515]"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#299DE6]/45 bg-[#1B5E8C]/25">
            <span className="h-1.5 w-1.5 rounded-full bg-[#299DE6]" />
          </div>
        </div>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.015em] text-[#EDEDED] transition-colors hover:text-white"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#262626] bg-[#202020]">
              <span className="h-2 w-2 rounded-full bg-[#299DE6]" aria-hidden="true" />
            </span>
            <span>IssueForge</span>
          </Link>

          <span className="rounded-full border border-[#262626] bg-[#111111] px-2.5 py-0.5 text-[11px] font-medium text-[#929292]">
            {paneBadge}
          </span>
        </div>

        {/* Centered editorial welcome copy aligned under geometric focal ring */}
        <div className="relative z-10 mx-auto max-w-[300px] pt-24 text-center">
          <h2 className="text-[36px] font-medium tracking-[-0.03em] leading-[1.12] text-[#EDEDED]">
            {paneTitle}
          </h2>
          <p className="mt-3 text-[14px] leading-[1.6] text-[#929292]">
            {paneSubtitle}
          </p>
        </div>

        {/* Bottom workspace context */}
        <div className="relative z-10 flex items-center justify-center gap-3 border-t border-[#262626] pt-4 text-[12px] text-[#929292]">
          <span className="inline-flex items-center gap-1.5 text-[#EDEDED]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#299DE6]" aria-hidden="true" />
            Scoped projects
          </span>
          <span className="text-[#666666]" aria-hidden="true">/</span>
          <span>Issue workflows</span>
          <span className="text-[#666666]" aria-hidden="true">/</span>
          <span>Team analytics</span>
        </div>
      </aside>

      {/* Right Workspace Form Canvas: Open, un-boxed layout directly on #101010 */}
      <main className="flex min-h-screen flex-col bg-[#101010] px-6 py-5 sm:px-10 lg:px-10 lg:py-6 xl:px-12">
        <div className="mx-auto flex w-full max-w-[576px] flex-1 flex-col">
          {/* Top bar */}
          <header
            className={cn(
              "flex w-full shrink-0 items-center justify-between",
              isLogin && "max-w-[536px]"
            )}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[14px] font-medium tracking-[-0.015em] text-[#EDEDED] lg:invisible"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#262626] bg-[#151515]">
                <span className="h-2 w-2 rounded-full bg-[#299DE6]" aria-hidden="true" />
              </span>
              <span>IssueForge</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#929292] transition-colors hover:text-[#EDEDED]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
          </header>

          {/* Centered form container */}
          <div
            className={cn(
              "my-auto w-full py-4",
              isLogin && "max-w-[536px] py-6"
            )}
          >
            <div className="space-y-2">
              <h1 className="text-[26px] font-medium tracking-[-0.025em] leading-[1.18] text-[#EDEDED] sm:text-[30px]">
                {title}
              </h1>
              <p className="text-[14px] leading-relaxed text-[#929292]">
                {subtitle}
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-[#EF4444]/35 bg-[#EF4444]/10 px-4 py-2.5 text-[13px] leading-relaxed text-[#EDEDED]"
              >
                {errorMessage}
              </div>
            )}

            <div className={cn("mt-7", isLogin && "mt-8")}>{children}</div>

            <div
              className={cn(
                "mt-7 flex items-center justify-between border-t border-[#262626] pt-5 text-[13px] text-[#929292]",
                isLogin && "mt-8 pt-6"
              )}
            >
              <span>{footerPrompt}</span>
              <Link
                href={footerLinkHref}
                className="font-medium text-[#299DE6] underline-offset-4 transition-colors hover:underline"
              >
                {footerLinkLabel}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
