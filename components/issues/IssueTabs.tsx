"use client"

import { useRef } from "react"

export const ISSUE_TABS = ["Details", "Comments", "Activity"] as const

export type IssueTabKey = (typeof ISSUE_TABS)[number]

export type IssueTabLabel = {
  id: string | number
  name: string
  color?: string
}

type IssueTabsProps = {
  activeTab: IssueTabKey
  onTabChange: (tab: IssueTabKey) => void
  labels?: IssueTabLabel[]
  commentCount?: number
  activityCount?: number
}

export default function IssueTabs({
  activeTab,
  onTabChange,
  commentCount,
  activityCount,
}: IssueTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % ISSUE_TABS.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + ISSUE_TABS.length) % ISSUE_TABS.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = ISSUE_TABS.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextTab = ISSUE_TABS[nextIndex]
    onTabChange(nextTab)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Issue sections"
      className="flex h-12 items-stretch gap-6 overflow-x-auto overflow-y-hidden border-b border-[#262626] px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {ISSUE_TABS.map((tab, index) => {
        const isActive = activeTab === tab
        const count =
          tab === "Comments" && typeof commentCount === "number"
            ? commentCount
            : tab === "Activity" && typeof activityCount === "number"
              ? activityCount
              : null

        return (
          <button
            key={tab}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              "relative inline-flex h-full shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6]",
              isActive
                ? "text-[#EDEDED]"
                : "text-[#929292] hover:text-[#EDEDED]",
            ].join(" ")}
          >
            <span>{tab}</span>
            {count !== null && (
              <span
                className={[
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-md border px-1.5 font-mono text-[11px] tabular-nums",
                  isActive
                    ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
                    : "border-[#262626] bg-[#101010] text-[#929292]",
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
