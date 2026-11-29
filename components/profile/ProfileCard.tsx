"use client"

import React from "react"
import { UserPlus, X } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export type ProfileCardUser = {
  id?: string | number
  fullname?: string
  username?: string
  email?: string
  created_at?: string | Date
  createdAt?: string | Date
  avatar?: string
  initials?: string
  role?: string
}

export type ProfileCardProps = {
  /** User data object */
  user?: ProfileCardUser

  /** Direct user attributes */
  id?: string | number
  fullname?: string
  username?: string
  created_at?: string | Date
  createdAt?: string | Date
  avatar?: string
  initials?: string

  /** Whether the viewer has admin/owner rights in the active workspace */
  isAdmin?: boolean
  /** Active viewer's role in the workspace (e.g. "admin", "owner", "member") */
  currentUserRole?: string

  /** Whether the user is already a member of the active workspace */
  isAlreadyMember?: boolean
  isInWorkspace?: boolean

  /** Whether this card represents the currently logged-in user */
  isCurrentUser?: boolean
  currentUserId?: string | number

  /** Callback when the "Send invite" action is triggered */
  onInvite?: (user?: ProfileCardUser) => void
  onSendInvite?: (user?: ProfileCardUser) => void

  /** Loading state during invitation dispatch */
  isInviting?: boolean

  /** Custom tooltip text (defaults to "Send invite") */
  tooltipLabel?: string

  /** Whether there is a pending invitation sent to this user */
  isPendingInvite?: boolean

  /** Callback when "Cancel invite" action is triggered */
  onCancelInvite?: (user?: ProfileCardUser) => void

  /** Loading state during invitation cancellation */
  isCancelling?: boolean

  /** Custom tooltip text for cancellation (defaults to "Cancel invitation") */
  cancelTooltipLabel?: string

  /** Optional status badge component to display alongside user name */
  badge?: React.ReactNode

  /** Optional card click handler */
  onClick?: () => void

  className?: string
}

function getInitials(name?: string, fallback = "U") {
  if (!name) return fallback
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return fallback
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

function formatCreatedAt(dateInput?: string | Date) {
  if (!dateInput) return null
  try {
    const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput
    if (Number.isNaN(date.getTime())) return null
    return `Joined ${date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })}`
  } catch {
    return null
  }
}

export default function ProfileCard({
  user,
  id,
  fullname,
  username,
  created_at,
  createdAt,
  avatar,
  initials,
  isAdmin = false,
  currentUserRole,
  isAlreadyMember = false,
  isInWorkspace = false,
  isCurrentUser = false,
  currentUserId,
  onInvite,
  onSendInvite,
  isInviting = false,
  tooltipLabel = "Send invite",
  isPendingInvite = false,
  onCancelInvite,
  isCancelling = false,
  cancelTooltipLabel = "Cancel invitation",
  badge,
  onClick,
  className = "",
}: ProfileCardProps) {
  const resolvedId = user?.id ?? id
  const resolvedFullname = (user?.fullname ?? fullname ?? "User").trim()
  const rawUsername = user?.username ?? username ?? ""
  const resolvedUsername = rawUsername ? rawUsername.replace(/^@/, "") : ""
  const resolvedCreatedAt = user?.created_at ?? user?.createdAt ?? created_at ?? createdAt
  const resolvedAvatar = user?.avatar ?? avatar
  const resolvedInitials =
    user?.initials ??
    initials ??
    getInitials(resolvedFullname, resolvedUsername || "U")

  const formattedDate = formatCreatedAt(resolvedCreatedAt)

  const isViewerAdmin = Boolean(
    isAdmin ||
      (currentUserRole &&
        ["admin", "owner"].includes(currentUserRole.toLowerCase()))
  )

  const isMember = Boolean(isAlreadyMember || isInWorkspace)

  const isSelf = Boolean(
    isCurrentUser ||
      (currentUserId !== undefined &&
        resolvedId !== undefined &&
        String(resolvedId) === String(currentUserId))
  )

  const showCancelButton = isViewerAdmin && !isMember && !isSelf && Boolean(isPendingInvite)
  const showInviteButton = isViewerAdmin && !isMember && !isSelf && !isPendingInvite

  const handleInvite = (e: React.MouseEvent) => {
    e.stopPropagation()
    const payload = user ?? {
      id: resolvedId,
      fullname: resolvedFullname,
      username: resolvedUsername,
      created_at: resolvedCreatedAt,
    }
    onInvite?.(payload)
    onSendInvite?.(payload)
  }

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation()
    const payload = user ?? {
      id: resolvedId,
      fullname: resolvedFullname,
      username: resolvedUsername,
      created_at: resolvedCreatedAt,
    }
    onCancelInvite?.(payload)
  }

  return (
    <article
      onClick={onClick}
      className={[
        "group relative flex w-full items-center justify-between rounded-xl border border-[#262626] bg-[#151515] p-4 text-[#EDEDED] transition-colors hover:border-[#666666] hover:bg-[#202020]",
        onClick ? "cursor-pointer" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3.5 pr-3">
        {resolvedAvatar ? (
          <img
            src={resolvedAvatar}
            alt={resolvedFullname}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full border border-[#262626] object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-xs font-medium text-[#EDEDED] sm:text-sm"
          >
            {resolvedInitials}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-medium tracking-tight text-[#EDEDED]">
              {resolvedFullname}
            </p>
            {badge}
          </div>

          {resolvedUsername ? (
            <p className="truncate text-xs font-normal text-[#929292]">
              @{resolvedUsername}
            </p>
          ) : null}

          {formattedDate ? (
            <p className="truncate text-[11.5px] font-normal tabular-nums text-[#929292]">
              {formattedDate}
            </p>
          ) : null}
        </div>
      </div>

      {showCancelButton && (
        <div className="shrink-0">
          <TooltipProvider delay={150}>
            <Tooltip>
              <TooltipTrigger
                type="button"
                onClick={handleCancel}
                disabled={isCancelling}
                aria-label={cancelTooltipLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] text-[#929292] transition-colors hover:border-red-500/40 hover:bg-red-950/30 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCancelling ? (
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#262626] border-t-red-400"
                  />
                ) : (
                  <X className="h-4 w-4" aria-hidden="true" />
                )}
              </TooltipTrigger>
              <TooltipContent side="top">
                <span>{cancelTooltipLabel}</span>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}

      {showInviteButton && (
        <div className="shrink-0">
          <TooltipProvider delay={150}>
            <Tooltip>
              <TooltipTrigger
                type="button"
                onClick={handleInvite}
                disabled={isInviting}
                aria-label={tooltipLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] text-[#929292] transition-colors hover:border-[#299DE6] hover:text-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isInviting ? (
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#262626] border-t-[#299DE6]"
                  />
                ) : (
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                )}
              </TooltipTrigger>
              <TooltipContent side="top">
                <span>{tooltipLabel}</span>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}
    </article>
  )
}
