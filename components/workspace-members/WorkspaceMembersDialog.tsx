"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { MoreHorizontal, Search, ShieldCheck, Trash2, X } from "lucide-react"
import { useDebounce } from "@/hooks/use-debounce"

export type WorkspaceMemberDialogItem = {
  id?: string | number
  user_id?: string | number
  fullname: string
  username: string
  initials: string
  role?: string
  status?: "active" | "pending"
}

export type WorkspaceMembersDialogProps = {
  members: WorkspaceMemberDialogItem[]
  onClose: () => void
  /** Whether the currently-logged-in user has admin/owner rights in this workspace */
  isAdmin?: boolean
  /** The id of the currently-logged-in user (their row will not show the menu) */
  currentUserId?: string | number
  /** Show a loading spinner instead of the member list */
  isLoading?: boolean
  /** Called when the admin confirms "Promote to Admin" */
  onPromote?: (member: WorkspaceMemberDialogItem) => Promise<void>
  /** Called when the admin confirms "Remove Member" */
  onRemove?: (member: WorkspaceMemberDialogItem) => Promise<void>
}

type MemberRowMenuProps = {
  member: WorkspaceMemberDialogItem
  isAlreadyAdmin: boolean
  onPromoteClick: () => void
  onRemoveClick: () => void
}

function MemberRowMenu({
  member,
  isAlreadyAdmin,
  onPromoteClick,
  onRemoveClick,
}: MemberRowMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onOutside)
    return () => document.removeEventListener("mousedown", onOutside)
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation()
        setOpen(false)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-label={`Actions for ${member.fullname}`}
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="flex h-8 w-8 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#262626] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-1 min-w-[180px] overflow-hidden rounded-lg border border-[#262626] bg-[#151515] p-1 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
        >
          <button
            type="button"
            role="menuitem"
            disabled={isAlreadyAdmin}
            onClick={() => {
              if (isAlreadyAdmin) return
              setOpen(false)
              onPromoteClick()
            }}
            className={[
              "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]",
              isAlreadyAdmin
                ? "cursor-not-allowed text-[#929292] opacity-50"
                : "text-[#EDEDED] hover:bg-[#202020]",
            ].join(" ")}
          >
            <ShieldCheck
              className={`h-3.5 w-3.5 ${isAlreadyAdmin ? "text-[#666666]" : "text-[#299DE6]"}`}
              aria-hidden="true"
            />
            <span>Promote to Admin</span>
          </button>
          <div className="my-1 border-t border-[#262626]" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              onRemoveClick()
            }}
            className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-xs text-red-400 transition-colors hover:bg-red-950/30 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove Member</span>
          </button>
        </div>
      )}
    </div>
  )
}

type ConfirmDialogProps = {
  title: string
  description: string
  confirmLabel: string
  confirmVariant?: "danger" | "primary"
  isLoading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

function ConfirmDialog({
  title,
  description,
  confirmLabel,
  confirmVariant = "primary",
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) onCancel()
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="member-action-confirm-title"
        className="w-full max-w-sm overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      >
        <div className="border-b border-[#262626] px-6 py-4">
          <h3
            id="member-action-confirm-title"
            className="text-[15px] font-medium text-[#EDEDED]"
          >
            {title}
          </h3>
        </div>

        <div className="px-6 py-4">
          <p className="text-[13px] leading-relaxed text-[#929292]">{description}</p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#262626] px-6 py-4">
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className={[
              "inline-flex h-9 items-center justify-center rounded-lg px-4 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-50",
              confirmVariant === "danger"
                ? "border border-red-500/40 bg-red-950/50 text-red-200 hover:bg-red-950/80"
                : "border border-[#299DE6]/50 bg-[#299DE6]/15 text-[#EDEDED] hover:border-[#299DE6] hover:bg-[#299DE6]/25",
            ].join(" ")}
          >
            {isLoading ? "Please wait..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

type PendingAction =
  | { type: "promote"; member: WorkspaceMemberDialogItem }
  | { type: "remove"; member: WorkspaceMemberDialogItem }

export default function WorkspaceMembersDialog({
  members,
  onClose,
  isAdmin = false,
  currentUserId,
  isLoading = false,
  onPromote,
  onRemove,
}: WorkspaceMembersDialogProps) {
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounce(search, 300)
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null)
  const [isActioning, setIsActioning] = useState(false)

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return
      if (pendingAction) {
        if (!isActioning) setPendingAction(null)
      } else {
        onClose()
      }
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [pendingAction, isActioning, onClose])

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    if (!q) return members
    return members.filter(
      (m) =>
        m.fullname.toLowerCase().includes(q) ||
        m.username.toLowerCase().includes(q)
    )
  }, [members, debouncedSearch])

  async function handleConfirm() {
    if (!pendingAction) return
    setIsActioning(true)

    try {
      if (pendingAction.type === "promote" && onPromote) {
        await onPromote(pendingAction.member)
      } else if (pendingAction.type === "remove" && onRemove) {
        await onRemove(pendingAction.member)
      }
      setPendingAction(null)
    } finally {
      setIsActioning(false)
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4"
        onClick={(e) => {
          if (e.target === e.currentTarget && !pendingAction) onClose()
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="workspace-members-dialog-title"
          className="w-full max-w-lg overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#262626] px-6 py-5">
            <div>
              <h2
                id="workspace-members-dialog-title"
                className="text-[15px] font-medium text-[#EDEDED]"
              >
                Workspace Members
              </h2>
              <p className="mt-1 text-[13px] text-[#929292]">
                {members.length} {members.length === 1 ? "member" : "members"} in this workspace.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close workspace members dialog"
              onClick={onClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Search */}
          <div className="border-b border-[#262626] px-6 py-3.5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search workspace members"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search members..."
                autoFocus
                className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25"
              />
            </div>
          </div>

          {/* Member List */}
          <div className="max-h-[420px] overflow-y-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-2 py-12">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#262626] border-t-[#299DE6]" />
                <p className="text-xs text-[#929292]">Loading members...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="px-6 py-10 text-center text-[13px] text-[#929292]">
                No members match your search.
              </div>
            ) : (
              <ul className="divide-y divide-[#262626]">
                {filtered.map((member) => {
                  const memberId = member.user_id ?? member.id
                  const isSelf =
                    currentUserId !== undefined &&
                    String(memberId) === String(currentUserId)
                  const r = (member.role || "MEMBER").toLowerCase()
                  const isElevated = r === "admin" || r === "owner"
                  const showMenu = isAdmin && !isSelf && !isElevated

                  return (
                    <li
                      key={member.id ?? member.username}
                      className="flex items-center gap-3 px-6 py-3.5 transition-colors hover:bg-[#202020]"
                    >
                      <div
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-xs font-medium text-[#EDEDED]"
                      >
                        {member.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-medium text-[#EDEDED]">
                          {member.fullname}
                          {isSelf && (
                            <span className="ml-1.5 text-[11px] font-normal text-[#929292]">
                              (you)
                            </span>
                          )}
                        </p>
                        <p className="truncate text-[12px] text-[#929292]">
                          @{member.username}
                        </p>
                      </div>

                      <span
                        className={[
                          "shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide",
                          isElevated
                            ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
                            : "border-[#262626] bg-[#101010] text-[#929292]",
                        ].join(" ")}
                      >
                        {member.role || "MEMBER"}
                      </span>

                      <span
                        className={[
                          "shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-medium",
                          member.status === "pending"
                            ? "border-[#262626] bg-[#202020] text-[#929292]"
                            : "border-[#262626] bg-[#202020] text-[#EDEDED]",
                        ].join(" ")}
                      >
                        {member.status === "pending" ? "Pending" : "Active"}
                      </span>

                      {showMenu && (
                        <MemberRowMenu
                          member={member}
                          isAlreadyAdmin={isElevated}
                          onPromoteClick={() => setPendingAction({ type: "promote", member })}
                          onRemoveClick={() => setPendingAction({ type: "remove", member })}
                        />
                      )}

                      {!showMenu && isAdmin && <div className="h-8 w-8 shrink-0" />}
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end border-t border-[#262626] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {pendingAction && (
        <ConfirmDialog
          title={
            pendingAction.type === "promote"
              ? `Promote ${pendingAction.member.fullname}?`
              : `Remove ${pendingAction.member.fullname}?`
          }
          description={
            pendingAction.type === "promote"
              ? `Are you sure you want to promote @${pendingAction.member.username} to Admin? They will gain full administrative access to this workspace.`
              : `Are you sure you want to remove @${pendingAction.member.username} from this workspace? This action cannot be undone.`
          }
          confirmLabel={pendingAction.type === "promote" ? "Yes, Promote" : "Yes, Remove"}
          confirmVariant={pendingAction.type === "remove" ? "danger" : "primary"}
          isLoading={isActioning}
          onConfirm={handleConfirm}
          onCancel={() => {
            if (!isActioning) {
              setPendingAction(null)
            }
          }}
        />
      )}
    </>
  )
}
