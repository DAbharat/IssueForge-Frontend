"use client"

import type React from "react"
import { Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import AuthCardLayout, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AuthFormActions,
} from "./AuthCardLayout"

type LoginViewProps = {
  email: string
  password: string
  showPassword: boolean
  isSubmitting: boolean
  errorMessage: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onTogglePassword: () => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onGoogleSignIn?: () => void
}

export default function Login({
  email,
  password,
  showPassword,
  isSubmitting,
  errorMessage,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
  onGoogleSignIn,
}: LoginViewProps) {
  return (
    <AuthCardLayout
      variant="login"
      paneBadge="Sign in"
      paneTitle="Welcome back."
      paneSubtitle="Resume active issue triage, release milestones, and project workflows."
      title="Sign in to continue to your workspace."
      subtitle="Enter your workspace email and password below, or sign in with Google."
      errorMessage={errorMessage}
      footerPrompt="New to IssueForge?"
      footerLinkLabel="Create an account"
      footerLinkHref="/register"
    >
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="login-email" className={AUTH_LABEL_CLASS}>
            Email address
          </Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            required
            className={cn(AUTH_INPUT_CLASS, "h-11")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="login-password" className={AUTH_LABEL_CLASS}>
            Password
          </Label>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
              required
              className={cn(AUTH_INPUT_CLASS, "h-11 pr-11")}
            />
            <button
              type="button"
              onClick={onTogglePassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/30"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AuthFormActions
          googleLabel="Continue with Google"
          submitLabel="Sign in"
          submittingLabel="Signing in..."
          isSubmitting={isSubmitting}
          onGoogleClick={onGoogleSignIn}
          className="pt-4"
          buttonClassName="h-11"
        />
      </form>
    </AuthCardLayout>
  )
}
