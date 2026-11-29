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
  const content = (
    <>
      <div className="min-w-0 flex-1 space-y-1">
        <h3
          className="truncate text-[14px] font-medium text-[#F4F4F5]"
          title={title}
        >
          {title}
        </h3>
        {subtitle ? <div className="min-w-0">{subtitle}</div> : null}
      </div>

      <div className="flex shrink-0 items-center gap-4">
        {(id !== undefined && id !== null) || date ? (
          <div className="flex flex-col items-end gap-0.5 text-right tabular-nums">
            {id !== undefined && id !== null ? (
              <span className="font-mono text-xs font-medium text-[#A1A1AA]">
                #{String(id)}
              </span>
            ) : null}
            {date ? (
              <span className="text-xs text-[#8E8E98]">{date}</span>
            ) : null}
          </div>
        ) : null}

        {onClick ? (
          <ChevronRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#8E8E98] transition-colors group-hover:text-[#F4F4F5]"
          />
        ) : null}
      </div>
    </>
  )

  if (!onClick) {
    return (
      <div className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left">
        {content}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#141418] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DDE1E5]"
    >
      {content}
    </button>
  )
}

