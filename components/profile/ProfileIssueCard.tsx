"use client"

import ProfileRowItem from "@/components/profile/ProfileRowItem"

export type ProfileIssueLabel = {
  id?: string | number
  name: string
  color?: string
}

type ProfileIssueCardProps = {
  id?: string | number
  title: string
  workspaceName?: string
  labels?: ProfileIssueLabel[]
  createdAt?: string
  onClick?: () => void
}

function formatCreationDate(value?: string) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime()) || date.getFullYear() <= 1970) return null
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function ProfileIssueCard({
  id,
  title,
  workspaceName,
  labels = [],
  createdAt,
  onClick,
}: ProfileIssueCardProps) {
  const issueTitle = title?.trim() || "Issue"
  const formattedDate = formatCreationDate(createdAt)
  const workspace = workspaceName?.trim()

  const subtitle =
    workspace || labels.length > 0 ? (
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {workspace ? (
          <span className="truncate text-[12.5px] text-[#A1A1AA]">
            {workspace}
          </span>
        ) : null}

        {labels.map((label) => (
          <span
            key={String(label.id || label.name)}
            className="inline-flex max-w-32 items-center gap-1.5 truncate rounded-md border border-[#24242A] bg-[#141418] px-2 py-0.5 text-[11px] font-medium text-[#D4D4D8]"
          >
            {label.color ? (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: label.color }}
              />
            ) : null}
            <span className="truncate">{label.name}</span>
          </span>
        ))}
      </div>
    ) : null

  return (
    <ProfileRowItem
      title={issueTitle}
      subtitle={subtitle}
      id={id}
      date={formattedDate}
      onClick={onClick}
    />
  )
}
