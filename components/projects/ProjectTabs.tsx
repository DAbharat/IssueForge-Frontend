"use client"

import { useRef } from "react"

export const PROJECT_TABS = [
  "Overview",
  "Issues",
  "Members",
  "Activity",
  "Analytics",
  "Settings",
] as const

export type ProjectTabKey = (typeof PROJECT_TABS)[number]

type ProjectTabsProps = {
  activeTab: ProjectTabKey
  onTabChange: (tab: ProjectTabKey) => void
  canViewAnalytics?: boolean
}

export default function ProjectTabs({
  activeTab,
  onTabChange,
  canViewAnalytics = true,
}: ProjectTabsProps) {
  const visibleTabs = PROJECT_TABS.filter((tab) => {
    if (tab === "Analytics") {
      return canViewAnalytics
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
      aria-label="Project sections"
      className="flex items-center gap-6 overflow-x-auto border-b border-[#262626]"
    >
      {visibleTabs.map((tab, index) => {
        const isActive = activeTab === tab

        return (
          <button
            key={tab}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            id={`project-tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`project-panel-${tab.toLowerCase().replace(/\s+/g, "-")}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              "relative -mb-px inline-flex h-11 shrink-0 items-center whitespace-nowrap border-b-2 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]",
              isActive
                ? "border-[#299DE6] text-[#EDEDED]"
                : "border-transparent text-[#929292] hover:text-[#EDEDED]",
            ].join(" ")}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}
