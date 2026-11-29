"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"

type AuthCardLayoutProps = {
  title: string
  subtitle: string
  googleLabel: string
  isSubmitting: boolean
  errorMessage?: string
  onGoogleClick?: () => void
  footerPrompt: string
  footerLinkLabel: string
  footerLinkHref: string
  children: ReactNode
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  )
}

export const AUTH_INPUT_CLASS =
  "h-11 sm:h-10 rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-[13.5px] text-[#F4F4F5] shadow-none placeholder:text-[#8E8E98] transition-colors focus-visible:border-[#DDE1E5] focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 focus-visible:outline-none disabled:opacity-50"

export const AUTH_LABEL_CLASS = "block text-[12.5px] font-medium text-[#D4D4D8]"

export const AUTH_SUBMIT_CLASS =
  "h-11 sm:h-10 w-full rounded-lg bg-[#DDE1E5] text-[13.5px] font-medium text-[#09090B] shadow-none transition-colors hover:bg-[#EAEEF2] active:bg-[#CFD5DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] disabled:opacity-50"

export default function AuthCardLayout({
  title,
  subtitle,
  googleLabel,
  isSubmitting,
  errorMessage,
  onGoogleClick,
  footerPrompt,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthCardLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#000000] px-4 py-4 text-[#F4F4F5] sm:px-6 lg:py-5">
      <div className="grid w-full max-w-[1040px] overflow-hidden rounded-2xl border border-[#24242A] bg-[#0B0B0D] lg:min-h-[524px] lg:grid-cols-[1.06fr_1fr]">
        <section
          aria-label="IssueForge workspace preview"
          className="relative hidden flex-col justify-between overflow-hidden border-r border-[#1E1E24] bg-[#050507] p-7 lg:flex"
        >
          <Image
            src="/Issueforgeimg.png"
            alt="IssueForge dark workspace setup"
            fill
            priority
            className="object-cover object-center opacity-90"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,7,0.74)_0%,rgba(5,5,7,0.12)_42%,rgba(5,5,7,0.94)_100%)]" />

          <div className="relative z-10">
            <Link
              href="/"
              className="inline-flex items-center rounded-md text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5] transition-colors hover:text-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
            >
              IssueForge
            </Link>
          </div>

          <div className="relative z-10 max-w-sm">
            <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-[#F4F4F5]">
              Work without the noise.
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-[#B4B4BC]">
              Organize projects, track issues, and keep engineering teams aligned in one calm workspace.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="auth-page-title"
          className="flex flex-col justify-between bg-[#0B0B0D]"
        >
          <div className="border-b border-[#1E1E24] px-6 py-4 sm:px-7">
            <Link
              href="/"
              className="mb-2 inline-flex items-center rounded-md text-[13px] font-medium tracking-[-0.01em] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] lg:hidden"
            >
              IssueForge
            </Link>
            <h1
              id="auth-page-title"
              className="text-[21px] font-medium tracking-[-0.02em] text-[#F4F4F5]"
            >
              {title}
            </h1>
            <p className="mt-0.5 text-[13px] leading-snug text-[#A1A1AA]">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-center px-6 py-4 sm:px-7 sm:py-5">
            {errorMessage ? (
              <div
                role="alert"
                aria-live="polite"
                className="mb-3.5 flex items-start gap-2 rounded-lg border border-red-500/35 bg-red-950/30 px-3 py-2 text-[12.5px] leading-snug text-red-200"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                  aria-hidden="true"
                />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            {children}

            <div className="my-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-[#1E1E24]" />
              <span className="text-[12px] text-[#8E8E98]">or</span>
              <span aria-hidden="true" className="h-px flex-1 bg-[#1E1E24]" />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={onGoogleClick}
              disabled={isSubmitting || !onGoogleClick}
              className="flex h-11 sm:h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-[#5E5E68] bg-[#141418] text-[13px] font-medium text-[#E4E4E7] shadow-none transition-colors hover:border-[#747480] hover:bg-[#1B1B21] hover:text-[#F4F4F5] active:bg-[#222229] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
            >
              <GoogleMark />
              <span>{googleLabel}</span>
            </Button>
          </div>

          <div className="border-t border-[#1E1E24] bg-[#08080A] px-6 py-3.5 text-center sm:px-7">
            <p className="text-[13px] text-[#A1A1AA]">
              {footerPrompt}{" "}
              <Link
                href={footerLinkHref}
                className="rounded-sm font-medium text-[#F4F4F5] underline decoration-[#5E5E68] underline-offset-4 transition-colors hover:decoration-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              >
                {footerLinkLabel}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
