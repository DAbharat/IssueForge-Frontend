"use client"

import { useEffect, useMemo, useState } from "react"
import { Check, Plus, Search } from "lucide-react"
import { useDebounce } from "@/hooks/use-debounce"

export type WorkspaceMemberOverviewItem = {
  id?: string | number
  fullname: string
  username?: string
  initials: string
  role?: string
  status?: "active" | "pending"
  isRecent?: boolean
  email?: string
  joined_at?: string
  isCurrentUser?: boolean
}

export type WorkspaceMembersOverviewProps = {
  title?: string
  members: WorkspaceMemberOverviewItem[]
  activeCount?: number
  pendingCount?: number
  searchPlaceholder?: string
  onSearchChange?: (value: string) => void
  onStatusChange?: () => void
  onManageMembers?: () => void
  onShowAllMembers?: () => void
}

function formatDate(dateStr?: string) {
  if (!dateStr) return "N/A"
  try {
    const d = new Date(dateStr)
    if (Number.isNaN(d.getTime())) return "N/A"
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  } catch {
    return dateStr
  }
}

export default function WorkspaceMembersOverview({
  title = "Workspace Members",
  members = [],
  searchPlaceholder = "Search members...",
  onSearchChange,
  onManageMembers,
  onShowAllMembers,
}: WorkspaceMembersOverviewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const debouncedSearch = useDebounce(searchQuery, 300)

  useEffect(() => {
    onSearchChange?.(debouncedSearch)
  }, [debouncedSearch, onSearchChange])

  const filteredMembers = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    if (!q) return members
    return members.filter(
      (m) =>
        m.fullname.toLowerCase().includes(q) ||
        (m.username && m.username.toLowerCase().includes(q)) ||
        (m.email && m.email.toLowerCase().includes(q)) ||
        (m.role && m.role.toLowerCase().includes(q))
    )
  }, [members, debouncedSearch])

  return (
    <div className="w-full space-y-5">
      <div className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D]">
        <div className="flex flex-col gap-4 border-b border-[#1E1E24] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
              {title}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#A1A1AA]">
              Manage who has access to this workspace and their roles.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
            <div className="relative min-w-[200px] flex-1 sm:w-56 sm:flex-initial">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E98]"
              />
              <input
                type="text"
                aria-label="Search workspace members"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-10 w-full rounded-lg border border-[#5E5E68] bg-[#141418] pl-9 pr-3 text-[13px] text-[#F4F4F5] placeholder:text-[#8E8E98] transition-colors focus-visible:border-[#DDE1E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]/20 sm:h-9"
              />
            </div>

            {onShowAllMembers && (
              <button
                type="button"
                onClick={onShowAllMembers}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-[#5E5E68] bg-[#141418] px-3.5 text-[13px] font-medium text-[#F4F4F5] transition-colors hover:border-[#747480] hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:h-9"
              >
                Manage roles
              </button>
            )}

            {onManageMembers && (
              <button
                type="button"
                onClick={onManageMembers}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#DDE1E5] px-3.5 text-[13px] font-medium text-[#09090B] transition-colors hover:bg-[#EAEEF2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:h-9"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Invitations</span>
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#A1A1AA]">
            <thead className="border-b border-[#1E1E24] bg-[#08080A] text-xs font-medium text-[#A1A1AA]">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 text-right font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E1E24]">
              {filteredMembers.map((member) => {
                const roleLower = member.role?.toLowerCase() ?? "member"
                const roleLabel =
                  roleLower.charAt(0).toUpperCase() + roleLower.slice(1)

                return (
                  <tr
                    key={member.id ?? member.username ?? member.fullname}
                    className="transition-colors hover:bg-[#141418]"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DDE1E5] text-xs font-semibold text-[#09090B]"
                        >
                          {member.initials}
                        </div>
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="truncate font-medium text-[#F4F4F5]">
                            {member.fullname}
                          </span>
                          {member.isCurrentUser && (
                            <span className="rounded bg-[#1F1F26] px-1.5 py-0.5 text-[10.5px] font-medium text-[#D4D4D8]">
                              You
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[#A1A1AA]">
                      {member.email || "No email"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                          roleLower === "owner"
                            ? "border-[#DDE1E5]/30 bg-[#18181D] text-[#DDE1E5]"
                            : roleLower === "admin"
                              ? "border-emerald-500/30 bg-emerald-950/30 text-emerald-300"
                              : "border-[#24242A] bg-[#141418] text-[#D4D4D8]"
                        }`}
                      >
                        {roleLabel}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums text-[#8E8E98]">
                      {formatDate(member.joined_at)}
                    </td>
                  </tr>
                )
              })}
              {filteredMembers.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-[13px] text-[#A1A1AA]"
                  >
                    {members.length === 0
                      ? "No members found in this workspace."
                      : "No members match your search."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <section
        aria-labelledby="role-permissions-heading"
        className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D]"
      >
        <div className="border-b border-[#1E1E24] px-5 py-4">
          <h3
            id="role-permissions-heading"
            className="text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5]"
          >
            Role Permissions
          </h3>
          <p className="mt-0.5 text-[13px] text-[#A1A1AA]">
            Capabilities assigned to each workspace role.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#1E1E24] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-5">
            <span className="inline-flex rounded-md border border-[#DDE1E5]/30 bg-[#18181D] px-2.5 py-0.5 text-[11.5px] font-medium text-[#DDE1E5]">
              Owner
            </span>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#D4D4D8]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#DDE1E5]" aria-hidden="true" />
                <span>Full workspace access</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#DDE1E5]" aria-hidden="true" />
                <span>Manage members and roles</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#DDE1E5]" aria-hidden="true" />
                <span>Delete workspace</span>
              </li>
            </ul>
          </div>

          <div className="p-5">
            <span className="inline-flex rounded-md border border-emerald-500/30 bg-emerald-950/30 px-2.5 py-0.5 text-[11.5px] font-medium text-emerald-300">
              Admin
            </span>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#D4D4D8]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>Manage projects and issues</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>Manage members and invites</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>Edit workspace details</span>
              </li>
            </ul>
          </div>

          <div className="p-5">
            <span className="inline-flex rounded-md border border-[#24242A] bg-[#141418] px-2.5 py-0.5 text-[11.5px] font-medium text-[#D4D4D8]">
              Member
            </span>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#D4D4D8]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                <span>View and create projects</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                <span>View and create issues</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                <span>Participate in discussions</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
