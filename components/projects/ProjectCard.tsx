"use client"

import { ChevronRight, CircleDot, Users } from "lucide-react"

type ProjectCardProps = {
  id?: string | number
  title: string
  description?: string
  lead_name?: string
  issueCount?: number
  memberCount?: number
  onClick?: () => void
}

function truncateText(value?: string, maxLength = 110) {
  if (!value) return "No description provided."

  const trimmed = value.trim()
  if (trimmed.length <= maxLength) return trimmed

  return `${trimmed.slice(0, maxLength).trim()}...`
}

export default function ProjectCard({
  id,
  title,
  description,
  lead_name,
  issueCount = 0,
  memberCount = 0,
  onClick,
}: ProjectCardProps) {
  const safeTitle = title?.trim() || "Untitled project"
  const projectInitial = safeTitle.charAt(0).toUpperCase()
  const leadLabel = lead_name || "Unknown lead"
  const leadInitials = lead_name
    ? lead_name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("")
    : "U"

  const cardBody = (
    <>
      <div className="flex flex-1 flex-col px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#101010] text-[13px] font-medium text-[#EDEDED]"
            >
              {projectInitial}
            </span>
            <h3 className="min-w-0 truncate text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
              {safeTitle}
            </h3>
          </div>
          <ChevronRight
            aria-hidden="true"
            className="mt-1.5 h-4 w-4 shrink-0 text-[#666666] transition-transform group-hover:translate-x-0.5 group-hover:text-[#299DE6]"
          />
        </div>

        <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[#929292]">
          {truncateText(description, 110)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#262626] px-5 py-3 text-[12px] text-[#929292]">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[10px] font-medium text-[#EDEDED]"
          >
            {leadInitials}
          </span>
          <span className="truncate">
            Lead: <span className="text-[#EDEDED]">{leadLabel}</span>
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3.5 tabular-nums text-[#929292]">
          <span className="inline-flex items-center gap-1">
            <CircleDot className="h-3.5 w-3.5 text-[#666666]" aria-hidden="true" />
            <span>{issueCount}</span>
            <span className="sr-only">issues</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-[#666666]" aria-hidden="true" />
            <span>{memberCount}</span>
            <span className="sr-only">members</span>
          </span>
        </div>
      </div>
    </>
  )

  const containerClasses =
    "group flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#151515] text-left transition-colors hover:border-[#666666] hover:bg-[#202020]"

  if (onClick) {
    return (
      <button
        id={id ? String(id) : undefined}
        type="button"
        onClick={onClick}
        className={`${containerClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]`}
      >
        {cardBody}
      </button>
    )
  }

  return (
    <article id={id ? String(id) : undefined} className={containerClasses}>
      {cardBody}
    </article>
  )
}
