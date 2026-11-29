"use client"

import { useRef } from "react"

export const PROFILE_TABS = ["Workspaces", "Projects", "Issues"] as const

export type ProfileTabKey = (typeof PROFILE_TABS)[number]

type ProfileTabsProps = {
  activeTab: ProfileTabKey
  onTabChange: (tab: ProfileTabKey) => void
  counts?: Partial<Record<ProfileTabKey, number>>
}

export default function ProfileTabs({
  activeTab,
  onTabChange,
  counts,
}: ProfileTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % PROFILE_TABS.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + PROFILE_TABS.length) % PROFILE_TABS.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = PROFILE_TABS.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextTab = PROFILE_TABS[nextIndex]
    onTabChange(nextTab)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Profile sections"
      className="inline-flex w-full items-center gap-1 rounded-lg border border-[#262626] bg-[#101010] p-1 sm:w-auto"
    >
      {PROFILE_TABS.map((tab, index) => {
        const isActive = activeTab === tab
        const count = counts?.[tab]

        return (
          <button
            key={tab}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            id={`profile-tab-${tab.toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`profile-panel-${tab.toLowerCase()}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              "flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-8 sm:flex-initial",
              isActive
                ? "bg-[#202020] text-[#EDEDED]"
                : "text-[#929292] hover:text-[#EDEDED]",
            ].join(" ")}
          >
            <span>{tab}</span>
            {typeof count === "number" ? (
              <span
                className={[
                  "font-mono text-[11px] tabular-nums",
                  isActive ? "text-[#299DE6]" : "text-[#929292]",
                ].join(" ")}
              >
                {count}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
