"use client"

import { Eye, EyeOff } from "lucide-react"

import AuthCardLayout, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_SUBMIT_CLASS,
} from "@/components/auth/AuthCardLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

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
      title="Welcome back"
      subtitle="Sign in to continue to your workspaces."
      googleLabel="Continue with Google"
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      onGoogleClick={onGoogleSignIn}
      footerPrompt="New to IssueForge?"
      footerLinkLabel="Create an account"
      footerLinkHref="/register"
    >
      <form className="space-y-3.5" onSubmit={onSubmit}>
        <div className="space-y-1">
          <Label htmlFor="email" className={AUTH_LABEL_CLASS}>
            Email address
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={isSubmitting}
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errorMessage)}
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="password" className={AUTH_LABEL_CLASS}>
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Enter your password"
              aria-invalid={Boolean(errorMessage)}
              className={`${AUTH_INPUT_CLASS} pr-11`}
            />

            <button
              type="button"
              onClick={onTogglePassword}
              disabled={isSubmitting}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-r-lg text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:opacity-50 sm:h-10 sm:w-10"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className={`${AUTH_SUBMIT_CLASS} mt-1`}
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </AuthCardLayout>
  )
}
