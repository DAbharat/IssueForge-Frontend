"use client"

type Workspace = {
  id: string
  name: string
}

type ProfileHeaderProps = {
  id: string
  fullname: string
  username: string
  email?: string
  createdAt: string
  workspaceName: Workspace[]
  workspaceCount?: number
  projectCount?: number
  issueCount?: number
  isLoadingDetails?: boolean
}

function getMemberSince(createdAt: string): number | null {
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime()) || date.getFullYear() <= 1970) {
    return null
  }
  return date.getFullYear()
}

export default function ProfileHeader({
  fullname,
  username,
  email,
  createdAt,
  workspaceCount = 0,
  projectCount = 0,
  issueCount = 0,
  isLoadingDetails = false,
}: ProfileHeaderProps) {
  const memberSince = getMemberSince(createdAt)
  const displayName = fullname?.trim() || "User"
  const displayUsername = username?.trim().replace(/^@/, "") || ""
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U"

  return (
    <section
      aria-label="Account summary"
      className="shrink-0 overflow-hidden rounded-xl border border-[#1E1E24] bg-[#0B0B0D]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E24] px-5 py-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDE1E5] text-sm font-semibold text-[#09090B]"
          >
            {initials}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-[16px] font-medium tracking-[-0.01em] text-[#F4F4F5]">
              {displayName}
            </h2>
            {displayUsername ? (
              <p className="truncate text-[13px] text-[#A1A1AA]">
                @{displayUsername}
              </p>
            ) : null}
          </div>
        </div>

        {memberSince ? (
          <p className="text-[13px] tabular-nums text-[#A1A1AA]">
            Member since {memberSince}
          </p>
        ) : null}
      </div>

      <dl className="grid grid-cols-1 divide-y divide-[#1E1E24] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-5 py-3.5">
          <dt className="text-xs text-[#A1A1AA]">Email</dt>
          <dd className="mt-1 truncate text-[13.5px] font-medium text-[#F4F4F5]">
            {email?.trim() || "Not provided"}
          </dd>
        </div>

        <div className="px-5 py-3.5">
          <dt className="text-xs text-[#A1A1AA]">Workspaces</dt>
          <dd className="mt-1 font-mono text-[13.5px] font-medium tabular-nums text-[#F4F4F5]">
            {workspaceCount}
          </dd>
        </div>

        <div className="px-5 py-3.5">
          <dt className="text-xs text-[#A1A1AA]">Projects and issues</dt>
          <dd className="mt-1 text-[13.5px] font-medium tabular-nums text-[#F4F4F5]">
            {isLoadingDetails
              ? "Loading..."
              : `${projectCount} ${projectCount === 1 ? "project" : "projects"}, ${issueCount} ${issueCount === 1 ? "issue" : "issues"}`}
          </dd>
        </div>
      </dl>
    </section>
  )
}
