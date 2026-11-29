"use client"

import type { DateRangeDays } from "@/hooks/use-analytics"

type AnalyticsDateFilterProps = {
  days: DateRangeDays
  onSelect: (days: DateRangeDays) => void
  disabled?: boolean
}

const RANGES: { label: string; value: DateRangeDays }[] = [
  { label: "7D", value: 7 },
  { label: "14D", value: 14 },
  { label: "30D", value: 30 },
  { label: "90D", value: 90 },
]

export function AnalyticsDateFilter({
  days,
  onSelect,
  disabled = false,
}: AnalyticsDateFilterProps) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-lg border border-[#262626] bg-[#101010] p-1"
      role="group"
      aria-label="Analytics date range filter"
    >
      {RANGES.map((range) => {
        const isSelected = days === range.value

        return (
          <button
            key={range.value}
            type="button"
            disabled={disabled}
            aria-pressed={isSelected}
            onClick={() => onSelect(range.value)}
            className={[
              "inline-flex h-8 items-center justify-center rounded-md border px-2.5 text-[12.5px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-7",
              isSelected
                ? "border-[#299DE6]/50 bg-[#299DE6]/15 text-[#EDEDED]"
                : "border-transparent text-[#929292] hover:bg-[#202020] hover:text-[#EDEDED]",
              disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            ].join(" ")}
          >
            {range.label}
          </button>
        )
      })}
    </div>
  )
}
