"use client"

import { useEffect, useRef, useState } from "react"
import { Check, ChevronDown, Plus } from "lucide-react"

export type WorkspaceSwitcherItem = {
  id: string | number
  name: string
  role?: string
}

type WorkspaceSwitcherProps = {
  currentWorkspaceName: string
  workspaces: WorkspaceSwitcherItem[]
  onSwitch: (workspace: WorkspaceSwitcherItem) => void
  onCreateWorkspace?: () => void
}

export default function WorkspaceSwitcher({
  currentWorkspaceName,
  workspaces,
  onSwitch,
  onCreateWorkspace,
}: WorkspaceSwitcherProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClick)
    }
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) {
      document.addEventListener("keydown", handleKey)
    }
    return () => document.removeEventListener("keydown", handleKey)
  }, [open])

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        id="workspace-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 max-w-[160px] items-center gap-1.5 rounded-lg px-2.5 text-[13.5px] font-medium text-[#E4E4E7] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] sm:max-w-[220px]"
      >
        <span className="truncate">
          {currentWorkspaceName || "Select workspace"}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 text-[#8E8E98] transition-transform duration-150 ${
            open ? "rotate-180 text-[#F4F4F5]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Switch workspace"
          className="absolute left-0 top-full z-50 mt-1.5 min-w-[220px] overflow-hidden rounded-xl border border-[#24242A] bg-[#0B0B0D] shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
        >
          <div className="border-b border-[#1E1E24] px-3 py-2">
            <p className="text-[12px] font-medium text-[#A1A1AA]">Workspaces</p>
          </div>

          <ul className="max-h-60 overflow-y-auto p-1">
            {workspaces.length === 0 ? (
              <li className="px-2.5 py-2 text-xs text-[#8E8E98]">
                No workspaces yet
              </li>
            ) : (
              workspaces.map((ws) => {
                const isActive = ws.name === currentWorkspaceName

                return (
                  <li key={ws.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        onSwitch(ws)
                        setOpen(false)
                      }}
                      className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] ${
                        isActive
                          ? "bg-[#18181B] text-[#F4F4F5]"
                          : "text-[#D4D4D8] hover:bg-[#141418] hover:text-[#F4F4F5]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium">
                          {ws.name}
                        </p>
                        {ws.role && (
                          <p className="truncate text-[11px] capitalize text-[#8E8E98]">
                            {ws.role}
                          </p>
                        )}
                      </div>

                      {isActive && (
                        <Check
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#DDE1E5]"
                        />
                      )}
                    </button>
                  </li>
                )
              })
            )}
          </ul>

          {onCreateWorkspace && (
            <div className="border-t border-[#1E1E24] p-1">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onCreateWorkspace()
                }}
                className="flex h-8 w-full items-center gap-2 rounded-lg px-2.5 text-[12.5px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              >
                <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Create workspace</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
