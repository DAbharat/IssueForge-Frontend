"use client"

import { Archive } from "lucide-react"

type ArchiveEmptyStateProps = {
  title: string
  description: string
  isSearching?: boolean
  onClearSearch?: () => void
}

export default function ArchiveEmptyState({
  title,
  description,
  isSearching = false,
  onClearSearch,
}: ArchiveEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[#262626] bg-[#151515] px-6 py-14 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[#666666]">
        <Archive className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-[14px] font-medium text-[#EDEDED]">{title}</h3>
      <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-[#929292]">
        {description}
      </p>
      {isSearching && onClearSearch && (
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
        >
          Clear search
        </button>
      )}
    </div>
  )
}
