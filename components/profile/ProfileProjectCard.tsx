"use client"

import ProfileRowItem from "@/components/profile/ProfileRowItem"

type ProfileProjectCardProps = {
  id?: string | number
  name: string
  leadName?: string
  workspaceName?: string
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

export default function ProfileProjectCard({
  id,
  name,
  leadName,
  workspaceName,
  createdAt,
  onClick,
}: ProfileProjectCardProps) {
  const projectName = name?.trim() || "Project"
  const lead = leadName?.trim() || "Unassigned"
  const workspace = workspaceName?.trim()
  const formattedDate = formatCreationDate(createdAt)
  const subtitleText = workspace
    ? `Workspace: ${workspace} / Lead: ${lead}`
    : `Lead: ${lead}`

  return (
    <ProfileRowItem
      title={projectName}
      subtitle={
        <p className="truncate text-[12.5px] text-[#929292]">{subtitleText}</p>
      }
      id={id}
      date={formattedDate}
      onClick={onClick}
    />
  )
}
