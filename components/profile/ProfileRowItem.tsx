"use client"

import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"

type ProfileRowItemProps = {
  title: string
  subtitle?: ReactNode
  id?: string | number
  date?: string | null
  onClick?: () => void
}

export default function ProfileRowItem({
  title,
  subtitle,
  id,
  date,
  onClick,
}: ProfileRowItemProps) {
  const hasMetadata = (id !== undefined && id !== null) || Boolean(date) || Boolean(onClick)

  const leftCol = (
    <div className="min-w-0 flex-1 space-y-1 px-6 py-4">
      <h3
        className="truncate text-[14px] font-medium text-[#EDEDED]"
        title={title}
      >
        {title}
      </h3>
      {subtitle ? <div className="min-w-0">{subtitle}</div> : null}
    </div>
  )

  const rightCol = hasMetadata ? (
    <div className="flex shrink-0 items-center justify-between gap-4 px-6 pb-4 sm:w-48 sm:justify-end sm:border-l sm:border-[#262626] sm:py-4">
      {(id !== undefined && id !== null) || date ? (
        <div className="flex flex-col sm:items-end gap-0.5 sm:text-right tabular-nums">
          {id !== undefined && id !== null ? (
            <span className="font-mono text-xs font-medium text-[#929292]">
              #{String(id)}
            </span>
          ) : null}
          {date ? (
            <span className="text-xs text-[#929292]">{date}</span>
          ) : null}
        </div>
      ) : null}

      {onClick ? (
        <ChevronRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#666666] transition-colors group-hover:text-[#299DE6]"
        />
      ) : null}
    </div>
  ) : null

  if (!onClick) {
    return (
      <div className="flex min-h-[64px] w-full flex-col justify-between text-left sm:flex-row sm:items-stretch">
        {leftCol}
        {rightCol}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[64px] w-full flex-col justify-between text-left transition-colors hover:bg-[#202020] focus-visible:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6] sm:flex-row sm:items-stretch"
    >
      {leftCol}
      {rightCol}
    </button>
  )
}
