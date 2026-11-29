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
      className="shrink-0 overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] px-6 py-5">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#299DE6]/40 bg-[#299DE6]/10 text-sm font-medium text-[#299DE6]"
          >
            {initials}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
              {displayName}
            </h2>
            {displayUsername ? (
              <p className="mt-0.5 truncate text-[13px] text-[#929292]">
                @{displayUsername}
              </p>
            ) : null}
          </div>
        </div>

        {memberSince ? (
          <span className="inline-flex h-6 shrink-0 items-center rounded-md border border-[#262626] bg-[#202020] px-2.5 text-[12px] tabular-nums text-[#929292]">
            Member since {memberSince}
          </span>
        ) : null}
      </div>

      <dl className="grid grid-cols-1 divide-y divide-[#262626] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-6 py-4">
          <dt className="text-[12px] font-medium text-[#929292]">Email</dt>
          <dd className="mt-1.5 truncate text-[13.5px] font-medium text-[#EDEDED]">
            {email?.trim() || "Not provided"}
          </dd>
        </div>

        <div className="px-6 py-4">
          <dt className="text-[12px] font-medium text-[#929292]">Workspaces</dt>
          <dd className="mt-1.5 font-mono text-[13.5px] font-medium tabular-nums text-[#EDEDED]">
            {workspaceCount}
          </dd>
        </div>

        <div className="px-6 py-4">
          <dt className="text-[12px] font-medium text-[#929292]">Projects and issues</dt>
          <dd className="mt-1.5 text-[13.5px] font-medium tabular-nums text-[#EDEDED]">
            {isLoadingDetails
              ? "Loading..."
              : `${projectCount} ${projectCount === 1 ? "project" : "projects"}, ${issueCount} ${issueCount === 1 ? "issue" : "issues"}`}
          </dd>
        </div>
      </dl>
    </section>
  )
}
