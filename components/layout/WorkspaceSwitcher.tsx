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
        className="flex h-9 max-w-[160px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[13.5px] font-medium text-[#EDEDED] transition-colors hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:max-w-[220px]"
      >
        <span className="truncate">
          {currentWorkspaceName || "Select workspace"}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 text-[#929292] transition-transform duration-150 ${
            open ? "rotate-180 text-[#EDEDED]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Switch workspace"
          className="absolute left-0 top-full z-50 mt-1.5 min-w-[220px] overflow-hidden rounded-xl border border-[#262626] bg-[#151515] shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
        >
          <div className="border-b border-[#262626] px-3 py-2">
            <p className="text-[12px] font-medium text-[#929292]">Workspaces</p>
          </div>

          <ul className="max-h-60 overflow-y-auto p-1">
            {workspaces.length === 0 ? (
              <li className="px-2.5 py-2 text-xs text-[#929292]">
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
                      className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] ${
                        isActive
                          ? "bg-[#202020] text-[#EDEDED]"
                          : "text-[#929292] hover:bg-[#202020] hover:text-[#EDEDED]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-[#EDEDED]">
                          {ws.name}
                        </p>
                        {ws.role && (
                          <p className="truncate text-[11px] capitalize text-[#929292]">
                            {ws.role}
                          </p>
                        )}
                      </div>

                      {isActive && (
                        <Check
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#299DE6]"
                        />
                      )}
                    </button>
                  </li>
                )
              })
            )}
          </ul>

          {onCreateWorkspace && (
            <div className="border-t border-[#262626] p-1">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onCreateWorkspace()
                }}
                className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 text-[12.5px] font-medium text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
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
