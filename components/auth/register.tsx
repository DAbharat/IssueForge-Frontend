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

type RegisterViewProps = {
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
  showPassword: boolean
  acceptedTerms?: boolean
  isSubmitting: boolean
  errorMessage: string
  onFirstNameChange: (value: string) => void
  onLastNameChange: (value: string) => void
  onUsernameChange: (value: string) => void
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onTogglePassword: () => void
  onAcceptedTermsChange?: (checked: boolean) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onGoogleSignUp?: () => void
}

export default function Register({
  firstName,
  lastName,
  username,
  email,
  password,
  showPassword,
  acceptedTerms = false,
  isSubmitting,
  errorMessage,
  onFirstNameChange,
  onLastNameChange,
  onUsernameChange,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onAcceptedTermsChange,
  onSubmit,
  onGoogleSignUp,
}: RegisterViewProps) {
  return (
    <AuthCardLayout
      variant="register"
      paneBadge="Create account"
      paneTitle="Join IssueForge."
      paneSubtitle="Built for engineering teams tracking issues, cycles, and delivery velocity."
      title="Create your account."
      subtitle="Set up your personal workspace profile to start organizing projects."
      errorMessage={errorMessage}
      footerPrompt="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/login"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="register-first-name" className={AUTH_LABEL_CLASS}>
              First name
            </Label>
            <Input
              id="register-first-name"
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              value={firstName}
              onChange={(event) => onFirstNameChange(event.target.value)}
              required
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="register-last-name" className={AUTH_LABEL_CLASS}>
              Last name
            </Label>
            <Input
              id="register-last-name"
              type="text"
              autoComplete="family-name"
              placeholder="Last name"
              value={lastName}
              onChange={(event) => onLastNameChange(event.target.value)}
              required
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="register-username" className={AUTH_LABEL_CLASS}>
              Username
            </Label>
            <Input
              id="register-username"
              type="text"
              autoComplete="username"
              placeholder="Choose a username"
              value={username}
              onChange={(event) => onUsernameChange(event.target.value)}
              required
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="register-email" className={AUTH_LABEL_CLASS}>
              Email address
            </Label>
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder="you@domain.com"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
              required
              className={AUTH_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="register-password" className={AUTH_LABEL_CLASS}>
              Password
            </Label>
            <span className="text-[12px] text-[#929292]">
              Minimum 8 characters
            </span>
          </div>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
              required
              minLength={8}
              className={cn(AUTH_INPUT_CLASS, "pr-11")}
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

        {onAcceptedTermsChange && (
          <div className="flex items-start gap-2.5">
            <input
              id="register-terms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => onAcceptedTermsChange(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border border-[#262626] bg-[#151515] accent-[#299DE6]"
            />
            <label
              htmlFor="register-terms"
              className="cursor-pointer text-[13px] leading-snug text-[#929292]"
            >
              I agree to create an IssueForge workspace account for team issue tracking and collaboration.
            </label>
          </div>
        )}

        <AuthFormActions
          googleLabel="Sign up with Google"
          submitLabel="Create account"
          submittingLabel="Creating account..."
          isSubmitting={isSubmitting}
          onGoogleClick={onGoogleSignUp}
        />
      </form>
    </AuthCardLayout>
  )
}
