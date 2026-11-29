"use client"

import { useEffect, useState, useRef, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Loader2 } from "lucide-react"

import { useAuth } from "@/hooks/use-auth"
import { exchangeHandoff, handleGoogleCallback } from "@/services/account.service"
import { toast } from "@/components/ui/toast"

function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setAuthTokens } = useAuth()
  const [errorStatus, setErrorStatus] = useState<string | null>(null)
  const executedCodeRef = useRef<string | null>(null)

  useEffect(() => {
    const errorParam = searchParams.get("error")
    if (errorParam) {
      const msg = errorParam === "access_denied"
        ? "Google sign-in was canceled."
        : "Google authorization was not completed."
      setErrorStatus(msg)
      toast.error("Sign in failed", msg)
      router.push("/login")
      return
    }

    // 1. Direct tokens from backend redirect
    const directAccessToken = searchParams.get("access_token") ?? searchParams.get("accessToken")
    const directRefreshToken = searchParams.get("refresh_token") ?? searchParams.get("refreshToken")

    if (directAccessToken) {
      setAuthTokens({
        accessToken: directAccessToken,
        refreshToken: directRefreshToken,
      })
      toast.success("Welcome back!", "Signed in with Google successfully.")
      router.push("/profile")
      return
    }

    // 2. Authorization code exchange or handoff code exchange
    const code = searchParams.get("code")
    const state = searchParams.get("state")

    if (!code) {
      const msg = "Invalid or missing authentication code."
      setErrorStatus(msg)
      toast.error("Sign in failed", msg)
      router.push("/login")
      return
    }

    // Prevent double execution in React StrictMode or concurrent re-renders
    if (executedCodeRef.current === code) {
      return
    }
    executedCodeRef.current = code

    // If state is present, fallback to direct Google code/state callback.
    // If only code is present (standard navigation handoff flow), exchange the handoff code.
    const exchangePromise = state
      ? handleGoogleCallback(code, state).then((res) => ({
          accessToken: res.accessToken ?? res.access_token,
          refreshToken: res.refreshToken ?? res.refresh_token,
        }))
      : exchangeHandoff(code).then((res) => ({
          accessToken: res.access_token,
          refreshToken: res.refresh_token,
        }))

    exchangePromise
      .then(({ accessToken, refreshToken }) => {
        if (!accessToken) {
          throw new Error("No access token received from authentication server")
        }

        setAuthTokens({
          accessToken,
          refreshToken: refreshToken ?? null,
        })

        toast.success("Welcome back!", "Signed in with Google successfully.")
        router.push("/profile")
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : "Failed to complete Google authentication"
        setErrorStatus(msg)
        toast.error("Google sign-in failed", msg)
        router.push("/login")
      })
  }, [searchParams, setAuthTokens, router])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#101010] px-4 text-[#EDEDED]">
      <div className="flex w-full max-w-sm flex-col items-center rounded-xl border border-[#262626] bg-[#151515] px-6 py-8 text-center">
        {!errorStatus ? (
          <>
            <Loader2
              className="h-7 w-7 animate-spin motion-reduce:animate-none text-[#299DE6]"
              aria-hidden="true"
            />
            <h1 className="mt-4 text-[16px] font-medium tracking-[-0.01em] text-[#EDEDED]">
              Authenticating with Google...
            </h1>
            <p className="mt-1.5 text-[13px] text-[#929292]">
              Please wait while we verify your account and set up your session.
            </p>
          </>
        ) : (
          <div role="alert" className="space-y-2">
            <h1 className="text-[16px] font-medium tracking-[-0.01em] text-red-300">
              Authentication Error
            </h1>
            <p className="text-[13px] text-[#EDEDED]">{errorStatus}</p>
            <p className="text-[12px] text-[#929292]">Redirecting to login...</p>
          </div>
        )}
      </div>
    </main>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#101010] px-4 text-[#EDEDED]">
          <div className="flex w-full max-w-sm flex-col items-center rounded-xl border border-[#262626] bg-[#151515] px-6 py-8 text-center">
            <Loader2
              className="h-7 w-7 animate-spin motion-reduce:animate-none text-[#299DE6]"
              aria-hidden="true"
            />
            <div className="mt-4 text-[13px] text-[#929292]">
              Loading authentication...
            </div>
          </div>
        </main>
      }
    >
      <CallbackContent />
    </Suspense>
  )
}
