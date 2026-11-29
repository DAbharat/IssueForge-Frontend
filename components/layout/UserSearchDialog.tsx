"use client"

import React, { useEffect, useRef } from "react"
import { Search, UserCheck, UserPlus, Users, X } from "lucide-react"
import type { SearchUserResult } from "@/services/account.service"

type UserSearchDialogProps = {
  isOpen: boolean
  query: string
  results: SearchUserResult[]
  hasSearched: boolean
  isLoading: boolean
  error: string | null
  activeWorkspaceName?: string
  isAdmin: boolean
  currentUserId?: string | number
  workspaceMemberIds: Set<string>
  pendingInvitationsMap: Map<string, string | number>
  invitingUserId: string | number | null
  cancellingUserId: string | number | null
  onQueryChange: (value: string) => void
  onClear: () => void
  onSubmitSearch: () => void
  onClose: () => void
  onInvite: (userId: string | number, label?: string) => void
  onCancelInvite: (
    userId: string | number,
    invitationId: string | number,
    label?: string
  ) => void
}

function getInitials(fullname?: string, username?: string) {
  const source = (fullname || username || "U").trim()
  const parts = source.split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "U"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

function formatJoinedDate(dateInput?: string | Date) {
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

export function UserSearchDialog({
  isOpen,
  query,
  results,
  hasSearched,
  isLoading,
  error,
  activeWorkspaceName,
  isAdmin,
  currentUserId,
  workspaceMemberIds,
  pendingInvitationsMap,
  invitingUserId,
  cancellingUserId,
  onQueryChange,
  onClear,
  onSubmitSearch,
  onClose,
  onInvite,
  onCancelInvite,
}: UserSearchDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const timer = setTimeout(() => inputRef.current?.focus(), 40)

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscape)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault()
      if (query.trim()) {
        onSubmitSearch()
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-14 sm:pt-20"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-search-dialog-title"
        className="flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515] shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#262626] px-5 py-4">
          <div className="min-w-0">
            <h2
              id="user-search-dialog-title"
              className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]"
            >
              Search users
            </h2>
            <p className="mt-0.5 truncate text-[12.5px] text-[#929292]">
              {isAdmin && activeWorkspaceName
                ? `Find IssueForge accounts or invite members to ${activeWorkspaceName}.`
                : "Find people across IssueForge by name or username."}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close user search dialog"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-[#262626] px-5 py-3.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
              aria-hidden="true"
            />
            <label htmlFor="navbar-user-search-input" className="sr-only">
              Search users by name or username
            </label>
            <input
              id="navbar-user-search-input"
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Search by name or @username..."
              className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-9 text-[13.5px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => {
                  onClear()
                  inputRef.current?.focus()
                }}
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="max-h-[400px] min-h-[190px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#262626_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#262626]">
          {isLoading ? (
            <div aria-live="polite" className="divide-y divide-[#262626]">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="h-9 w-9 shrink-0 animate-pulse motion-reduce:animate-none rounded-full bg-[#202020]" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-3.5 w-36 animate-pulse motion-reduce:animate-none rounded bg-[#202020]" />
                      <div className="h-3 w-24 animate-pulse motion-reduce:animate-none rounded bg-[#202020]" />
                    </div>
                  </div>
                  <div className="h-8 w-16 shrink-0 animate-pulse motion-reduce:animate-none rounded-lg bg-[#202020]" />
                </div>
              ))}
              <span className="sr-only">Searching users...</span>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center px-6 py-12 text-center"
            >
              <p className="text-[13.5px] font-medium text-red-300">{error}</p>
              <button
                type="button"
                onClick={onSubmitSearch}
                className="mt-3 inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                Retry search
              </button>
            </div>
          ) : !hasSearched && results.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[#929292]">
                <Users className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[13.5px] font-medium text-[#EDEDED]">
                Find people on IssueForge
              </p>
              <p className="mt-1 max-w-sm text-[12.5px] text-[#929292]">
                Start typing a name or username to see matching accounts.
              </p>
            </div>
          ) : hasSearched && results.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[#929292]">
                <Search className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[13.5px] font-medium text-[#EDEDED]">
                No matching users
              </p>
              <p className="mt-1 max-w-sm text-[12.5px] text-[#929292]">
                No accounts found for &ldquo;
                <span className="text-[#EDEDED]">{query}</span>&rdquo;. Try a different name or username.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#262626]">
              {results.map((user) => {
                const userIdKey = String(user.id)
                const isMember = workspaceMemberIds.has(userIdKey)
                const isPending = pendingInvitationsMap.has(userIdKey)
                const invitationId = pendingInvitationsMap.get(userIdKey)
                const isSelf =
                  currentUserId !== undefined &&
                  userIdKey === String(currentUserId)

                const displayName =
                  user.fullname || user.username || "IssueForge User"
                const usernameClean = user.username
                  ? user.username.replace(/^@/, "")
                  : ""
                const joinedLabel = formatJoinedDate(user.created_at)
                const initials = getInitials(user.fullname, user.username)
                const isRowInviting = invitingUserId === user.id
                const isRowCancelling = cancellingUserId === user.id

                return (
                  <li
                    key={user.id}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-[#202020]"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-xs font-medium text-[#EDEDED]"
                      >
                        {initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                            {displayName}
                          </span>

                          {isSelf && (
                            <span className="inline-flex items-center rounded-md border border-[#262626] bg-[#101010] px-2 py-0.5 text-[11px] font-medium text-[#929292]">
                              You
                            </span>
                          )}

                          {!isSelf && isMember && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-[#262626] bg-[#101010] px-2 py-0.5 text-[11px] font-medium text-[#929292]">
                              <UserCheck className="h-3 w-3 text-[#299DE6]" aria-hidden="true" />
                              Member
                            </span>
                          )}

                          {!isSelf && !isMember && isPending && (
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#202020] px-2 py-0.5 text-[11px] font-medium text-[#EDEDED]">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[#299DE6]"
                              />
                              Pending
                            </span>
                          )}
                        </div>

                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12px] text-[#929292]">
                          {usernameClean && (
                            <span className="truncate">@{usernameClean}</span>
                          )}
                          {usernameClean && joinedLabel && (
                            <span aria-hidden="true" className="text-[#666666]">
                              &middot;
                            </span>
                          )}
                          {joinedLabel && (
                            <span className="truncate tabular-nums">
                              {joinedLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {isAdmin && !isSelf && !isMember && (
                      <div className="shrink-0">
                        {isPending && invitationId !== undefined ? (
                          <button
                            type="button"
                            disabled={isRowCancelling}
                            onClick={() =>
                              onCancelInvite(
                                user.id,
                                invitationId,
                                user.fullname || user.username
                              )
                            }
                            aria-label={`Cancel invitation for ${displayName}`}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#929292] transition-colors hover:border-red-500/40 hover:bg-red-950/30 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isRowCancelling ? (
                              <span
                                aria-hidden="true"
                                className="h-3 w-3 animate-spin motion-reduce:animate-none rounded-full border-2 border-[#262626] border-t-red-300"
                              />
                            ) : (
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{isRowCancelling ? "Cancelling..." : "Cancel"}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isRowInviting}
                            onClick={() =>
                              onInvite(user.id, user.fullname || user.username)
                            }
                            aria-label={`Invite ${displayName}`}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isRowInviting ? (
                              <span
                                aria-hidden="true"
                                className="h-3 w-3 animate-spin motion-reduce:animate-none rounded-full border-2 border-[#262626] border-t-[#299DE6]"
                              />
                            ) : (
                              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{isRowInviting ? "Inviting..." : "Invite"}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] px-5 py-3 text-[11.5px] text-[#929292]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-[#262626] bg-[#101010] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[#EDEDED]">
                Enter
              </kbd>
              <span>Search</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-[#262626] bg-[#101010] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[#EDEDED]">
                Esc
              </kbd>
              <span>Close</span>
            </span>
          </div>

          {hasSearched && !isLoading && !error && (
            <span className="font-mono text-[11.5px] tabular-nums text-[#929292]">
              {results.length} {results.length === 1 ? "result" : "results"}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

