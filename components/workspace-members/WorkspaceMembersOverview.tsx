"use client"

import { useEffect, useMemo, useState } from "react"
import { Check, ChevronDown, Plus, Search } from "lucide-react"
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
  const [rolesOpen, setRolesOpen] = useState(true)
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
    <div className="w-full space-y-6">
      <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
        <div className="flex flex-col gap-4 border-b border-[#262626] px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
              {title}
            </h2>
            <p className="mt-1 text-[13px] text-[#929292]">
              Manage who has access to this workspace and their roles.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto">
            <div className="relative min-w-[200px] flex-1 sm:w-56 sm:flex-initial">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
              />
              <input
                type="text"
                aria-label="Search workspace members"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
              />
            </div>

            {onShowAllMembers && (
              <button
                type="button"
                onClick={onShowAllMembers}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
              >
                Manage roles
              </button>
            )}

            {onManageMembers && (
              <button
                type="button"
                onClick={onManageMembers}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Invitations</span>
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#929292]">
            <thead className="border-b border-[#262626] text-[12px] font-medium text-[#929292]">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="border-l border-[#262626] px-6 py-3 font-medium">Email</th>
                <th className="border-l border-[#262626] px-6 py-3 font-medium">Role</th>
                <th className="border-l border-[#262626] px-6 py-3 text-right font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {filteredMembers.map((member) => {
                const roleLower = member.role?.toLowerCase() ?? "member"
                const roleLabel =
                  roleLower.charAt(0).toUpperCase() + roleLower.slice(1)

                return (
                  <tr
                    key={member.id ?? member.username ?? member.fullname}
                    className="transition-colors hover:bg-[#202020]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-xs font-medium text-[#EDEDED]"
                        >
                          {member.initials}
                        </div>
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="truncate font-medium text-[#EDEDED]">
                            {member.fullname}
                          </span>
                          {member.isCurrentUser && (
                            <span className="rounded border border-[#262626] bg-[#101010] px-1.5 py-0.5 text-[10.5px] font-medium text-[#929292]">
                              You
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="border-l border-[#262626] px-6 py-4 text-[#929292]">
                      {member.email || "No email"}
                    </td>
                    <td className="border-l border-[#262626] px-6 py-4">
                      <span
                        className={`inline-flex rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${roleLower === "owner"
                            ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
                            : roleLower === "admin"
                              ? "border-[#262626] bg-[#202020] text-[#EDEDED]"
                              : "border-[#262626] bg-[#101010] text-[#929292]"
                          }`}
                      >
                        {roleLabel}
                      </span>
                    </td>
                    <td className="border-l border-[#262626] px-6 py-4 text-right font-mono text-xs tabular-nums text-[#929292]">
                      {formatDate(member.joined_at)}
                    </td>
                  </tr>
                )
              })}
              {filteredMembers.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-12 text-center text-[13px] text-[#929292]"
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
      </section>

      {/* <section
        aria-labelledby="role-permissions-heading"
        className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <div>
            <h3
              id="role-permissions-heading"
              className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]"
            >
              Role Permissions
            </h3>
            <p className="mt-1 text-[13px] text-[#929292]">
              Capabilities assigned to each workspace role.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={rolesOpen}
            aria-label={rolesOpen ? "Collapse Role Permissions" : "Expand Role Permissions"}
            onClick={() => setRolesOpen((prev) => !prev)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-150 ${rolesOpen ? "" : "-rotate-90"}`}
            />
          </button>
        </div>

        {rolesOpen && (
          <div className="grid grid-cols-1 divide-y divide-[#262626] border-t border-[#262626] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-6">
              <span className="inline-flex rounded-md border border-[#299DE6]/40 bg-[#299DE6]/10 px-2.5 py-0.5 text-[11.5px] font-medium text-[#299DE6]">
                Owner
              </span>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#EDEDED]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#299DE6]" aria-hidden="true" />
                  <span>Full workspace access</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#299DE6]" aria-hidden="true" />
                  <span>Manage members and roles</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#299DE6]" aria-hidden="true" />
                  <span>Delete workspace</span>
                </li>
              </ul>
            </div>

            <div className="p-6">
              <span className="inline-flex rounded-md border border-[#262626] bg-[#202020] px-2.5 py-0.5 text-[11.5px] font-medium text-[#EDEDED]">
                Admin
              </span>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#EDEDED]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#EDEDED]" aria-hidden="true" />
                  <span>Manage projects and issues</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#EDEDED]" aria-hidden="true" />
                  <span>Manage members and invites</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#EDEDED]" aria-hidden="true" />
                  <span>Edit workspace details</span>
                </li>
              </ul>
            </div>

            <div className="p-6">
              <span className="inline-flex rounded-md border border-[#262626] bg-[#101010] px-2.5 py-0.5 text-[11.5px] font-medium text-[#929292]">
                Member
              </span>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#EDEDED]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#929292]" aria-hidden="true" />
                  <span>View and create projects</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#929292]" aria-hidden="true" />
                  <span>View and create issues</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#929292]" aria-hidden="true" />
                  <span>Participate in discussions</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </section> */}
    </div>
  )
}
