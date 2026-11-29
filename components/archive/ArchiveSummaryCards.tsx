"use client"

import { Briefcase, FileText, FolderKanban, Paperclip } from "lucide-react"
import type { ArchiveCounts } from "@/services/archive.service"
import type { ArchiveTabKey } from "@/hooks/use-archive"

type ArchiveSummaryCardsProps = {
  counts: ArchiveCounts
  activeTab: ArchiveTabKey
  onTabSelect: (tab: ArchiveTabKey) => void
  isLoading?: boolean
}

export default function ArchiveSummaryCards({
  counts,
  activeTab,
  onTabSelect,
  isLoading = false,
}: ArchiveSummaryCardsProps) {
  const cards = [
    {
      key: "Workspaces" as const,
      title: "Workspaces",
      count: counts.workspaces,
      icon: Briefcase,
    },
    {
      key: "Projects" as const,
      title: "Projects",
      count: counts.projects,
      icon: FolderKanban,
    },
    {
      key: "Issues" as const,
      title: "Issues",
      count: counts.issues,
      icon: FileText,
    },
    {
      key: "Attachments" as const,
      title: "Attachments",
      count: counts.attachments,
      icon: Paperclip,
    },
  ]

  return (
    <section
      aria-label="Archive summary counts"
      className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
    >
      <div className="grid grid-cols-2 gap-px bg-[#262626] lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          const isSelected = activeTab === card.key

          return (
            <button
              key={card.key}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onTabSelect(card.key)}
              className={[
                "group relative flex flex-col justify-between px-6 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6]",
                isSelected ? "bg-[#202020]" : "bg-[#151515] hover:bg-[#202020]",
              ].join(" ")}
            >
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-[#299DE6]"
                />
              )}

              <div className="flex items-center justify-between gap-2">
                <span
                  className={[
                    "text-[12.5px] font-medium",
                    isSelected ? "text-[#EDEDED]" : "text-[#929292]",
                  ].join(" ")}
                >
                  {card.title}
                </span>
                <Icon
                  aria-hidden="true"
                  className={[
                    "h-4 w-4 shrink-0 transition-colors",
                    isSelected ? "text-[#299DE6]" : "text-[#666666] group-hover:text-[#929292]",
                  ].join(" ")}
                />
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-[24px] font-medium leading-none tracking-tight tabular-nums text-[#EDEDED]">
                  {isLoading ? "..." : card.count}
                </span>
                <span className="text-[12px] text-[#929292]">
                  {card.count === 1 ? "item" : "items"}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
