"use client"

import { AlertCircle, ChevronLeft, ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import ProfileHeader from "@/components/profile/ProfileHeader"
import ProfileTabs, { type ProfileTabKey } from "@/components/profile/ProfileTabs"
import WorkspaceCard from "@/components/workspaces/WorkspaceCard"
import ProfileProjectCard from "@/components/profile/ProfileProjectCard"
import ProfileIssueCard from "@/components/profile/ProfileIssueCard"
import { useProfile } from "@/hooks/use-profile"
import { Button } from "@/components/ui/button"

const ITEMS_PER_PAGE = 4

const TAB_META: Record<
  ProfileTabKey,
  { title: string; description: string; columnLabel: string }
> = {
  Workspaces: {
    title: "Workspaces",
    description: "Workspaces you belong to across IssueForge.",
    columnLabel: "Workspace",
  },
  Projects: {
    title: "Projects",
    description: "Projects you lead across your active workspaces.",
    columnLabel: "Project",
  },
  Issues: {
    title: "Issues",
    description: "Issues assigned to you, created by you, or in your projects.",
    columnLabel: "Issue",
  },
}

function SkeletonRows({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-label={label} className="divide-y divide-[#262626]">
      <div className="px-6 py-3 text-xs text-[#929292]">{label}</div>
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="flex items-center justify-between gap-4 px-6 py-4"
        >
          <div className="space-y-2">
            <div className="h-4 w-44 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
            <div className="h-3 w-32 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
          </div>
          <div className="h-4 w-16 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
        </div>
      ))}
    </div>
  )
}

export default function ProfilePage() {
  const router = useRouter()
  const {
    profile,
    projects,
    issues,
    isLoading,
    isLoadingDetails,
    error,
    refetch,
  } = useProfile({
    includeDetails: true,
  })
  const [activeTab, setActiveTab] = useState<ProfileTabKey>("Workspaces")
  const [currentPage, setCurrentPage] = useState(1)

  const handleTabChange = (tab: ProfileTabKey) => {
    setActiveTab(tab)
    setCurrentPage(1)
  }

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header>
          <h1 className="text-[22px] font-medium tracking-[-0.02em] text-[#EDEDED]">
            Profile
          </h1>
          <p className="mt-1 text-[13.5px] text-[#929292]">
            Loading your account details...
          </p>
        </header>

        <div
          aria-busy="true"
          className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
        >
          <div className="flex items-center gap-3.5 border-b border-[#262626] px-6 py-5">
            <div className="h-11 w-11 animate-pulse rounded-full bg-[#202020] motion-reduce:animate-none" />
            <div className="space-y-2">
              <div className="h-4 w-36 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
              <div className="h-3 w-24 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
            </div>
          </div>
          <div className="grid grid-cols-1 divide-y divide-[#262626] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="space-y-2 px-6 py-4">
                <div className="h-3 w-16 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
                <div className="h-4 w-28 animate-pulse rounded bg-[#202020] motion-reduce:animate-none" />
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
          <SkeletonRows label="Loading profile activity..." />
        </div>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header>
          <h1 className="text-[22px] font-medium tracking-[-0.02em] text-[#EDEDED]">
            Profile
          </h1>
        </header>

        <div
          role="alert"
          className="flex flex-col items-start gap-4 rounded-xl border border-red-500/40 bg-red-950/30 p-6 text-[13.5px] text-red-200"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
            />
            <p>{error || "Unable to load your profile right now."}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="h-11 rounded-lg border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] hover:border-[#666666] hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
            >
              Try again
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => router.push("/login")}
              className="h-11 rounded-lg border-red-500/40 bg-transparent px-4 text-[13px] font-medium text-red-100 hover:bg-red-950/50 hover:text-red-100 focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
            >
              Go to sign in
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const displayName = profile.fullname || profile.username || "User"
  const workspaceItems = Array.isArray(profile.workspaces) ? profile.workspaces : []
  const projectItems = Array.isArray(projects) ? projects : []
  const issueItems = Array.isArray(issues) ? issues : []
  const tabMeta = TAB_META[activeTab]

  const totalItems =
    activeTab === "Projects"
      ? projectItems.length
      : activeTab === "Issues"
        ? issueItems.length
        : workspaceItems.length

  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems)
  const showPagination =
    !(isLoadingDetails && (activeTab === "Projects" || activeTab === "Issues")) &&
    totalItems > ITEMS_PER_PAGE

  const pagedWorkspaces = workspaceItems.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  const pagedProjects = projectItems.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  const pagedIssues = issueItems.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const renderListHeader = () => (
    <div className="hidden border-b border-[#262626] text-[12px] font-medium text-[#929292] sm:flex">
      <div className="flex-1 px-6 py-2.5">{tabMeta.columnLabel}</div>
      <div className="w-48 shrink-0 border-l border-[#262626] px-6 py-2.5 text-right">
        Details
      </div>
    </div>
  )

  const renderTabContent = () => {
    if (activeTab === "Projects") {
      if (isLoadingDetails) {
        return <SkeletonRows label="Loading projects..." />
      }

      if (projectItems.length === 0) {
        return (
          <div className="px-6 py-12 text-center">
            <p className="text-[14px] font-medium text-[#EDEDED]">
              No projects yet
            </p>
            <p className="mt-1 text-[13px] text-[#929292]">
              Projects you lead across your workspaces will appear here.
            </p>
          </div>
        )
      }

      return (
        <>
          {renderListHeader()}
          <div className="divide-y divide-[#262626]">
            {pagedProjects.map((project) => (
              <ProfileProjectCard
                key={String(project.id)}
                id={project.id}
                name={project.name}
                leadName={project.lead_name}
                workspaceName={project.workspace_name}
                createdAt={project.created_at}
                onClick={() => {
                  if (!project.id) return
                  router.push(`/projects/${encodeURIComponent(String(project.id))}`)
                }}
              />
            ))}
          </div>
        </>
      )
    }

    if (activeTab === "Issues") {
      if (isLoadingDetails) {
        return <SkeletonRows label="Loading issues..." />
      }

      if (issueItems.length === 0) {
        return (
          <div className="px-6 py-12 text-center">
            <p className="text-[14px] font-medium text-[#EDEDED]">
              No issues yet
            </p>
            <p className="mt-1 text-[13px] text-[#929292]">
              Issues assigned to or created by you will appear here.
            </p>
          </div>
        )
      }

      return (
        <>
          {renderListHeader()}
          <div className="divide-y divide-[#262626]">
            {pagedIssues.map((issue) => (
              <ProfileIssueCard
                key={String(issue.id)}
                id={issue.id}
                title={issue.title}
                workspaceName={issue.workspace_name}
                labels={issue.labels}
                createdAt={issue.created_at}
                onClick={
                  issue.id && issue.project_id
                    ? () => {
                        router.push(
                          `/projects/${encodeURIComponent(String(issue.project_id))}/issues/${encodeURIComponent(String(issue.id))}`
                        )
                      }
                    : undefined
                }
              />
            ))}
          </div>
        </>
      )
    }

    if (workspaceItems.length === 0) {
      return (
        <div className="px-6 py-12 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            No workspaces yet
          </p>
          <p className="mt-1 text-[13px] text-[#929292]">
            Open your workspaces view to create one or accept an invitation.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/workspace")}
            className="mt-4 h-11 rounded-lg border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] hover:border-[#666666] hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:ring-2 focus-visible:ring-[#299DE6] sm:h-9"
          >
            Open workspaces
          </Button>
        </div>
      )
    }

    return (
      <>
        {renderListHeader()}
        <div className="divide-y divide-[#262626]">
          {pagedWorkspaces.map((workspace) => {
            const workspaceId = workspace.id ?? ""
            const role =
              typeof workspace.role === "string" ? workspace.role : undefined
            const isOwnerOrAdmin = Boolean(
              role && ["admin", "owner"].includes(role.toLowerCase())
            )

            return (
              <WorkspaceCard
                key={String(workspaceId)}
                id={workspaceId}
                name={workspace.name || "Workspace"}
                createdAt={workspace.created_at}
                ownerName={isOwnerOrAdmin ? displayName : undefined}
                role={role}
                onClick={() => {
                  if (!workspaceId) return
                  router.push(
                    `/workspace?workspaceId=${encodeURIComponent(String(workspaceId))}`
                  )
                }}
              />
            )
          })}
        </div>
      </>
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header>
        <h1 className="text-[22px] font-medium tracking-[-0.02em] text-[#EDEDED]">
          Profile
        </h1>
        <p className="mt-1 text-[13.5px] text-[#929292]">
          Account overview and your active workspaces, projects, and issues.
        </p>
      </header>

      <ProfileHeader
        id={String(profile.id ?? "")}
        fullname={displayName}
        username={profile.username || "user"}
        email={profile.email}
        createdAt={profile.created_at || ""}
        workspaceName={[]}
        workspaceCount={workspaceItems.length}
        projectCount={projectItems.length}
        issueCount={issueItems.length}
        isLoadingDetails={isLoadingDetails}
      />

      <section
        aria-labelledby="profile-activity-title"
        className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] px-6 py-5">
          <div>
            <h2
              id="profile-activity-title"
              className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]"
            >
              {tabMeta.title}
            </h2>
            <p className="mt-1 text-[13px] text-[#929292]">
              {tabMeta.description}
            </p>
          </div>

          <ProfileTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            counts={{
              Workspaces: workspaceItems.length,
              Projects: isLoadingDetails ? undefined : projectItems.length,
              Issues: isLoadingDetails ? undefined : issueItems.length,
            }}
          />
        </div>

        <div
          role="tabpanel"
          id={`profile-panel-${activeTab.toLowerCase()}`}
          aria-labelledby={`profile-tab-${activeTab.toLowerCase()}`}
        >
          {renderTabContent()}
        </div>

        {showPagination ? (
          <nav
            aria-label={`${tabMeta.title} pagination`}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] px-6 py-4"
          >
            <p className="text-[12.5px] tabular-nums text-[#929292]">
              Showing {startIndex + 1} to {endIndex} of {totalItems}
            </p>

            <div className="flex items-center gap-2">
              <span className="mr-1 font-mono text-xs tabular-nums text-[#929292]">
                {safePage} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                aria-label="Previous page"
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-[12.5px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-40 sm:h-8"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safePage >= totalPages}
                aria-label="Next page"
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-[12.5px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-40 sm:h-8"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </nav>
        ) : null}
      </section>
    </div>
  )
}
