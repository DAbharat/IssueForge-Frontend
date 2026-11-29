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
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D] text-[#F4F4F5]">
      <div className="flex items-center justify-between border-b border-[#1E1E24] px-5 py-3.5">
        <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
          Workspace Members
        </h2>
        {totalMembers !== undefined && (
          <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
            {totalMembers} {totalMembers === 1 ? "member" : "members"}
          </span>
        )}
      </div>

      {members.length === 0 ? (
        <div className="flex flex-1 items-center justify-center px-5 py-8 text-center text-[13px] text-[#A1A1AA]">
          No members in this workspace yet.
        </div>
      ) : (
        <ul className="flex flex-1 flex-col divide-y divide-[#1E1E24]">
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
                className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-[#141418]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#24242A] bg-[#141418] text-[11px] font-medium text-[#D4D4D8]"
                  >
                    {member.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-baseline gap-1.5">
                      <span className="truncate text-[13px] font-medium text-[#F4F4F5]">
                        {member.fullname}
                      </span>
                      {member.isCurrentUser && (
                        <span className="shrink-0 text-[11px] text-[#8E8E98]">
                          (you)
                        </span>
                      )}
                    </div>
                    {username ? (
                      <p className="truncate text-[11.5px] text-[#A1A1AA]">
                        {username}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span
                    className={`text-[11.5px] font-medium capitalize ${
                      isPrivileged ? "text-[#DDE1E5]" : "text-[#A1A1AA]"
                    }`}
                  >
                    {member.role?.toLowerCase() || "member"}
                  </span>

                  {isActive && (
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#A1A1AA]">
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
                      className="flex h-7 w-7 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#1E1E24] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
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
        <div className="mt-auto border-t border-[#1E1E24] bg-[#08080A] px-5 py-3">
          <button
            type="button"
            onClick={onManageClick}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#5E5E68] bg-[#141418] text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:h-9"
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Manage members</span>
          </button>
        </div>
      )}
    </div>
  )
}
