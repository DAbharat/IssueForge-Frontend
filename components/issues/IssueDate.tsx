"use client"

import { CalendarDays, Clock3 } from "lucide-react"

export type IssueDateProps = {
  createdAt: string
  updatedAt: string
}

export default function IssueDate({
  createdAt,
  updatedAt,
}: IssueDateProps) {
  return (
    <section className="w-full overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="border-b border-[#262626] px-5 py-3.5">
        <h2 className="text-[13.5px] font-medium text-[#EDEDED]">Dates</h2>
      </div>

      <div className="divide-y divide-[#262626]">
        <div className="flex items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#929292]">
            <CalendarDays className="h-3.5 w-3.5 text-[#666666]" aria-hidden="true" />
            <span>Created</span>
          </div>
          <span className="font-mono text-[12px] tabular-nums text-[#EDEDED]">
            {createdAt}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#929292]">
            <Clock3 className="h-3.5 w-3.5 text-[#666666]" aria-hidden="true" />
            <span>Updated</span>
          </div>
          <span className="font-mono text-[12px] tabular-nums text-[#EDEDED]">
            {updatedAt}
          </span>
        </div>
      </div>
    </section>
  )
}
