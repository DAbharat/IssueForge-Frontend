"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Loader2, Search, UserPlus, X } from "lucide-react"
import { useDebounce } from "@/hooks/use-debounce"

export type ProjectMemberItem = {
  id?: string | number
  fullname: string
  username: string
  role: string
  initials: string
  avatar?: string
}

export type WorkspaceMemberOption = {
  /** user_id to send to the backend */
  id: string | number
  fullname: string
  username: string
  initials: string
}

type ProjectMembersProps = {
  members: ProjectMemberItem[]
  /** workspace members that can be added to this project */
  workspaceMembers?: WorkspaceMemberOption[]
  /** whether the current viewer is the project lead */
  isLead?: boolean
  /** called with the chosen user_id when lead picks a workspace member */
  onAddMember?: (userId: string | number) => void
  /** disables the Add button and shows a spinner inside the picker while saving */
  isAddingMember?: boolean
}

export default function ProjectMembers({
  members,
  workspaceMembers = [],
  isLead = false,
  onAddMember,
  isAddingMember = false,
}: ProjectMembersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const debouncedSearch = useDebounce(searchQuery, 250)
  const [showPicker, setShowPicker] = useState(false)
  const [pickerSearch, setPickerSearch] = useState("")
  const debouncedPickerSearch = useDebounce(pickerSearch, 250)

  const filteredMembers = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    if (!q) return members
    return members.filter(
      (member) =>
        member.fullname.toLowerCase().includes(q) ||
        member.username.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q)
    )
  }, [members, debouncedSearch])

  const existingIds = useMemo(
    () => new Set(members.map((m) => String(m.id ?? ""))),
    [members]
  )
  const addableMembers = useMemo(
    () => workspaceMembers.filter((wm) => !existingIds.has(String(wm.id))),
    [workspaceMembers, existingIds]
  )
  const filteredAddable = useMemo(() => {
    const q = debouncedPickerSearch.trim().toLowerCase()
    if (!q) return addableMembers
    return addableMembers.filter(
      (wm) =>
        wm.fullname.toLowerCase().includes(q) ||
        wm.username.toLowerCase().includes(q)
    )
  }, [addableMembers, debouncedPickerSearch])

  useEffect(() => {
    if (!showPicker) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !isAddingMember) {
        setShowPicker(false)
        setPickerSearch("")
      }
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [showPicker, isAddingMember])

  function handlePickMember(userId: string | number) {
    onAddMember?.(userId)
  }

  function closePicker() {
    if (isAddingMember) return
    setShowPicker(false)
    setPickerSearch("")
  }

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
        {/* Header & controls */}
        <div className="flex flex-col gap-4 border-b border-[#262626] px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-[15px] font-medium text-[#EDEDED]">Members</h2>
              <span className="inline-flex h-5 items-center rounded-md border border-[#262626] bg-[#202020] px-2 text-[11px] font-medium tabular-nums text-[#EDEDED]">
                {members.length}
              </span>
            </div>
            <p className="mt-1 text-[13px] text-[#929292]">
              {isLead
                ? "Manage who has access to this project and its issues."
                : "People with access to this project. Only the project lead can add members."}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search project members"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search members..."
                className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-9 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear member search"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => isLead && setShowPicker(true)}
              disabled={!isLead}
              className={[
                "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9",
                isLead
                  ? "border border-[#299DE6]/50 bg-[#299DE6]/15 text-[#EDEDED] hover:border-[#299DE6] hover:bg-[#299DE6]/25"
                  : "cursor-not-allowed border border-[#262626] bg-[#202020] text-[#929292] opacity-50",
              ].join(" ")}
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>Add member</span>
            </button>
          </div>
        </div>

        {/* Directory column header */}
        {filteredMembers.length > 0 && (
          <div className="hidden grid-cols-[minmax(0,1fr)_140px] border-b border-[#262626] text-[12px] font-medium text-[#929292] sm:grid">
            <div className="px-6 py-2.5">Member</div>
            <div className="border-l border-[#262626] px-4 py-2.5 text-center">Role</div>
          </div>
        )}

        {/* Directory list */}
        {filteredMembers.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14px] font-medium text-[#EDEDED]">
              {members.length === 0
                ? "No members assigned to this project yet."
                : "No members match your search."}
            </p>
            <p className="mt-1 text-[13px] text-[#929292]">
              {members.length === 0
                ? "Add workspace members to collaborate on issues."
                : "Try searching by full name, username, or role."}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#262626]">
            {filteredMembers.map((member) => {
              const isProjectLead = member.role === "Lead"
              return (
                <div
                  key={member.id ?? member.username}
                  className="grid grid-cols-1 items-center transition-colors hover:bg-[#202020] sm:grid-cols-[minmax(0,1fr)_140px]"
                >
                  <div className="flex min-w-0 items-center gap-3 px-6 py-4">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.fullname}
                        width={36}
                        height={36}
                        className="h-9 w-9 shrink-0 rounded-full border border-[#262626] object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[12px] font-medium text-[#EDEDED]"
                      >
                        {member.initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                        {member.fullname}
                      </p>
                      <p className="truncate text-[12px] text-[#929292]">
                        {member.username ? `@${member.username}` : "Workspace member"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center px-6 pb-4 sm:justify-center sm:border-l sm:border-[#262626] sm:px-4 sm:py-4">
                    <span
                      className={[
                        "shrink-0 rounded-md border px-2.5 py-0.5 text-[11.5px] font-medium",
                        isProjectLead
                          ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
                          : "border-[#262626] bg-[#101010] text-[#929292]",
                      ].join(" ")}
                    >
                      {member.role}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* Workspace Member Picker Overlay */}
      {showPicker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePicker()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-project-member-title"
            className="w-full max-w-md overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#262626] px-6 py-5">
              <div>
                <h3
                  id="add-project-member-title"
                  className="text-[15px] font-medium text-[#EDEDED]"
                >
                  Add project member
                </h3>
                <p className="mt-1 text-[13px] text-[#929292]">
                  Select a person to add to this project.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={closePicker}
                disabled={isAddingMember}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[#262626] px-6 py-3.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  aria-label="Search workspace members"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder="Search people by name or username..."
                  autoFocus
                  className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25"
                />
              </div>
            </div>

            <div className="max-h-72 divide-y divide-[#262626] overflow-y-auto">
              {filteredAddable.length === 0 ? (
                <div className="px-6 py-10 text-center text-[13px] text-[#929292]">
                  {addableMembers.length === 0
                    ? "All available members are already in this project."
                    : "No members match your search."}
                </div>
              ) : (
                filteredAddable.map((wm) => (
                  <button
                    key={wm.id}
                    type="button"
                    onClick={() => handlePickMember(wm.id)}
                    disabled={isAddingMember}
                    className="flex w-full items-center gap-3 px-6 py-3.5 text-left transition-colors hover:bg-[#202020] focus-visible:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <div
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[11px] font-medium text-[#EDEDED]"
                    >
                      {wm.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-[#EDEDED]">
                        {wm.fullname}
                      </p>
                      {wm.username && (
                        <p className="truncate text-[12px] text-[#929292]">
                          @{wm.username}
                        </p>
                      )}
                    </div>
                    {isAddingMember && (
                      <Loader2
                        className="h-4 w-4 shrink-0 animate-spin text-[#299DE6]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-end border-t border-[#262626] px-6 py-4">
              <button
                type="button"
                onClick={closePicker}
                disabled={isAddingMember}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-40"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
