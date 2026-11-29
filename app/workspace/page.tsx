"use client"

import { Search, Plus, Trash2 } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useMemo, useState } from "react"
import { useDebounce } from "@/hooks/use-debounce"

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"

import ProjectCard from "@/components/projects/ProjectCard"
import CreateProjectCard, { type CreateProjectPayload } from "@/components/projects/CreateProjectCard"
import WorkspaceMembersOverview, {
  type WorkspaceMemberOverviewItem,
} from "@/components/workspace-members/WorkspaceMembersOverview"
import WorkspaceMembersDialog from "@/components/workspace-members/WorkspaceMembersDialog"
import WorkspaceMembersCard from "@/components/workspace-members/WorkspaceMembersCard"
import WorkspaceTabs, { WORKSPACE_TABS, type WorkspaceTabKey } from "@/components/workspace/WorkspaceTab"
import WorkspaceDetails from "@/components/workspace/WorkspaceDetails"
import WorkspaceInvitations from "@/components/workspace/WorkspaceInvitations"
import PendingWorkspaceInvitations from "@/components/workspace/PendingWorkspaceInvitations"
import { WorkspaceAnalyticsDashboard } from "@/components/analytics/WorkspaceAnalyticsDashboard"
import { useProfile } from "@/hooks/use-profile"
import { useWorkspaceSwitcher } from "@/hooks/use-workspace-switcher"
import { useWorkspaceInvitations } from "@/hooks/use-workspace-invitations"
import { usePendingInvitations } from "@/hooks/use-pending-invitations"
import { createProject, listProjectsByLead, type Project } from "@/services/projects.service"
import { listWorkspaceMembers, removeWorkspaceMember, promoteWorkspaceMember, type WorkspaceMember } from "@/services/workspaceMembers.service"
import { updateWorkspaceName, getWorkspaceById, deleteWorkspace, type Workspace } from "@/services/workspaces.service"
import { listProjectIssues } from "@/services/issues.service"
import { listProjectMembers } from "@/services/projectMembers.service"
import { toast } from "@/components/ui/toast"

function WorkspaceContent() {
  const searchParams = useSearchParams()
  const { profile, isLoading: profileLoading } = useProfile()
  const { activeWorkspace } = useWorkspaceSwitcher()
  const [workspaceName, setWorkspaceName] = useState("Workspace")
  const [workspaceId, setWorkspaceId] = useState<string | number | null>(null)
  const [workspaceDetails, setWorkspaceDetails] = useState<Workspace | null>(null)
  const [projects, setProjects] = useState<(Project & { issueCount?: number; memberCount?: number })[]>([])
  const [isLoadingProjects, setIsLoadingProjects] = useState(false)
  const [members, setMembers] = useState<WorkspaceMemberOverviewItem[]>([])
  const [isLoadingMembers, setIsLoadingMembers] = useState(false)
  const [showCreateProject, setShowCreateProject] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [showMembersDialog, setShowMembersDialog] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeletingWorkspace, setIsDeletingWorkspace] = useState(false)
  const [projectSearch, setProjectSearch] = useState("")
  const debouncedProjectSearch = useDebounce(projectSearch, 300)

  const tabParam = searchParams.get("tab")
  const [activeTab, setActiveTab] = useState<WorkspaceTabKey>(() => {
    if (tabParam && (WORKSPACE_TABS as readonly string[]).includes(tabParam)) {
      return tabParam as WorkspaceTabKey
    }
    return "General"
  })

  const router = useRouter()

  // Keep activeTab in sync with query parameter changes (from sidebar, navbar, etc.)
  useEffect(() => {
    const currentTabParam = searchParams.get("tab")
    if (currentTabParam && (WORKSPACE_TABS as readonly string[]).includes(currentTabParam)) {
      setActiveTab(currentTabParam as WorkspaceTabKey)
    }
  }, [searchParams])

  const handleTabChange = (tab: WorkspaceTabKey) => {
    setActiveTab(tab)
    const currentWsId = workspaceId ?? searchParams.get("workspaceId")
    const query = currentWsId ? `workspaceId=${currentWsId}&tab=${tab}` : `tab=${tab}`
    router.replace(`/workspace?${query}`, { scroll: false })
  }

  useEffect(() => {
    if (!profile?.workspaces || profile.workspaces.length === 0) return

    const selectedWorkspaceId = searchParams.get("workspaceId")
    const storedWorkspaceId = typeof window !== "undefined" ? window.localStorage.getItem("activeWorkspaceId") : null

    const targetId = selectedWorkspaceId ?? storedWorkspaceId ?? (activeWorkspace?.id ? String(activeWorkspace.id) : null)

    const matchingWorkspace =
      targetId !== null && targetId !== undefined
        ? profile.workspaces.find((workspace) => String(workspace.id) === String(targetId))
        : undefined

    const chosenWorkspace = matchingWorkspace ?? activeWorkspace ?? profile.workspaces[0]

    if (chosenWorkspace?.name) {
      setWorkspaceName(chosenWorkspace.name)
    }

    if (chosenWorkspace?.id) {
      setWorkspaceId(chosenWorkspace.id)
    }
  }, [profile, searchParams, activeWorkspace])

  useEffect(() => {
    if (activeWorkspace?.id) {
      setWorkspaceId(activeWorkspace.id)
      if (activeWorkspace.name) {
        setWorkspaceName(activeWorkspace.name)
      }
    }
  }, [activeWorkspace?.id, activeWorkspace?.name])

  useEffect(() => {
    if (typeof workspaceId !== "string" && typeof workspaceId !== "number") return

    const activeWorkspaceId: string | number = workspaceId
    let cancelled = false

    async function loadData() {
      setIsLoadingProjects(true)
      setIsLoadingMembers(true)

      try {
        const [fetchedProjects, wsDetails] = await Promise.all([
          listProjectsByLead(activeWorkspaceId).catch(() => []),
          getWorkspaceById(activeWorkspaceId).catch(() => null)
        ])

        if (!cancelled) {
          const projectList = Array.isArray(fetchedProjects) ? fetchedProjects : []

          // Fetch stats for all projects concurrently
          const projectsWithStats = await Promise.all(
            projectList.map(async (p) => {
              try {
                const [issues, members] = await Promise.all([
                  listProjectIssues(p.id).catch(() => []),
                  listProjectMembers(p.id).catch(() => [])
                ])
                return {
                  ...p,
                  issueCount: Array.isArray(issues) ? issues.length : 0,
                  memberCount: Array.isArray(members) ? members.length : 0
                }
              } catch {
                return { ...p, issueCount: 0, memberCount: 0 }
              }
            })
          )

          setProjects(projectsWithStats)
          if (wsDetails) {
            setWorkspaceDetails(wsDetails)
          }
        }

        const memberMap = new Map<string | number, WorkspaceMemberOverviewItem>()

        // 1. Load direct workspace members
        try {
          const wsMembers = await listWorkspaceMembers(activeWorkspaceId)
          if (Array.isArray(wsMembers)) {
            wsMembers.forEach((member: WorkspaceMember) => {
              const userId = member.user_id ?? member.id
              if (userId === undefined || userId === null) return
              const fullname = member.fullname || member.username || "Member"
              const initials =
                fullname
                  .split(/\s+/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part.charAt(0).toUpperCase())
                  .join("") || "M"

              memberMap.set(String(userId), {
                id: userId,
                fullname,
                username: member.username,
                initials,
                role: member.role,
                status: "active",
                email: member.email,
                joined_at: member.joined_at || member.created_at,
                isCurrentUser: profile?.id ? String(userId) === String(profile.id) : false,
              })
            })
          }
        } catch {
          // ignore error fetching workspace members
        }

        if (!cancelled) {
          setMembers(Array.from(memberMap.values()))
        }
      } catch {
        if (!cancelled) {
          setProjects([])
          setMembers([])
        }
      } finally {
        if (!cancelled) {
          setIsLoadingProjects(false)
          setIsLoadingMembers(false)
        }
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [workspaceId])

  const emptyProjects = !isLoadingProjects && projects.length === 0

  const filteredProjects = useMemo(() => {
    const q = debouncedProjectSearch.trim().toLowerCase()
    if (!q) return projects
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    )
  }, [projects, debouncedProjectSearch])

  async function handleCreateProject(payload: CreateProjectPayload) {
    if (!workspaceId) return
    setIsCreating(true)
    try {
      await createProject(workspaceId, {
        name: payload.name,
        description: payload.description,
      })
      toast.success("Project created", `Project "${payload.name}" was created successfully.`)
      setShowCreateProject(false)
      // Refresh project list
      const updated = await listProjectsByLead(workspaceId)
      const projectList = Array.isArray(updated) ? updated : []
      const projectsWithStats = await Promise.all(
        projectList.map(async (p) => {
          try {
            const [issues, members] = await Promise.all([
              listProjectIssues(p.id).catch(() => []),
              listProjectMembers(p.id).catch(() => [])
            ])
            return {
              ...p,
              issueCount: Array.isArray(issues) ? issues.length : 0,
              memberCount: Array.isArray(members) ? members.length : 0
            }
          } catch {
            return { ...p, issueCount: 0, memberCount: 0 }
          }
        })
      )
      setProjects(projectsWithStats)
    } catch (err) {
      toast.error("Failed to create project", err instanceof Error ? err.message : "An error occurred while creating project.")
    } finally {
      setIsCreating(false)
    }
  }

  async function handleDeleteWorkspace() {
    if (!workspaceId) return
    setIsDeletingWorkspace(true)
    try {
      await deleteWorkspace(workspaceId)
      toast.success("Workspace deleted", `Workspace "${workspaceName}" was deleted successfully.`)
      router.push("/")
    } catch (err) {
      toast.error("Failed to delete workspace", err instanceof Error ? err.message : "An error occurred while deleting workspace.")
    } finally {
      setIsDeletingWorkspace(false)
      setShowDeleteConfirm(false)
    }
  }

  async function handleSaveWorkspaceDetails(name: string, description: string) {
    if (!workspaceId) return
    try {
      await updateWorkspaceName(workspaceId, {
        name,
        description
      })
      setWorkspaceName(name)
      if (workspaceDetails) {
        setWorkspaceDetails({ ...workspaceDetails, name, description })
      }
      toast.success("Workspace updated", "Workspace details updated successfully.")
    } catch (err) {
      toast.error("Failed to update workspace", err instanceof Error ? err.message : "An error occurred while updating workspace.")
    }
  }

  const currentMember = members.find(
    (m) => m.isCurrentUser || (profile?.id && String(m.id) === String(profile.id))
  )
  const memberRole = currentMember?.role?.toLowerCase() ?? ""

  const activeWsRole = (() => {
    if (activeWorkspace?.id && String(activeWorkspace.id) === String(workspaceId)) {
      return activeWorkspace.role?.toLowerCase() ?? ""
    }
    const ws = profile?.workspaces?.find((w) => String(w.id) === String(workspaceId))
    return ws?.role?.toLowerCase() ?? ""
  })()

  const nameMatchRole = (() => {
    const ws = profile?.workspaces?.find((w) => w.name === workspaceName)
    return ws?.role?.toLowerCase() ?? ""
  })()

  const isAdmin = Boolean(
    memberRole === "admin" ||
    memberRole === "owner" ||
    activeWsRole === "admin" ||
    activeWsRole === "owner" ||
    nameMatchRole === "admin" ||
    nameMatchRole === "owner"
  )

  const {
    pendingInvitations,
    acceptedMembers,
    rejectedInvitations,
    isLoading: isLoadingInvitations,
    cancellingId,
    invitingId,
    cancelInvite,
    reInvite,
  } = useWorkspaceInvitations(workspaceId)
  const {
    invitations: receivedInvitations,
    isLoading: isLoadingReceivedInvitations,
    updatingId: updatingReceivedInvitationId,
    error: receivedInvitationError,
    accept: acceptReceivedInvitation,
    decline: declineReceivedInvitation,
  } = usePendingInvitations()

  useEffect(() => {
    if (!profileLoading && !isLoadingMembers && members.length > 0 && !isAdmin && activeTab === "Danger Zone") {
      setActiveTab("General")
    }
  }, [profileLoading, isLoadingMembers, members.length, isAdmin, activeTab])

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#262626] bg-[#151515] text-lg font-medium text-[#EDEDED]"
        >
          {workspaceName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-[22px] font-medium tracking-[-0.02em] text-[#EDEDED]">
            {workspaceName}
          </h1>
          <p className="mt-0.5 truncate text-[14px] text-[#929292]">
            {workspaceDetails?.description || "This is the main workspace for the team."}
          </p>
        </div>
      </div>

      <WorkspaceTabs activeTab={activeTab} onTabChange={handleTabChange} isAdmin={isAdmin} />

      <section className="space-y-6">
        {activeTab === "General" && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Workspace Details */}
              <WorkspaceDetails
                workspaceId={workspaceId}
                initialName={workspaceName}
                initialDescription={workspaceDetails?.description || ""}
                isAdmin={isAdmin}
                onSave={handleSaveWorkspaceDetails}
              />

              {/* Workspace Members */}
              <div className="col-span-1 h-full">
                <WorkspaceMembersCard
                  members={members.slice(0, 5).map(m => ({
                    id: m.id ?? m.username ?? m.fullname,
                    fullname: m.fullname,
                    username: m.username,
                    initials: m.initials,
                    role: m.role,
                    status: m.status,
                    isCurrentUser: profile?.id ? String(m.id) === String(profile.id) : false,
                  }))}
                  totalMembers={members.length}
                  onManageClick={() => setShowMembersDialog(true)}
                />
              </div>
            </div>

            {/* Workspace Actions */}
            {isAdmin && (
              <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
                <div className="border-b border-[#262626] px-6 py-5">
                  <h2 className="text-[15px] font-medium text-[#EDEDED]">Workspace Actions</h2>
                  <p className="mt-1 text-[13px] text-[#929292]">
                    Destructive actions affecting the entire workspace.
                  </p>
                </div>

                <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-400">
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-medium text-[#EDEDED]">Delete workspace</h3>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#929292]">
                        Permanently remove this workspace and all its projects, issues, and members.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 px-4 text-[13px] font-medium text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
                  >
                    Delete workspace
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        {activeTab === "Members" && (
          <WorkspaceMembersOverview
            members={members}
            activeCount={members.filter((member) => member.status === "active").length}
            pendingCount={members.filter((member) => member.status === "pending").length}
            onManageMembers={() => handleTabChange("Invitations")}
            onShowAllMembers={() => setShowMembersDialog(true)}
          />
        )}

        {activeTab === "Projects" && (
          <div className="space-y-6">
            <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
              <div className="flex flex-col gap-4 border-b border-[#262626] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-[15px] font-medium text-[#EDEDED]">Projects</h2>
                  <p className="mt-1 text-[13px] text-[#929292]">
                    Manage projects in this workspace.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateProject(true)}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Create project</span>
                </button>
              </div>

              <div className="px-6 py-4">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    aria-label="Search projects"
                    placeholder="Search projects..."
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] pl-9 pr-4 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
                  />
                </div>
              </div>
            </section>

            {profileLoading || isLoadingProjects ? (
              <div className="rounded-xl border border-[#262626] bg-[#151515] px-6 py-12 text-center text-[13px] text-[#929292]">
                Loading projects...
              </div>
            ) : emptyProjects ? (
              <div className="rounded-xl border border-[#262626] bg-[#151515] px-6 py-12 text-center">
                <h3 className="text-[15px] font-medium text-[#EDEDED]">No projects yet</h3>
                <p className="mt-1 text-[13px] text-[#929292]">
                  Create your first project to organize issues and members.
                </p>
                <button
                  type="button"
                  onClick={() => setShowCreateProject(true)}
                  className="mt-5 inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Create project</span>
                </button>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="rounded-xl border border-[#262626] bg-[#151515] px-6 py-12 text-center text-[13px] text-[#929292]">
                No projects match your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => router.push(`/projects/${project.id}`)}
                    className="block w-full rounded-xl text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
                  >
                    <ProjectCard
                      id={project.id}
                      title={project.name || "Untitled project"}
                      description={project.description}
                      lead_name={project.lead_name || (project.lead_id ? `User #${project.lead_id}` : "Unknown lead")}
                      issueCount={project.issueCount || 0}
                      memberCount={project.memberCount || 0}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "Invitations" && isAdmin && (
          <WorkspaceInvitations
            workspaceId={workspaceId}
            isAdmin={isAdmin}
            currentUserId={profile?.id}
            currentUsername={profile?.username}
            pendingInvitations={pendingInvitations}
            acceptedMembers={acceptedMembers}
            rejectedInvitations={rejectedInvitations}
            isLoading={isLoadingInvitations}
            cancellingId={cancellingId}
            invitingId={invitingId}
            onCancelInvite={cancelInvite}
            onReInvite={reInvite}
          />
        )}

        {activeTab === "Invitations" && !isAdmin && (
          <PendingWorkspaceInvitations
            invitations={receivedInvitations}
            isLoading={isLoadingReceivedInvitations}
            updatingId={updatingReceivedInvitationId}
            error={receivedInvitationError}
            onAccept={acceptReceivedInvitation}
            onDecline={declineReceivedInvitation}
          />
        )}

        {activeTab === "Analytics" && isAdmin && workspaceId && (
          <WorkspaceAnalyticsDashboard
            workspaceId={workspaceId}
            workspaceName={workspaceName}
          />
        )}

        {activeTab === "Danger Zone" && isAdmin && (
          <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
            <div className="border-b border-[#262626] px-6 py-5">
              <h2 className="text-[15px] font-medium text-red-400">Danger Zone</h2>
              <p className="mt-1 text-[13px] text-[#929292]">These actions cannot be undone.</p>
            </div>

            <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-400">
                  <Trash2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-medium text-[#EDEDED]">Delete workspace</h3>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#929292]">
                    Permanently remove this workspace and all its data. This action is irreversible.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 px-4 text-[13px] font-medium text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] sm:h-9"
              >
                Delete workspace
              </button>
            </div>
          </section>
        )}
      </section>

      {isAdmin && (
        <AlertDialog
          open={showDeleteConfirm}
          onOpenChange={(open) => {
            if (!open && !isDeletingWorkspace) setShowDeleteConfirm(false)
          }}
        >
          <AlertDialogContent className="overflow-hidden border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-none">
            <AlertDialogHeader className="px-6 pt-6">
              <AlertDialogTitle className="text-[16px] font-medium text-[#EDEDED]">
                Delete workspace?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[13px] text-[#929292]">
                Are you sure you want to permanently delete{" "}
                <span className="font-medium text-[#EDEDED]">{workspaceName}</span>? This will
                remove all projects, issues, members, and data associated with this workspace.
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-4 border-t border-[#262626] px-6 py-4">
              <AlertDialogCancel
                className="h-9 border border-[#262626] bg-[#202020] text-[13px] text-[#EDEDED] hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                disabled={isDeletingWorkspace}
              >
                Keep workspace
              </AlertDialogCancel>
              <button
                type="button"
                disabled={isDeletingWorkspace}
                onClick={handleDeleteWorkspace}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 px-4 text-[13px] font-medium text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeletingWorkspace ? "Deleting..." : "Yes, delete workspace"}
              </button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      {/* Create Project Modal Overlay */}
      {showCreateProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isCreating) {
              setShowCreateProject(false)
            }
          }}
        >
          <div className="w-full max-w-xl">
            <CreateProjectCard
              isSubmitting={isCreating}
              onCancel={() => {
                if (!isCreating) setShowCreateProject(false)
              }}
              onSubmit={handleCreateProject}
            />
          </div>
        </div>
      )}

      {/* ── All Members Dialog ── */}
      {showMembersDialog && (
        <WorkspaceMembersDialog
          members={members.map((m) => ({
            id: m.id,
            fullname: m.fullname,
            username: m.username ?? "",
            initials: m.initials,
            role: m.role,
            status: m.status ?? "active",
            email: m.email,
            joined_at: m.joined_at,
          }))}
          onClose={() => setShowMembersDialog(false)}
          isAdmin={isAdmin}
          currentUserId={profile?.id}
          onPromote={async (member) => {
            if (!workspaceId) return
            const uid = member.user_id ?? member.id
            if (uid === undefined || uid === null) return
            try {
              await promoteWorkspaceMember(workspaceId, uid)
              toast.success("Member promoted", `${member.fullname || "Member"} is now an admin.`)
              const wsMembers = await listWorkspaceMembers(workspaceId)
              if (Array.isArray(wsMembers)) {
                setMembers(
                  wsMembers.map((m: WorkspaceMember) => {
                    const fullname = m.fullname || m.username || "Member"
                    const initials =
                      fullname
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((p) => p.charAt(0).toUpperCase())
                        .join("") || "M"
                    return {
                      id: m.user_id ?? m.id,
                      fullname,
                      username: m.username,
                      initials,
                      role: m.role,
                      status: "active" as const,
                      email: m.email,
                      joined_at: m.joined_at || m.created_at
                    }
                  })
                )
              }
            } catch (err) {
              toast.error("Failed to promote member", err instanceof Error ? err.message : "Could not promote member.")
            }
          }}
          onRemove={async (member) => {
            if (!workspaceId) return
            const uid = member.user_id ?? member.id
            if (uid === undefined || uid === null) return
            try {
              await removeWorkspaceMember(workspaceId, uid)
              toast.success("Member removed", `${member.fullname || "Member"} was removed from the workspace.`)
              // Refresh member list
              const wsMembers = await listWorkspaceMembers(workspaceId)
              if (Array.isArray(wsMembers)) {
                setMembers(
                  wsMembers.map((m: WorkspaceMember) => {
                    const fullname = m.fullname || m.username || "Member"
                    const initials =
                      fullname
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((p) => p.charAt(0).toUpperCase())
                        .join("") || "M"
                    return {
                      id: m.user_id ?? m.id,
                      fullname,
                      username: m.username,
                      initials,
                      role: m.role,
                      status: "active" as const,
                      email: m.email,
                      joined_at: m.joined_at || m.created_at
                    }
                  })
                )
              }
            } catch (err) {
              toast.error("Failed to remove member", err instanceof Error ? err.message : "Could not remove member.")
            }
          }}
        />
      )}
    </div>
  )
}

export default function WorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-6xl space-y-6 text-[#929292]">
          <div className="h-11 w-56 animate-pulse rounded-xl border border-[#262626] bg-[#151515]" />
          <div className="h-64 animate-pulse rounded-xl border border-[#262626] bg-[#151515]" />
        </div>
      }
    >
      <WorkspaceContent />
    </Suspense>
  )
}