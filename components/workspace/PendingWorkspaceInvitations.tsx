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
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="flex items-start gap-3 border-b border-[#262626] px-6 py-5">
        <Mail
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#666666]"
        />
        <div>
          <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            Workspace invitations
          </h2>
          <p className="mt-1 text-[13px] text-[#929292]">
            Review invitations to join other workspaces.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="px-6 py-10 text-center text-[13px] text-[#929292]">
          Loading invitations...
        </div>
      ) : error ? (
        <div
          role="alert"
          className="m-6 flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/30 px-3.5 py-2.5 text-[13px] text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : invitations.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            No pending invitations
          </p>
          <p className="mt-1 text-[13px] text-[#929292]">
            Invitations from other workspace administrators will appear here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#262626]">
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
                className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-[#202020] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-[#EDEDED]">
                    {workspaceName}
                  </p>
                  {inviter && (
                    <p className="mt-0.5 text-[12.5px] text-[#929292]">
                      Invited by {inviter}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => handleDecline(invitation.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-red-500/40 hover:bg-red-950/30 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40 sm:h-8"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Decline</span>
                  </button>
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => handleAccept(invitation.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40 sm:h-8"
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
