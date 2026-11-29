"use client"

import {
  Archive,
  Briefcase,
  ChevronDown,
  FolderKanban,
  LayoutGrid,
  PanelLeft,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react"
import { useState, type ReactNode } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export type SidebarWorkspace = {
  id: string | number
  name: string
  role?: string
}

export type AppSidebarProps = {
  collapsed: boolean
  onToggle: () => void
  mobile?: boolean
  isOpen?: boolean
  onClose?: () => void
  workspaces?: SidebarWorkspace[]
  activeWorkspaceId?: string | number
  onWorkspaceSelect?: (workspace: SidebarWorkspace) => void
}

const ROW_BASE =
  "group relative flex h-10 w-full items-center rounded-lg text-left text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"

const ROW_ACTIVE = "bg-[#202020] text-[#EDEDED]"
const ROW_IDLE = "text-[#929292] hover:bg-[#202020] hover:text-[#EDEDED]"

const SUB_ROW_BASE =
  "flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"

const SUB_ROW_ACTIVE = "bg-[#202020] font-medium text-[#EDEDED]"
const SUB_ROW_IDLE = "font-normal text-[#929292] hover:bg-[#202020] hover:text-[#EDEDED]"

function TreeList({
  className = "",
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div className={["relative pt-1", className].join(" ")}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-1 w-px bg-[#262626]"
      />
      {children}
    </div>
  )
}

function TreeNode({
  last = false,
  children,
}: {
  last?: boolean
  children: ReactNode
}) {
  return (
    <div className="relative py-[3px] pl-5">
      {!last && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 top-0 w-px bg-[#262626]"
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[21px] w-3.5 rounded-bl-[7px] border-b border-l border-[#262626]"
      />
      {children}
    </div>
  )
}

function SidebarLink({
  icon: Icon,
  label,
  collapsed,
  active = false,
  onClick,
}: {
  icon: LucideIcon
  label: string
  collapsed: boolean
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={[
        ROW_BASE,
        collapsed ? "justify-center px-0" : "gap-3 px-2.5",
        active ? ROW_ACTIVE : ROW_IDLE,
      ].join(" ")}
    >
      <Icon
        aria-hidden="true"
        className={[
          "h-4 w-4 shrink-0 transition-colors",
          active ? "text-[#EDEDED]" : "text-[#666666] group-hover:text-[#EDEDED]",
        ].join(" ")}
      />
      {!collapsed && <span className="truncate">{label}</span>}
    </button>
  )
}

function SidebarSection({
  icon: Icon,
  label,
  collapsed,
  open,
  active = false,
  onOpenChange,
  onExpandSidebar,
  children,
}: {
  icon: LucideIcon
  label: string
  collapsed: boolean
  open: boolean
  active?: boolean
  onOpenChange: (open: boolean) => void
  onExpandSidebar: () => void
  children: ReactNode
}) {
  const isOpen = open && !collapsed

  return (
    <Collapsible open={isOpen} onOpenChange={onOpenChange}>
      <CollapsibleTrigger
        title={collapsed ? label : undefined}
        aria-label={collapsed ? label : undefined}
        onClick={(e) => {
          if (collapsed) {
            e.preventDefault()
            onOpenChange(true)
            onExpandSidebar()
          }
        }}
        className={[
          ROW_BASE,
          collapsed ? "justify-center px-0" : "gap-3 px-2.5",
          active && collapsed ? ROW_ACTIVE : ROW_IDLE,
        ].join(" ")}
      >
        <Icon
          aria-hidden="true"
          className={[
            "h-4 w-4 shrink-0 transition-colors",
            active && collapsed
              ? "text-[#EDEDED]"
              : "text-[#666666] group-hover:text-[#EDEDED]",
          ].join(" ")}
        />
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{label}</span>
            <ChevronDown
              aria-hidden="true"
              className={[
                "h-3.5 w-3.5 shrink-0 text-[#666666] transition-transform duration-150",
                isOpen ? "rotate-180" : "",
              ].join(" ")}
            />
          </>
        )}
      </CollapsibleTrigger>

      {!collapsed && (
        <CollapsibleContent>
          <TreeList className="ml-[18px]">{children}</TreeList>
        </CollapsibleContent>
      )}
    </Collapsible>
  )
}

export function AppSidebar({
  collapsed: collapsedProp,
  onToggle,
  mobile = false,
  isOpen = true,
  onClose,
  workspaces = [],
  activeWorkspaceId,
  onWorkspaceSelect,
}: AppSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentTab = searchParams?.get("tab")
  const currentUrlWsId = searchParams?.get("workspaceId")
  const effectiveWorkspaceId = currentUrlWsId || activeWorkspaceId

  const isOverviewActive = pathname === "/overview" || pathname === "/"
  const isArchiveActive = pathname === "/archive"
  const isSettingsActive = pathname === "/profile"

  const isProjectsTabActive = pathname === "/workspace" && currentTab === "Projects"
  const isProjectsSectionActive = pathname.startsWith("/projects") || isProjectsTabActive

  const isInvitesTabActive = pathname === "/workspace" && currentTab === "Invitations"
  const isAnalyticsTabActive = pathname === "/workspace" && currentTab === "Analytics"
  const isWorkspacesSectionActive =
    pathname === "/workspace" &&
    (!currentTab ||
      currentTab === "General" ||
      currentTab === "Members" ||
      currentTab === "Danger Zone" ||
      isInvitesTabActive ||
      isAnalyticsTabActive)

  const isWorkspaceContext =
    pathname.startsWith("/workspace") ||
    pathname.startsWith("/projects") ||
    (!pathname.startsWith("/archive") && !pathname.startsWith("/profile"))

  const [projectsOpen, setProjectsOpen] = useState(true)
  const [workspacesOpen, setWorkspacesOpen] = useState(true)
  const [myWorkspacesOpen, setMyWorkspacesOpen] = useState(true)

  const collapsed = collapsedProp && !mobile

  const handleNavigate = (url: string) => {
    router.push(url)
    if (mobile) onClose?.()
  }

  const handleWorkspaceItemClick = (workspace: SidebarWorkspace) => {
    if (!workspace.id) return
    if (onWorkspaceSelect && workspace.name) {
      onWorkspaceSelect(workspace)
    } else {
      try {
        window.localStorage.setItem("activeWorkspaceId", String(workspace.id))
        if (workspace.name) window.localStorage.setItem("workspaceName", workspace.name)
      } catch {
        // ignore storage errors
      }
      router.push(`/workspace?workspaceId=${workspace.id}&tab=General`)
    }
    if (mobile) onClose?.()
  }

  const targetWsId =
    activeWorkspaceId ?? (workspaces.length > 0 ? workspaces[0]?.id : undefined)

  const primaryNav = (
    <nav aria-label="Primary navigation" className="space-y-2 px-3 py-4">
      <SidebarLink
        icon={LayoutGrid}
        label="Overview"
        collapsed={collapsed}
        active={isOverviewActive}
        onClick={() => handleNavigate("/overview")}
      />

      <SidebarSection
        icon={FolderKanban}
        label="Projects"
        collapsed={collapsed}
        open={projectsOpen}
        active={isProjectsSectionActive}
        onOpenChange={setProjectsOpen}
        onExpandSidebar={onToggle}
      >
        <TreeNode last>
          <button
            type="button"
            aria-current={isProjectsTabActive ? "page" : undefined}
            onClick={() =>
              handleNavigate(
                targetWsId
                  ? `/workspace?workspaceId=${targetWsId}&tab=Projects`
                  : `/workspace?tab=Projects`
              )
            }
            className={[
              SUB_ROW_BASE,
              isProjectsTabActive ? SUB_ROW_ACTIVE : SUB_ROW_IDLE,
            ].join(" ")}
          >
            <span className="truncate">My projects</span>
          </button>
        </TreeNode>
      </SidebarSection>

      <SidebarSection
        icon={Briefcase}
        label="Workspaces"
        collapsed={collapsed}
        open={workspacesOpen}
        active={isWorkspacesSectionActive}
        onOpenChange={setWorkspacesOpen}
        onExpandSidebar={onToggle}
      >
        <TreeNode>
          <button
            type="button"
            aria-current={isInvitesTabActive ? "page" : undefined}
            onClick={() =>
              handleNavigate(
                targetWsId
                  ? `/workspace?workspaceId=${targetWsId}&tab=Invitations`
                  : `/workspace?tab=Invitations`
              )
            }
            className={[
              SUB_ROW_BASE,
              isInvitesTabActive ? SUB_ROW_ACTIVE : SUB_ROW_IDLE,
            ].join(" ")}
          >
            <span className="truncate">Invites</span>
          </button>
        </TreeNode>

        <TreeNode>
          <button
            type="button"
            aria-current={isAnalyticsTabActive ? "page" : undefined}
            onClick={() =>
              handleNavigate(
                targetWsId
                  ? `/workspace?workspaceId=${targetWsId}&tab=Analytics`
                  : `/workspace?tab=Analytics`
              )
            }
            className={[
              SUB_ROW_BASE,
              isAnalyticsTabActive ? SUB_ROW_ACTIVE : SUB_ROW_IDLE,
            ].join(" ")}
          >
            <span className="truncate">Analytics</span>
          </button>
        </TreeNode>

        <TreeNode last>
          <Collapsible open={myWorkspacesOpen} onOpenChange={setMyWorkspacesOpen}>
            <CollapsibleTrigger className={[SUB_ROW_BASE, SUB_ROW_IDLE].join(" ")}>
              <span className="truncate">My workspaces</span>
              <ChevronDown
                aria-hidden="true"
                className={[
                  "h-3.5 w-3.5 shrink-0 text-[#8E8E98] transition-transform duration-150",
                  myWorkspacesOpen ? "rotate-180" : "",
                ].join(" ")}
              />
            </CollapsibleTrigger>

            <CollapsibleContent>
              <TreeList className="ml-3">
                {workspaces.length === 0 ? (
                  <TreeNode last>
                    <div className="flex h-9 items-center px-2.5 text-xs text-[#929292]">
                      No workspaces yet
                    </div>
                  </TreeNode>
                ) : (
                  workspaces.map((workspace, index) => {
                    const name = workspace.name || "Workspace"
                    const isCurrentWs = Boolean(
                      isWorkspaceContext &&
                        effectiveWorkspaceId !== undefined &&
                        effectiveWorkspaceId !== null &&
                        String(workspace.id) === String(effectiveWorkspaceId)
                    )

                    return (
                      <TreeNode
                        key={workspace.id ?? `${name}-${index}`}
                        last={index === workspaces.length - 1}
                      >
                        <button
                          type="button"
                          aria-current={isCurrentWs ? "true" : undefined}
                          onClick={() => handleWorkspaceItemClick(workspace)}
                          className={[
                            SUB_ROW_BASE,
                            isCurrentWs ? SUB_ROW_ACTIVE : SUB_ROW_IDLE,
                          ].join(" ")}
                        >
                          <span className="truncate">{name}</span>
                        </button>
                      </TreeNode>
                    )
                  })
                )}
              </TreeList>
            </CollapsibleContent>
          </Collapsible>
        </TreeNode>
      </SidebarSection>
    </nav>
  )

  const utilityNav = (
    <div className="shrink-0 space-y-1.5 border-t border-[#262626] p-3">
      <SidebarLink
        icon={Archive}
        label="Archive"
        collapsed={collapsed}
        active={isArchiveActive}
        onClick={() => handleNavigate("/archive")}
      />
      <SidebarLink
        icon={Settings}
        label="Settings"
        collapsed={collapsed}
        active={isSettingsActive}
        onClick={() => handleNavigate("/profile")}
      />
    </div>
  )

  if (mobile) {
    return (
      <aside
        aria-label="Sidebar navigation"
        className={[
          "fixed inset-y-0 left-0 z-50 flex h-dvh w-[82vw] max-w-[280px] flex-col border-r border-[#262626] bg-[#111111] text-[#EDEDED] transition-transform duration-200 ease-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#262626] px-4">
          <span className="text-[14.5px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            IssueForge
          </span>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">{primaryNav}</div>
        {utilityNav}
      </aside>
    )
  }

  return (
    <aside
      aria-label="Sidebar navigation"
      className={[
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[#262626] bg-[#111111] text-[#EDEDED] transition-[width] duration-200 md:flex",
        collapsed ? "w-[60px]" : "w-[248px]",
      ].join(" ")}
    >
      <div
        className={[
          "flex h-14 shrink-0 items-center border-b border-[#262626]",
          collapsed ? "justify-center px-2" : "justify-between px-4",
        ].join(" ")}
      >
        {!collapsed && (
          <span className="pl-1.5 text-[14.5px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            IssueForge
          </span>
        )}

        <button
          type="button"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onToggle}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
        >
          <PanelLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">{primaryNav}</div>
      {utilityNav}
    </aside>
  )
}
