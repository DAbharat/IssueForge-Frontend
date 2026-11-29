"use client"

import type { LucideIcon } from "lucide-react"

type AnalyticsMetricCardProps = {
  title: string
  value: string | number
  subtext?: string
  icon?: LucideIcon
  trend?: {
    label: string
    isPositive?: boolean
  }
  standalone?: boolean
}

export function AnalyticsMetricCard({
  title,
  value,
  subtext,
  icon: Icon,
  trend,
  standalone = false,
}: AnalyticsMetricCardProps) {
  return (
    <div
      className={[
        "flex flex-col justify-between bg-[#151515] px-6 py-5 transition-colors hover:bg-[#202020]/50",
        standalone ? "rounded-xl border border-[#262626]" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-[#929292]">
          {title}
        </span>
        {Icon && (
          <Icon className="h-4 w-4 shrink-0 text-[#666666]" aria-hidden="true" />
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
        <span className="text-[24px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#EDEDED]">
          {value}
        </span>
        {trend && (
          <span
            className={[
              "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium",
              trend.isPositive
                ? "border-[#299DE6]/35 bg-[#299DE6]/10 text-[#299DE6]"
                : "border-[#262626] bg-[#202020] text-[#EDEDED]",
            ].join(" ")}
          >
            {trend.label}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-[12px] text-[#929292]">{subtext}</p>
      )}
    </div>
  )
}
