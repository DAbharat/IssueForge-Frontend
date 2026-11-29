"use client"

import { AlertCircle, Check, Mail, X } from "lucide-react"
import type { WorkspaceInvitation } from "@/services/invitations.service"

type PendingWorkspaceInvitationsProps = {
  invitations: WorkspaceInvitation[]
  isLoading?: boolean
  updatingId?: string | number | null
  error?: string | null
  onAccept: (invitationId: string | number) => Promise<void>
  onDecline: (invitationId: string | number) => Promise<void>
}

export default function PendingWorkspaceInvitations({
  invitations,
  isLoading = false,
  updatingId = null,
  error,
  onAccept,
  onDecline,
}: PendingWorkspaceInvitationsProps) {
  async function handleAccept(invitationId: string | number) {
    try {
      await onAccept(invitationId)
    } catch {
      // toast is dispatched by usePendingInvitations
    }
  }

  async function handleDecline(invitationId: string | number) {
    try {
      await onDecline(invitationId)
    } catch {
      // toast is dispatched by usePendingInvitations
    }
  }

  return (
    <section className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D]">
      <div className="flex items-start gap-3 border-b border-[#1E1E24] px-5 py-4">
        <Mail
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA]"
        />
        <div>
          <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
            Workspace invitations
          </h2>
          <p className="mt-0.5 text-[13px] text-[#A1A1AA]">
            Review invitations to join other workspaces.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="px-5 py-8 text-center text-[13px] text-[#A1A1AA]">
          Loading invitations...
        </div>
      ) : error ? (
        <div
          role="alert"
          className="m-5 flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/30 px-3.5 py-2.5 text-[13px] text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : invitations.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <p className="text-[14px] font-medium text-[#F4F4F5]">
            No pending invitations
          </p>
          <p className="mt-1 text-[13px] text-[#A1A1AA]">
            Invitations from other workspace administrators will appear here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#1E1E24]">
          {invitations.map((invitation) => {
            const isUpdating =
              updatingId !== null &&
              String(updatingId) === String(invitation.id)
            const workspaceName =
              invitation.workspace_name ?? `Workspace #${invitation.workspace_id}`
            const inviter =
              invitation.inviter_fullname ??
              invitation.inviter_username ??
              invitation.invited_username

            return (
              <div
                key={invitation.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-[#F4F4F5]">
                    {workspaceName}
                  </p>
                  {inviter && (
                    <p className="mt-0.5 text-[12.5px] text-[#A1A1AA]">
                      Invited by {inviter}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => handleDecline(invitation.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#5E5E68] bg-[#141418] px-3 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-red-500/40 hover:bg-red-950/30 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:cursor-not-allowed disabled:opacity-40 sm:h-8"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Decline</span>
                  </button>
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => handleAccept(invitation.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#DDE1E5] px-3 text-xs font-medium text-[#09090B] transition-colors hover:bg-[#EAEEF2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] disabled:cursor-not-allowed disabled:opacity-40 sm:h-8"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Accept</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
