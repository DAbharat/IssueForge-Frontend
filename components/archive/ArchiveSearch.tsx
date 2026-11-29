"use client"

import { Search, X } from "lucide-react"
import type { ArchiveTabKey } from "@/hooks/use-archive"

type ArchiveSearchProps = {
  value: string
  onChange: (value: string) => void
  activeTab: ArchiveTabKey
}

export default function ArchiveSearch({
  value,
  onChange,
  activeTab,
}: ArchiveSearchProps) {
  const getPlaceholder = () => {
    switch (activeTab) {
      case "Workspaces":
        return "Search archived workspaces by name..."
      case "Projects":
        return "Search archived projects by name..."
      case "Issues":
        return "Search archived issues by title or #ID..."
      case "Attachments":
        return "Search attachments by filename..."
    }
  }

  return (
    <div className="relative flex-1 sm:max-w-md">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
      />
      <input
        type="text"
        aria-label={`Search ${activeTab.toLowerCase()} in archive`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={getPlaceholder()}
        className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-9 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear archive search"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
