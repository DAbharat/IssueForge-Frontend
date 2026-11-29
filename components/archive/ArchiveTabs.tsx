"use client"

import { useRef } from "react"
import { ARCHIVE_TABS, type ArchiveTabKey } from "@/hooks/use-archive"

type ArchiveTabsProps = {
  activeTab: ArchiveTabKey
  onTabChange: (tab: ArchiveTabKey) => void
  counts?: {
    workspaces: number
    projects: number
    issues: number
    attachments: number
  }
}

export default function ArchiveTabs({
  activeTab,
  onTabChange,
  counts,
}: ArchiveTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const getCountForTab = (tab: ArchiveTabKey) => {
    if (!counts) return null
    switch (tab) {
      case "Workspaces":
        return counts.workspaces
      case "Projects":
        return counts.projects
      case "Issues":
        return counts.issues
      case "Attachments":
        return counts.attachments
    }
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % ARCHIVE_TABS.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + ARCHIVE_TABS.length) % ARCHIVE_TABS.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = ARCHIVE_TABS.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextTab = ARCHIVE_TABS[nextIndex]
    onTabChange(nextTab)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Archive sections"
      className="flex items-center gap-6 overflow-x-auto overflow-y-hidden border-b border-[#262626] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {ARCHIVE_TABS.map((tab, index) => {
        const isActive = activeTab === tab
        const count = getCountForTab(tab)

        return (
          <button
            key={tab}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            id={`archive-tab-${tab.toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`archive-panel-${tab.toLowerCase()}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              "relative inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6]",
              isActive
                ? "text-[#EDEDED]"
                : "text-[#929292] hover:text-[#EDEDED]",
            ].join(" ")}
          >
            <span>{tab}</span>
            {count !== null && (
              <span
                className={[
                  "inline-flex h-5 items-center rounded-md border px-1.5 font-mono text-[11px] tabular-nums",
                  isActive
                    ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
                    : "border-[#262626] bg-[#151515] text-[#929292]",
                ].join(" ")}
              >
                {count}
              </span>
            )}
            {isActive && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#299DE6]"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
