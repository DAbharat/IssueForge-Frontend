export const GITHUB_REPO_URL = "https://github.com/DAbharat/IssueForge"

export type BoardStatusKey = "todo" | "in_progress" | "done"
export type IssuePriorityKey = "high" | "medium" | "low"
export type ProjectKey = "backend" | "web"

export type ShowcaseIssue = {
  id: number
  projectKey: ProjectKey
  key: string
  title: string
  status: BoardStatusKey
  priority: IssuePriorityKey
  label: string
  assigneeInitials: string
  assigneeName: string
  dueDate: string
}

export const HEADER_NAV_LINKS = [
  { label: "Features", href: "#features", external: false },
  { label: "How it works", href: "#how-it-works", external: false },
  { label: "GitHub", href: GITHUB_REPO_URL, external: true },
] as const

export const SHOWCASE_PROJECTS: Record<
  ProjectKey,
  { name: string; lead: string; description: string }
> = {
  backend: {
    name: "Backend API",
    lead: "Backend Lead",
    description: "Authentication, issue workflows and activity audit trails.",
  },
  web: {
    name: "Web Client",
    lead: "Frontend Lead",
    description: "Issue boards, project filters, analytics and archive recovery.",
  },
}

export const SHOWCASE_INITIAL_ISSUES: ShowcaseIssue[] = [
  {
    id: 148,
    projectKey: "backend",
    key: "IF-148",
    title: "Implement JWT token rotation",
    status: "in_progress",
    priority: "high",
    label: "auth",
    assigneeInitials: "AK",
    assigneeName: "Backend Lead",
    dueDate: "Nov 04",
  },
  {
    id: 146,
    projectKey: "backend",
    key: "IF-146",
    title: "Fix Redis connection timeout",
    status: "todo",
    priority: "high",
    label: "cache",
    assigneeInitials: "MR",
    assigneeName: "Systems",
    dueDate: "Nov 05",
  },
  {
    id: 143,
    projectKey: "backend",
    key: "IF-143",
    title: "Add workspace role permissions",
    status: "in_progress",
    priority: "medium",
    label: "access",
    assigneeInitials: "KP",
    assigneeName: "Platform",
    dueDate: "Nov 07",
  },
  {
    id: 140,
    projectKey: "backend",
    key: "IF-140",
    title: "Improve API response validation",
    status: "todo",
    priority: "medium",
    label: "api",
    assigneeInitials: "TS",
    assigneeName: "Core API",
    dueDate: "Nov 09",
  },
  {
    id: 136,
    projectKey: "backend",
    key: "IF-136",
    title: "Implement issue activity history",
    status: "done",
    priority: "low",
    label: "audit",
    assigneeInitials: "AK",
    assigneeName: "Backend Lead",
    dueDate: "Oct 26",
  },
  {
    id: 151,
    projectKey: "web",
    key: "IF-151",
    title: "Add project label batch selector",
    status: "in_progress",
    priority: "high",
    label: "labels",
    assigneeInitials: "KP",
    assigneeName: "Frontend Lead",
    dueDate: "Nov 03",
  },
  {
    id: 149,
    projectKey: "web",
    key: "IF-149",
    title: "Restore soft-deleted issues in Archive",
    status: "todo",
    priority: "medium",
    label: "archive",
    assigneeInitials: "TS",
    assigneeName: "Product UI",
    dueDate: "Nov 08",
  },
  {
    id: 144,
    projectKey: "web",
    key: "IF-144",
    title: "Support Assigned to me quick view",
    status: "done",
    priority: "low",
    label: "issues",
    assigneeInitials: "KP",
    assigneeName: "Frontend Lead",
    dueDate: "Oct 27",
  },
]

export const BOARD_COLUMN_META: Record<
  BoardStatusKey,
  { label: string; nextStatus: BoardStatusKey; nextActionLabel: string }
> = {
  todo: {
    label: "To do",
    nextStatus: "in_progress",
    nextActionLabel: "Start",
  },
  in_progress: {
    label: "In progress",
    nextStatus: "done",
    nextActionLabel: "Complete",
  },
  done: {
    label: "Done",
    nextStatus: "todo",
    nextActionLabel: "Reopen",
  },
}

export const SHOWCASE_PRIORITY_META: Record<
  IssuePriorityKey,
  { label: string; bars: 1 | 2 | 3 }
> = {
  high: { label: "High", bars: 3 },
  medium: { label: "Medium", bars: 2 },
  low: { label: "Low", bars: 1 },
}

export const ROLE_PERMISSION_ROWS = [
  { action: "Delete workspace", owner: true, admin: false, member: false },
  { action: "Promote admins", owner: true, admin: false, member: false },
  { action: "Invite members", owner: true, admin: true, member: false },
  { action: "Create projects", owner: true, admin: true, member: true },
  { action: "Create and edit issues", owner: true, admin: true, member: true },
] as const

export const ARCHIVE_PREVIEW_ITEMS = [
  {
    id: "arc-1",
    name: "Legacy Billing API",
    scope: "Project",
    archivedAt: "Oct 21",
  },
  {
    id: "arc-2",
    name: "Q3 Release Sandbox",
    scope: "Workspace",
    archivedAt: "Oct 14",
  },
] as const

export const ACTIVITY_FEED_ROWS = [
  {
    id: "ev-1",
    initials: "AK",
    text: "Moved IF-148 from To do to In progress",
    time: "14m",
  },
  {
    id: "ev-2",
    initials: "KP",
    text: "Assigned IF-143 to Platform",
    time: "1h",
  },
  {
    id: "ev-3",
    initials: "MR",
    text: "Set priority to High on IF-146",
    time: "3h",
  },
  {
    id: "ev-4",
    initials: "TS",
    text: "Replied on IF-148 token rotation thread",
    time: "Yesterday",
  },
] as const

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Create or join a workspace",
    description:
      "Start a workspace for your organization or join an existing team through a secure invitation.",
  },
  {
    step: "02",
    title: "Organize projects and issues",
    description:
      "Create projects, assign leads, add team members and track work using structured issues.",
  },
  {
    step: "03",
    title: "Track progress and collaborate",
    description:
      "Move issues through their lifecycle, discuss changes and follow project activity.",
  },
] as const

export const ENGINEERING_ITEMS = [
  {
    label: "Go backend",
    detail: "Modular REST API with clean domain boundaries and tenant isolation.",
  },
  {
    label: "PostgreSQL persistence",
    detail: "Relational storage for workspaces, project memberships, issues and audit history.",
  },
  {
    label: "Redis caching & rate limiting",
    detail: "Cache invalidation on updates paired with distributed route rate limits.",
  },
  {
    label: "Role-based authorization",
    detail: "Server-checked Owner, Admin and Member permissions across every workspace route.",
  },
  {
    label: "Background job processing",
    detail: "Async workers handling attachment cleanup and lifecycle notifications.",
  },
  {
    label: "Prometheus observability",
    detail: "Request rate, error count and latency metrics across API handlers.",
  },
] as const
