"use client"

import { useRef } from "react"

export const WORKSPACE_TABS = [
  "General",
  "Members",
  "Projects",
  "Invitations",
  "Analytics",
  "Danger Zone",
] as const

export type WorkspaceTabKey = (typeof WORKSPACE_TABS)[number]

type WorkspaceTabsProps = {
  activeTab: WorkspaceTabKey
  onTabChange: (tab: WorkspaceTabKey) => void
  isAdmin?: boolean
}

export default function WorkspaceTabs({
  activeTab,
  onTabChange,
  isAdmin = false,
}: WorkspaceTabsProps) {
  const visibleTabs = WORKSPACE_TABS.filter((tab) => {
    if (tab === "Danger Zone" || tab === "Analytics") {
      return Boolean(isAdmin)
    }
    return true
  })

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % visibleTabs.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + visibleTabs.length) % visibleTabs.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = visibleTabs.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextTab = visibleTabs[nextIndex]
    onTabChange(nextTab)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Workspace sections"
      className="flex items-center gap-6 overflow-x-auto border-b border-[#1E1E24]"
    >
      {visibleTabs.map((tab, index) => {
        const isActive = activeTab === tab

        return (
          <button
            key={tab}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            id={`workspace-tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`workspace-panel-${tab.toLowerCase().replace(/\s+/g, "-")}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              "relative -mb-px inline-flex h-11 shrink-0 items-center whitespace-nowrap border-b-2 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]",
              isActive
                ? "border-[#F4F4F5] text-[#F4F4F5]"
                : "border-transparent text-[#A1A1AA] hover:text-[#F4F4F5]",
            ].join(" ")}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}
