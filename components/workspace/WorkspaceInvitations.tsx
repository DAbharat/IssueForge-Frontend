"use client"

import React, { useMemo, useState } from "react"
import { Check, ChevronDown, Clock, Search, UserCheck, UserX, X } from "lucide-react"

import ProfileCard, { type ProfileCardUser } from "@/components/profile/ProfileCard"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { type WorkspaceInvitation } from "@/services/invitations.service"
import { type WorkspaceMember } from "@/services/workspaceMembers.service"
import { useDebounce } from "@/hooks/use-debounce"

type PendingCancel = {
  invitationId: string | number
  user?: ProfileCardUser
}

export type InvitationTabFilter = "pending" | "accepted" | "rejected"

type WorkspaceInvitationsProps = {
  workspaceId: string | number | null
  isAdmin?: boolean
  currentUserId?: string | number
  currentUsername?: string
  pendingInvitations: WorkspaceInvitation[]
  acceptedMembers: WorkspaceMember[]
  rejectedInvitations: WorkspaceInvitation[]
  isLoading?: boolean
  cancellingId?: string | number | null
  invitingId?: string | number | null
  onCancelInvite: (
    invitationId: string | number,
    user?: ProfileCardUser
  ) => Promise<boolean | void>
  onReInvite: (userId: string | number) => Promise<boolean | void>
}

export default function WorkspaceInvitations({
  isAdmin = false,
  currentUserId,
  currentUsername,
  pendingInvitations,
  acceptedMembers,
  rejectedInvitations,
  isLoading = false,
  cancellingId = null,
  invitingId = null,
  onCancelInvite,
  onReInvite,
}: WorkspaceInvitationsProps) {
  const [filter, setFilter] = useState<InvitationTabFilter>("pending")
  const [searchQuery, setSearchQuery] = useState("")
  const debouncedQuery = useDebounce(searchQuery, 300)
  const [pendingCancel, setPendingCancel] = useState<PendingCancel | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  async function handleConfirmCancel() {
    if (!pendingCancel) return
    setIsConfirming(true)
    try {
      await onCancelInvite(pendingCancel.invitationId, pendingCancel.user)
    } catch {
      // toast is dispatched by useWorkspaceInvitations hook
    } finally {
      setIsConfirming(false)
      setPendingCancel(null)
    }
  }

  const query = debouncedQuery.trim().toLowerCase()

  const filteredPending = useMemo(() => {
    if (!query) return pendingInvitations
    return pendingInvitations.filter((inv) => {
      const name = (inv.fullname || "").toLowerCase()
      const username = (inv.username || "").toLowerCase()
      return name.includes(query) || username.includes(query)
    })
  }, [pendingInvitations, query])

  const acceptedInvitedMembers = useMemo(() => {
    return acceptedMembers.filter((m) => {
      const memberId = m.user_id ?? m.id
      if (
        currentUserId !== undefined &&
        memberId !== undefined &&
        String(memberId) === String(currentUserId)
      ) {
        return false
      }
      if (
        currentUsername &&
        m.username &&
        m.username.toLowerCase() === currentUsername.toLowerCase()
      ) {
        return false
      }
      return true
    })
  }, [acceptedMembers, currentUserId, currentUsername])

  const filteredAccepted = useMemo(() => {
    if (!query) return acceptedInvitedMembers
    return acceptedInvitedMembers.filter((m) => {
      const name = (m.fullname || "").toLowerCase()
      const username = (m.username || "").toLowerCase()
      return name.includes(query) || username.includes(query)
    })
  }, [acceptedInvitedMembers, query])

  const filteredRejected = useMemo(() => {
    if (!query) return rejectedInvitations
    return rejectedInvitations.filter((inv) => {
      const name = (inv.fullname || "").toLowerCase()
      const username = (inv.username || "").toLowerCase()
      return name.includes(query) || username.includes(query)
    })
  }, [rejectedInvitations, query])

  const currentCount =
    filter === "pending"
      ? filteredPending.length
      : filter === "accepted"
        ? filteredAccepted.length
        : filteredRejected.length

  const filterLabels: Record<InvitationTabFilter, string> = {
    pending: "Pending",
    accepted: "Accepted",
    rejected: "Rejected",
  }

  const totalCount =
    pendingInvitations.length +
    acceptedInvitedMembers.length +
    rejectedInvitations.length

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D]">
        <div className="flex flex-col gap-2 border-b border-[#1E1E24] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
              Invitations
            </h2>
            <p className="mt-0.5 text-[13px] text-[#A1A1AA]">
              Manage invitations sent to prospective and current workspace collaborators.
            </p>
          </div>

          <span className="inline-flex w-fit items-center rounded-md border border-[#1E1E24] bg-[#141418] px-2.5 py-1 font-mono text-xs tabular-nums text-[#A1A1AA]">
            Total: <strong className="ml-1 font-medium text-[#F4F4F5]">{totalCount}</strong>
          </span>
        </div>

        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E98]"
            />
            <input
              type="text"
              aria-label={`Search ${filterLabels[filter].toLowerCase()} invitations`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${filterLabels[filter].toLowerCase()} invitations...`}
              className="h-10 w-full rounded-lg border border-[#5E5E68] bg-[#141418] pl-9 pr-8 text-[13px] text-[#F4F4F5] placeholder:text-[#8E8E98] transition-colors focus-visible:border-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 sm:h-9"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear invitation search"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#1E1E24] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Filter invitations by status"
                className="flex h-10 w-full items-center justify-between gap-2.5 rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-[13px] font-medium text-[#F4F4F5] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:h-9 sm:w-auto"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#A1A1AA]">Status:</span>
                  <span>{filterLabels[filter]}</span>
                  <span className="rounded bg-[#1F1F26] px-1.5 py-0.5 font-mono text-[11px] leading-none tabular-nums text-[#D4D4D8]">
                    {currentCount}
                  </span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="min-w-[180px] rounded-xl border border-[#24242A] bg-[#0B0B0D] p-1 text-[#F4F4F5] shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
              >
                <DropdownMenuItem
                  onClick={() => setFilter("pending")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-[#141418] focus:bg-[#141418]"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>Pending</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                      {pendingInvitations.length}
                    </span>
                    {filter === "pending" && (
                      <Check className="h-3.5 w-3.5 text-[#DDE1E5]" aria-hidden="true" />
                    )}
                  </div>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setFilter("accepted")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-[#141418] focus:bg-[#141418]"
                >
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Accepted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                      {acceptedInvitedMembers.length}
                    </span>
                    {filter === "accepted" && (
                      <Check className="h-3.5 w-3.5 text-[#DDE1E5]" aria-hidden="true" />
                    )}
                  </div>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setFilter("rejected")}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-[#141418] focus:bg-[#141418]"
                >
                  <div className="flex items-center gap-2">
                    <UserX className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span>Rejected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                      {rejectedInvitations.length}
                    </span>
                    {filter === "rejected" && (
                      <Check className="h-3.5 w-3.5 text-[#DDE1E5]" aria-hidden="true" />
                    )}
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#1E1E24] bg-[#0B0B0D] py-14 text-center">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#1E1E24] border-t-[#DDE1E5]" />
          <p className="mt-3 text-xs text-[#A1A1AA]">
            Loading workspace invitations...
          </p>
        </div>
      ) : filter === "pending" ? (
        filteredPending.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#1E1E24] bg-[#0B0B0D] px-5 py-14 text-center">
            <Clock className="h-7 w-7 text-[#5E5E68]" aria-hidden="true" />
            <h3 className="mt-3 text-[14px] font-medium text-[#F4F4F5]">
              No pending invitations
            </h3>
            <p className="mt-1 max-w-sm text-[13px] text-[#A1A1AA]">
              Invitations you send to new members will appear here until they accept or decline.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredPending.map((inv) => (
              <ProfileCard
                key={inv.id}
                user={{
                  id: inv.invited_user_id ?? inv.id,
                  fullname: inv.fullname || inv.username || "Invited User",
                  username: inv.username,
                  created_at: inv.created_at,
                }}
                isAdmin={isAdmin}
                currentUserId={currentUserId}
                isPendingInvite={true}
                onCancelInvite={() =>
                  setPendingCancel({
                    invitationId: inv.id,
                    user: {
                      id: inv.invited_user_id,
                      fullname: inv.fullname,
                      username: inv.username,
                      created_at: inv.created_at,
                    },
                  })
                }
                isCancelling={cancellingId === inv.id}
                cancelTooltipLabel="Cancel invitation"
                badge={
                  <span className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-950/30 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                    Pending
                  </span>
                }
              />
            ))}
          </div>
        )
      ) : filter === "accepted" ? (
        filteredAccepted.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#1E1E24] bg-[#0B0B0D] px-5 py-14 text-center">
            <UserCheck className="h-7 w-7 text-[#5E5E68]" aria-hidden="true" />
            <h3 className="mt-3 text-[14px] font-medium text-[#F4F4F5]">
              No accepted invitations
            </h3>
            <p className="mt-1 max-w-sm text-[13px] text-[#A1A1AA]">
              When invited users accept their invitation, their profile cards will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredAccepted.map((member) => (
              <ProfileCard
                key={member.id ?? member.user_id}
                user={{
                  id: member.user_id ?? member.id,
                  fullname: member.fullname || member.username || "Member",
                  username: member.username,
                  created_at: member.joined_at || member.created_at,
                }}
                isAdmin={isAdmin}
                isAlreadyMember={true}
                currentUserId={currentUserId}
                badge={
                  <span className="inline-flex items-center rounded-md border border-emerald-500/30 bg-emerald-950/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                    Accepted
                  </span>
                }
              />
            ))}
          </div>
        )
      ) : filteredRejected.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#1E1E24] bg-[#0B0B0D] px-5 py-14 text-center">
          <UserX className="h-7 w-7 text-[#5E5E68]" aria-hidden="true" />
          <h3 className="mt-3 text-[14px] font-medium text-[#F4F4F5]">
            No rejected invitations
          </h3>
          <p className="mt-1 max-w-sm text-[13px] text-[#A1A1AA]">
            Invitations that were cancelled or declined will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredRejected.map((inv) => (
            <ProfileCard
              key={inv.id}
              user={{
                id: inv.invited_user_id ?? inv.id,
                fullname: inv.fullname || inv.username || "User",
                username: inv.username,
                created_at: inv.created_at,
              }}
              isAdmin={isAdmin}
              currentUserId={currentUserId}
              isAlreadyMember={false}
              onInvite={async () => {
                const uid = inv.invited_user_id ?? inv.id
                if (uid !== undefined) {
                  try {
                    await onReInvite(uid)
                  } catch {
                    // toast handled by useWorkspaceInvitations
                  }
                }
              }}
              isInviting={invitingId === (inv.invited_user_id ?? inv.id)}
              tooltipLabel="Re-send invitation"
              badge={
                <span className="inline-flex items-center rounded-md border border-red-500/30 bg-red-950/30 px-2 py-0.5 text-[11px] font-medium text-red-300">
                  Rejected
                </span>
              }
            />
          ))}
        </div>
      )}

      <AlertDialog
        open={pendingCancel !== null}
        onOpenChange={(open) => {
          if (!open && !isConfirming) setPendingCancel(null)
        }}
      >
        <AlertDialogContent className="rounded-xl border border-[#24242A] bg-[#0B0B0D] text-[#F4F4F5] shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[15px] font-medium text-[#F4F4F5]">
              Cancel invitation?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-[#A1A1AA]">
              {pendingCancel?.user?.fullname || pendingCancel?.user?.username ? (
                <>
                  Are you sure you want to cancel the invitation for{" "}
                  <span className="font-medium text-[#F4F4F5]">
                    {pendingCancel.user?.fullname || pendingCancel.user?.username}
                  </span>
                  ? They will no longer be able to join the workspace with this invitation.
                </>
              ) : (
                "Are you sure you want to cancel this invitation? The invitee will no longer be able to join the workspace with this invitation."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="border-t border-[#1E1E24] bg-[#08080A]">
            <AlertDialogCancel
              className="h-9 rounded-lg border border-[#5E5E68] bg-[#141418] text-xs font-medium text-[#E4E4E7] hover:bg-[#1B1B21] hover:text-[#F4F4F5] focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              disabled={isConfirming}
            >
              Keep invitation
            </AlertDialogCancel>
            <button
              type="button"
              disabled={isConfirming}
              onClick={handleConfirmCancel}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-red-500/40 bg-red-950/50 px-3.5 text-xs font-medium text-red-200 transition-colors hover:bg-red-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isConfirming ? "Cancelling..." : "Yes, cancel invitation"}
            </button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
