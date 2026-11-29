"use client"

import ProfileRowItem from "@/components/profile/ProfileRowItem"

type WorkspaceCardProps = {
  id?: string | number
  name: string
  createdAt?: string
  ownerName?: string
  role?: string
  onClick?: () => void
}

function formatJoinedDate(value?: string) {
  if (!value) return null

  const date = new Date(value)
  if (Number.isNaN(date.getTime()) || date.getFullYear() <= 1970) {
    return null
  }

  return `Joined ${date.toLocaleString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })}`
}

export default function WorkspaceCard({
  id,
  name,
  createdAt,
  ownerName,
  role,
  onClick,
}: WorkspaceCardProps) {
  const workspaceName = name?.trim() || "Workspace"
  const owner = ownerName?.trim()
  const formattedDate = formatJoinedDate(createdAt)
  const subtitleText =
    owner && role
      ? `Owner: ${owner} / Role: ${role.toLowerCase()}`
      : owner
        ? `Owner: ${owner}`
        : role
          ? `Role: ${role.toLowerCase()}`
          : "Workspace member"

  return (
    <ProfileRowItem
      title={workspaceName}
      subtitle={
        <p className="truncate text-[12.5px] capitalize text-[#A1A1AA]">
          {subtitleText}
        </p>
      }
      id={id}
      date={formattedDate}
      onClick={onClick}
    />
  )
}
