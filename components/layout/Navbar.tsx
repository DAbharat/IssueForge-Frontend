"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { LogOut, PanelLeft, Search, User2, X } from "lucide-react"
import { useRouter } from "next/navigation"

import WorkspaceSwitcher, {
  type WorkspaceSwitcherItem,
} from "@/components/layout/WorkspaceSwitcher"
import ProfileCard from "@/components/profile/ProfileCard"
import { searchUsers, type SearchUserResult } from "@/services/account.service"
import { listWorkspaceMembers } from "@/services/workspaceMembers.service"
import {
  createWorkspaceInvitation,
  cancelInvitation,
  listPendingWorkspaceInvitationsForWorkspace,
} from "@/services/invitations.service"
import { NotificationPopover } from "@/components/notifications/NotificationPopover"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useWorkspaceSwitcher } from "@/hooks/use-workspace-switcher"
import { useDebounce } from "@/hooks/use-debounce"
import { useAuth } from "@/hooks/use-auth"
import { toast } from "@/components/ui/toast"

type NavbarProps = {
  workspaceName?: string
  workspaces?: WorkspaceSwitcherItem[]
  onWorkspaceSwitch?: (workspace: WorkspaceSwitcherItem) => void
  onCreateWorkspace?: () => void
  userName?: string
  isMobile?: boolean
  onMobileSidebarToggle?: () => void
}

export default function Navbar({
  workspaceName,
  workspaces = [],
  onWorkspaceSwitch,
  onCreateWorkspace,
  userName = "User",
  isMobile = false,
  onMobileSidebarToggle,
}: NavbarProps) {
  const router = useRouter()
  const { activeWorkspace, profile } = useWorkspaceSwitcher()
  const { logout } = useAuth()

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleConfirmLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
      toast.success("Logged out", "You have been logged out successfully.")
      setIsLogoutDialogOpen(false)
      router.push("/")
      router.refresh()
    } catch (error) {
      toast.error(
        "Logout failed",
        error instanceof Error ? error.message : "Failed to log out."
      )
    } finally {
      setIsLoggingOut(false)
    }
  }

  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const debouncedQuery = useDebounce(searchQuery, 350)
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<SearchUserResult[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [workspaceMemberIds, setWorkspaceMemberIds] = useState<Set<string>>(
    new Set()
  )
  const [pendingInvitationsMap, setPendingInvitationsMap] = useState<
    Map<string, string | number>
  >(new Map())
  const [invitingUserId, setInvitingUserId] = useState<string | number | null>(
    null
  )
  const [cancellingUserId, setCancellingUserId] = useState<
    string | number | null
  >(null)

  const searchInputRef = useRef<HTMLInputElement>(null)
  const lastExecutedQueryRef = useRef<string>("")
  const searchAbortRef = useRef<AbortController | null>(null)

  const activeWorkspaceId = activeWorkspace?.id
  const activeWorkspaceRole = activeWorkspace?.role

  const isAdmin = Boolean(
    activeWorkspaceRole &&
      ["admin", "owner"].includes(activeWorkspaceRole.toLowerCase())
  )

  const closeSearchModal = useCallback(() => {
    if (searchAbortRef.current) {
      searchAbortRef.current.abort()
      searchAbortRef.current = null
    }
    setIsSearchOpen(false)
    setSearchQuery("")
    setResults([])
    setHasSearched(false)
    setIsLoading(false)
    lastExecutedQueryRef.current = ""
  }, [])

  useEffect(() => {
    if (!isSearchOpen || !activeWorkspaceId) return

    let cancelled = false
    async function loadMembersAndInvitations() {
      try {
        const [members, pending] = await Promise.all([
          listWorkspaceMembers(activeWorkspaceId!).catch(() => []),
          listPendingWorkspaceInvitationsForWorkspace(activeWorkspaceId!).catch(
            () => []
          ),
        ])

        if (!cancelled) {
          if (Array.isArray(members)) {
            setWorkspaceMemberIds(
              new Set(members.map((m) => String(m.user_id ?? m.id)))
            )
          }

          if (Array.isArray(pending)) {
            const pMap = new Map<string, string | number>()
            pending.forEach((p) => {
              const uid = p.invited_user_id
              if (uid !== undefined && uid !== null) {
                pMap.set(String(uid), p.id)
              }
            })
            setPendingInvitationsMap(pMap)
          }
        }
      } catch {
        // Ignore member list errors
      }
    }

    loadMembersAndInvitations()
    return () => {
      cancelled = true
    }
  }, [isSearchOpen, activeWorkspaceId])

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 60)
      return () => clearTimeout(timer)
    }
  }, [isSearchOpen])

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (isSearchOpen) {
          closeSearchModal()
        } else {
          setIsSearchOpen(true)
        }
      }
    }

    window.addEventListener("keydown", handleGlobalKeyDown)
    return () => window.removeEventListener("keydown", handleGlobalKeyDown)
  }, [isSearchOpen, closeSearchModal])

  useEffect(() => {
    if (!isSearchOpen && searchAbortRef.current) {
      searchAbortRef.current.abort()
      searchAbortRef.current = null
    }
  }, [isSearchOpen])

  const executeSearch = useCallback(async (query: string) => {
    const trimmed = query.trim()
    if (!trimmed) {
      if (searchAbortRef.current) {
        searchAbortRef.current.abort()
        searchAbortRef.current = null
      }
      setResults([])
      setHasSearched(false)
      setIsLoading(false)
      lastExecutedQueryRef.current = ""
      return
    }

    if (searchAbortRef.current) {
      searchAbortRef.current.abort()
    }
    const controller = new AbortController()
    searchAbortRef.current = controller

    lastExecutedQueryRef.current = trimmed
    setIsLoading(true)
    setHasSearched(true)

    try {
      const users = await searchUsers(trimmed, controller.signal)
      if (!controller.signal.aborted) {
        setResults(Array.isArray(users) ? users : [])
      }
    } catch {
      if (!controller.signal.aborted) {
        setResults([])
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    if (!isSearchOpen) return
    const trimmed = debouncedQuery.trim()
    if (!trimmed || trimmed === lastExecutedQueryRef.current) return
    executeSearch(trimmed)
  }, [debouncedQuery, isSearchOpen, executeSearch])

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const trimmed = searchQuery.trim()
      if (trimmed) {
        executeSearch(trimmed)
      }
    } else if (e.key === "Escape") {
      e.preventDefault()
      closeSearchModal()
    }
  }

  const handleSendInvite = async (
    userId: string | number,
    userLabel?: string
  ) => {
    if (!activeWorkspace?.id) return

    setInvitingUserId(userId)

    try {
      const newInvite = await createWorkspaceInvitation(activeWorkspace.id, {
        user_id: userId,
      })
      setPendingInvitationsMap((prev) => {
        const next = new Map(prev)
        next.set(String(userId), newInvite.id)
        return next
      })
      toast.success(
        "Invitation sent",
        userLabel
          ? `Invitation request sent to ${userLabel}.`
          : "Workspace invitation sent successfully."
      )
    } catch (err) {
      toast.error(
        "Failed to send invitation",
        err instanceof Error
          ? err.message
          : "An error occurred while sending the invitation."
      )
    } finally {
      setInvitingUserId(null)
    }
  }

  const handleCancelInvite = async (
    userId: string | number,
    invitationId: string | number,
    userLabel?: string
  ) => {
    setCancellingUserId(userId)

    try {
      await cancelInvitation(invitationId)
      setPendingInvitationsMap((prev) => {
        const next = new Map(prev)
        next.delete(String(userId))
        return next
      })
      toast.info(
        "Invitation cancelled",
        userLabel
          ? `Invitation for ${userLabel} has been cancelled.`
          : "The invitation has been cancelled."
      )
    } catch (err) {
      toast.error(
        "Failed to cancel invitation",
        err instanceof Error
          ? err.message
          : "An error occurred while cancelling the invitation."
      )
    } finally {
      setCancellingUserId(null)
    }
  }

  return (
    <>
      <header className="grid h-14 shrink-0 grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-[#1E1E24] bg-[#000000] px-4 text-[#F4F4F5] sm:grid-cols-[1fr_minmax(240px,420px)_1fr] md:px-6">
        <div className="flex min-w-0 items-center gap-2 justify-self-start">
          {isMobile && (
            <>
              <button
                type="button"
                aria-label="Open navigation"
                onClick={onMobileSidebarToggle}
                className="-ml-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              >
                <PanelLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="shrink-0 text-[14px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
                IssueForge
              </span>
              <span aria-hidden="true" className="shrink-0 text-[#3F3F46]">
                /
              </span>
            </>
          )}

          {onWorkspaceSwitch ? (
            <div className={!isMobile ? "-ml-2.5" : undefined}>
              <WorkspaceSwitcher
                currentWorkspaceName={workspaceName || ""}
                workspaces={workspaces}
                onSwitch={onWorkspaceSwitch}
                onCreateWorkspace={onCreateWorkspace}
              />
            </div>
          ) : workspaceName ? (
            <span className="truncate text-[13.5px] font-medium text-[#A1A1AA]">
              {workspaceName}
            </span>
          ) : null}
        </div>

        <div className="flex w-full justify-end sm:justify-center">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search users"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#24242A] bg-[#0B0B0D] text-[#A1A1AA] transition-colors hover:border-[#3A3A44] hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:w-full sm:justify-between sm:px-3"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Search
                className="h-3.5 w-3.5 shrink-0 text-[#8E8E98]"
                aria-hidden="true"
              />
              <span className="hidden truncate text-[13px] sm:inline">
                Search users...
              </span>
            </span>
            <kbd className="hidden items-center gap-0.5 rounded border border-[#24242A] bg-[#141418] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[#A1A1AA] sm:inline-flex">
              Ctrl K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-1.5 justify-self-end">
          <NotificationPopover />

          <DropdownMenu
            open={isProfileMenuOpen}
            onOpenChange={setIsProfileMenuOpen}
          >
            <DropdownMenuTrigger
              aria-label="Account menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
            >
              <User2 className="h-4 w-4" aria-hidden="true" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-52 rounded-xl border border-[#24242A] bg-[#0B0B0D] p-1 text-[#F4F4F5] shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
            >
              {(profile?.fullname || profile?.username) && (
                <div className="mb-1 border-b border-[#1E1E24] px-2.5 py-2">
                  <p className="truncate text-[13px] font-medium text-[#F4F4F5]">
                    {profile.fullname || profile.username || userName}
                  </p>
                  {profile.email && (
                    <p className="truncate text-[11.5px] text-[#A1A1AA]">
                      {profile.email}
                    </p>
                  )}
                </div>
              )}

              <DropdownMenuItem
                onClick={() => {
                  setIsProfileMenuOpen(false)
                  router.push("/profile")
                }}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-[#D4D4D8] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus:bg-[#141418] focus:text-[#F4F4F5]"
              >
                <User2 className="h-4 w-4 text-[#8E8E98]" aria-hidden="true" />
                <span>Profile</span>
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => {
                  setIsProfileMenuOpen(false)
                  setIsLogoutDialogOpen(true)
                }}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-red-300 transition-colors hover:bg-red-950/40 hover:text-red-200 focus:bg-red-950/40 focus:text-red-200"
              >
                <LogOut className="h-4 w-4 text-red-300" aria-hidden="true" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-20"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSearchModal()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search users"
            className="flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#24242A] bg-[#0B0B0D] shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center border-b border-[#1E1E24] bg-[#08080A] px-4 py-3">
              <Search
                className="h-4 w-4 shrink-0 text-[#8E8E98]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                aria-label="Search users by name or username"
                value={searchQuery}
                onChange={(e) => {
                  const next = e.target.value
                  setSearchQuery(next)
                  if (!next.trim()) {
                    if (searchAbortRef.current) {
                      searchAbortRef.current.abort()
                      searchAbortRef.current = null
                    }
                    setResults([])
                    setHasSearched(false)
                    setIsLoading(false)
                    lastExecutedQueryRef.current = ""
                  }
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search users by name or username..."
                className="ml-3 flex-1 bg-transparent text-[13.5px] text-[#F4F4F5] placeholder:text-[#8E8E98] focus:outline-none"
              />

              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => {
                    if (searchAbortRef.current) {
                      searchAbortRef.current.abort()
                      searchAbortRef.current = null
                    }
                    setSearchQuery("")
                    setResults([])
                    setHasSearched(false)
                    setIsLoading(false)
                    lastExecutedQueryRef.current = ""
                    searchInputRef.current?.focus()
                  }}
                  className="mr-2 flex h-7 w-7 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                aria-label="Close search dialog"
                onClick={closeSearchModal}
                className="flex h-7 items-center justify-center rounded-md border border-[#24242A] bg-[#141418] px-2 text-[11px] font-medium text-[#A1A1AA] transition-colors hover:border-[#3A3A44] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[460px] min-h-[160px] space-y-2.5 overflow-y-auto p-3.5 [scrollbar-width:thin] [scrollbar-color:#3F3F46_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#3F3F46]">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#1E1E24] border-t-[#DDE1E5]" />
                  <p className="mt-3 text-xs text-[#A1A1AA]">
                    Searching users...
                  </p>
                </div>
              ) : !hasSearched && results.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Search
                    className="h-6 w-6 text-[#5E5E68]"
                    aria-hidden="true"
                  />
                  <p className="mt-2.5 text-xs text-[#A1A1AA]">
                    Type a name or username to search users across IssueForge.
                  </p>
                </div>
              ) : hasSearched && results.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#A1A1AA]">
                  No users found matching &ldquo;
                  <span className="text-[#F4F4F5]">{searchQuery}</span>&rdquo;.
                </div>
              ) : (
                results.map((user) => {
                  const isMember = workspaceMemberIds.has(String(user.id))
                  const isPending = pendingInvitationsMap.has(String(user.id))
                  const invitationId = pendingInvitationsMap.get(String(user.id))
                  const isSelf =
                    profile?.id !== undefined &&
                    String(user.id) === String(profile.id)

                  return (
                    <ProfileCard
                      key={user.id}
                      user={{
                        id: user.id,
                        fullname: user.fullname,
                        username: user.username,
                        created_at: user.created_at,
                      }}
                      isAdmin={isAdmin}
                      currentUserRole={activeWorkspace?.role}
                      isAlreadyMember={isMember}
                      isInWorkspace={isMember}
                      isCurrentUser={isSelf}
                      isPendingInvite={isPending}
                      onInvite={() =>
                        handleSendInvite(
                          user.id,
                          user.fullname || user.username
                        )
                      }
                      onCancelInvite={() => {
                        if (invitationId !== undefined) {
                          handleCancelInvite(
                            user.id,
                            invitationId,
                            user.fullname || user.username
                          )
                        }
                      }}
                      isInviting={invitingUserId === user.id}
                      isCancelling={cancellingUserId === user.id}
                    />
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#1E1E24] bg-[#08080A] px-4 py-2.5 text-[11px] text-[#A1A1AA]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-[#24242A] bg-[#141418] px-1.5 py-0.5 text-[10px] text-[#D4D4D8]">
                    ↵
                  </kbd>{" "}
                  to search
                </span>
                <span>
                  <kbd className="rounded border border-[#24242A] bg-[#141418] px-1.5 py-0.5 text-[10px] text-[#D4D4D8]">
                    ESC
                  </kbd>{" "}
                  to close
                </span>
              </div>

              {results.length > 0 && (
                <span>
                  {results.length} {results.length === 1 ? "result" : "results"}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      <AlertDialog
        open={isLogoutDialogOpen}
        onOpenChange={setIsLogoutDialogOpen}
      >
        <AlertDialogContent className="max-w-sm rounded-xl border border-[#24242A] bg-[#0B0B0D] p-5 text-[#F4F4F5] shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
          <AlertDialogHeader className="space-y-2 text-left">
            <AlertDialogTitle className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
              Log out of IssueForge?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] leading-relaxed text-[#A1A1AA]">
              You will need to sign in again to access your account and workspaces.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-5 flex flex-row items-center justify-end gap-2 border-t border-[#1E1E24] pt-3">
            <AlertDialogCancel
              disabled={isLoggingOut}
              className="h-9 rounded-lg border border-[#5E5E68] bg-[#141418] px-3.5 text-[13px] font-medium text-[#E4E4E7] transition-colors hover:bg-[#1B1B21] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmLogout}
              disabled={isLoggingOut}
              className="h-9 rounded-lg border border-red-500/40 bg-red-950/50 px-3.5 text-[13px] font-medium text-red-200 transition-colors hover:bg-red-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:opacity-50"
            >
              {isLoggingOut ? "Logging out..." : "Log out"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
