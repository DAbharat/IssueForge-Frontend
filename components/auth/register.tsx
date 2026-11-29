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

export default function RegisterView({
  firstName,
  lastName,
  username,
  email,
  password,
  showPassword,
  isSubmitting,
  errorMessage,
  onFirstNameChange,
  onLastNameChange,
  onUsernameChange,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
  onGoogleSignUp,
}: RegisterViewProps) {
  return (
    <AuthCardLayout
      title="Create an account"
      subtitle="Enter your details to set up your IssueForge account."
      googleLabel="Continue with Google"
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      onGoogleClick={onGoogleSignUp}
      footerPrompt="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/login"
    >
      <form className="space-y-3" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="first-name" className={AUTH_LABEL_CLASS}>
              First name
            </Label>
            <Input
              id="first-name"
              name="first-name"
              autoComplete="given-name"
              required
              disabled={isSubmitting}
              value={firstName}
              onChange={(e) => onFirstNameChange(e.target.value)}
              placeholder="First name"
              aria-invalid={Boolean(errorMessage)}
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="last-name" className={AUTH_LABEL_CLASS}>
              Last name
            </Label>
            <Input
              id="last-name"
              name="last-name"
              autoComplete="family-name"
              required
              disabled={isSubmitting}
              value={lastName}
              onChange={(e) => onLastNameChange(e.target.value)}
              placeholder="Last name"
              aria-invalid={Boolean(errorMessage)}
              className={AUTH_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="username" className={AUTH_LABEL_CLASS}>
              Username
            </Label>
            <Input
              id="username"
              name="username"
              autoComplete="username"
              required
              disabled={isSubmitting}
              value={username}
              onChange={(e) => onUsernameChange(e.target.value)}
              placeholder="username"
              aria-invalid={Boolean(errorMessage)}
              className={AUTH_INPUT_CLASS}
            />
          </div>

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
              autoComplete="new-password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Create a password"
              aria-describedby="password-requirements"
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
          <p
            id="password-requirements"
            className="text-[11.5px] leading-snug text-[#A1A1AA]"
          >
            8 to 72 chars with uppercase, lowercase, number, and symbol.
          </p>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className={`${AUTH_SUBMIT_CLASS} mt-1`}
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCardLayout>
  )
}
