"use client"

import { MoreHorizontal, UserPlus } from "lucide-react"

export type WorkspaceMember = {
  id: string | number
  fullname: string
  username?: string
  initials: string
  role?: string
  status?: string
  isCurrentUser?: boolean
}

type WorkspaceMembersCardProps = {
  members: WorkspaceMember[]
  totalMembers?: number
  onActionClick?: (member: WorkspaceMember) => void
  onManageClick?: () => void
}

export default function WorkspaceMembersCard({
  members,
  totalMembers,
  onActionClick,
  onManageClick,
}: WorkspaceMembersCardProps) {
  return (
    <section className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515] text-[#EDEDED]">
      <div className="flex items-center justify-between border-b border-[#262626] px-6 py-5">
        <div>
          <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            Workspace Members
          </h2>
          <p className="mt-1 text-[13px] text-[#929292]">
            Active members and roles.
          </p>
        </div>
        {totalMembers !== undefined && (
          <span className="inline-flex h-6 shrink-0 items-center rounded-md border border-[#262626] bg-[#202020] px-2 font-mono text-xs tabular-nums text-[#EDEDED]">
            {totalMembers}
          </span>
        )}
      </div>

      {members.length === 0 ? (
        <div className="flex flex-1 items-center justify-center px-6 py-10 text-center text-[13px] text-[#929292]">
          No members in this workspace yet.
        </div>
      ) : (
        <ul className="flex flex-1 flex-col divide-y divide-[#262626]">
          {members.map((member) => {
            const isPrivileged =
              member.role?.toLowerCase() === "admin" ||
              member.role?.toLowerCase() === "owner"
            const isActive = member.status?.toLowerCase() === "active"
            const username = member.username
              ? member.username.startsWith("@")
                ? member.username
                : `@${member.username}`
              : ""

            return (
              <li
                key={member.id}
                className="flex items-center justify-between gap-3 px-6 py-3.5 transition-colors hover:bg-[#202020]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[11px] font-medium text-[#EDEDED]"
                  >
                    {member.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-baseline gap-1.5">
                      <span className="truncate text-[13px] font-medium text-[#EDEDED]">
                        {member.fullname}
                      </span>
                      {member.isCurrentUser && (
                        <span className="shrink-0 text-[11px] text-[#929292]">
                          (you)
                        </span>
                      )}
                    </div>
                    {username ? (
                      <p className="truncate text-[12px] text-[#929292]">
                        {username}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span
                    className={`text-[12px] font-medium capitalize ${
                      isPrivileged ? "text-[#299DE6]" : "text-[#929292]"
                    }`}
                  >
                    {member.role?.toLowerCase() || "member"}
                  </span>

                  {isActive && (
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#929292]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                      />
                      Active
                    </span>
                  )}

                  {onActionClick && !member.isCurrentUser && (
                    <button
                      type="button"
                      onClick={() => onActionClick(member)}
                      aria-label={`More options for ${member.fullname}`}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#262626] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                    >
                      <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {onManageClick && (
        <div className="mt-auto border-t border-[#262626] px-6 py-4">
          <button
            type="button"
            onClick={onManageClick}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#202020] text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
          >
            <UserPlus className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            <span>Manage members</span>
          </button>
        </div>
      )}
    </section>
  )
}
