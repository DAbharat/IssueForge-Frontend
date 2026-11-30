export const GITHUB_REPO_URL = "https://github.com/DAbharat/IssueForge"

export type BoardStatusKey = "todo" | "in_progress" | "done"
export type IssuePriorityKey = "high" | "medium" | "low"

export type ShowcaseIssue = {
  id: number
  key: string
  title: string
  description: string
  status: BoardStatusKey
  priority: IssuePriorityKey
  label: string
  labelColor: string
  assigneeInitials: string
  assigneeName: string
  dueDate: string
  assignedToMe: boolean
  createdByMe: boolean
  attachmentName?: string
  latestReply?: {
    author: string
    text: string
    time: string
  }
}

export const HEADER_NAV_LINKS = [
  { label: "Workflow", href: "#how-it-works", external: false },
  { label: "Access & Analytics", href: "#access", external: false },
  { label: "Architecture", href: "#engineering", external: false },
  { label: "GitHub", href: GITHUB_REPO_URL, external: true },
] as const

export const SHOWCASE_INITIAL_ISSUES: ShowcaseIssue[] = [
  {
    id: 148,
    key: "IF-148",
    title: "Implement JWT token rotation",
    description:
      "Rotate short-lived session tokens across concurrent API calls without interrupting active tabs.",
    status: "in_progress",
    priority: "high",
    label: "auth",
    labelColor: "#299DE6",
    assigneeInitials: "AK",
    assigneeName: "Backend Lead",
    dueDate: "Nov 04",
    assignedToMe: true,
    createdByMe: true,
    attachmentName: "token-flow.png",
    latestReply: {
      author: "Frontend Lead",
      text: "Retry interceptor verified across parallel calls.",
      time: "6m ago",
    },
  },
  {
    id: 146,
    key: "IF-146",
    title: "Fix Redis connection timeout",
    description:
      "Recover stalled cache pool sockets automatically while keeping project reads responsive.",
    status: "todo",
    priority: "high",
    label: "cache",
    labelColor: "#FBBF24",
    assigneeInitials: "MR",
    assigneeName: "Systems",
    dueDate: "Nov 05",
    assignedToMe: false,
    createdByMe: true,
    latestReply: {
      author: "Systems",
      text: "Health probe interval lowered to 5s on idle pools.",
      time: "22m ago",
    },
  },
  {
    id: 143,
    key: "IF-143",
    title: "Add workspace role permissions",
    description:
      "Enforce Owner, Admin and Member role checks across workspace rename and member invites.",
    status: "in_progress",
    priority: "medium",
    label: "access",
    labelColor: "#34D399",
    assigneeInitials: "KP",
    assigneeName: "Platform",
    dueDate: "Nov 07",
    assignedToMe: true,
    createdByMe: false,
    attachmentName: "role-matrix.svg",
  },
  {
    id: 140,
    key: "IF-140",
    title: "Improve API response validation",
    description:
      "Return consistent field-level validation messages for invalid issue priority payloads.",
    status: "todo",
    priority: "medium",
    label: "api",
    labelColor: "#299DE6",
    assigneeInitials: "TS",
    assigneeName: "Core API",
    dueDate: "Nov 09",
    assignedToMe: false,
    createdByMe: true,
  },
  {
    id: 136,
    key: "IF-136",
    title: "Implement issue activity history",
    description:
      "Log title, status, priority, assignee and due date transitions cleanly in project timelines.",
    status: "done",
    priority: "low",
    label: "audit",
    labelColor: "#929292",
    assigneeInitials: "AK",
    assigneeName: "Backend Lead",
    dueDate: "Oct 26",
    assignedToMe: true,
    createdByMe: false,
  },
]

export const BOARD_COLUMN_META: Record<
  BoardStatusKey,
  { label: string; nextStatus: BoardStatusKey }
> = {
  todo: {
    label: "To do",
    nextStatus: "in_progress",
  },
  in_progress: {
    label: "In progress",
    nextStatus: "done",
  },
  done: {
    label: "Done",
    nextStatus: "todo",
  },
}

export type WorkflowStageId = "boards" | "discussion" | "audit" | "invitations"

export type WorkflowStageItem = {
  id: WorkflowStageId
  title: string
  heading: string
  description: string
  metaLabel: string
  badge: string
}

export const WORKFLOW_STAGE_ITEMS: WorkflowStageItem[] = [
  {
    id: "boards",
    title: "Kanban & Scoped Issues",
    heading: "Structure work across projects without losing focus",
    description:
      "Organize issues with Backlog, Todo, In Progress, Done and Canceled states, four priority levels, due dates and project-scoped labels.",
    metaLabel: "Backend API · Assigned & Created views",
    badge: "Issue Lifecycle",
  },
  {
    id: "discussion",
    title: "Threaded Replies & Files",
    heading: "Keep specs, discussions and attachments beside the ticket",
    description:
      "Collaborate through nested comment threads and upload screenshots or files directly on issues and comments.",
    metaLabel: "IF-148 · token-flow.png + 2 replies",
    badge: "Collaboration",
  },
  {
    id: "audit",
    title: "Automatic Activity Timeline",
    heading: "Every transition stays legible to the whole project",
    description:
      "Title edits, status moves, priority updates, reassignments and due date changes write automatically to project and issue timelines.",
    metaLabel: "Chronological ledger · Issue & project history",
    badge: "Audit Trail",
  },
  {
    id: "invitations",
    title: "Invitations & Quiet Inbox",
    heading: "Invite teammates cleanly and only see signals that matter",
    description:
      "Send Pending workspace invitations by email or username and receive unread updates for assignments, status changes and replies.",
    metaLabel: "Zero self-noise · Mark all read",
    badge: "Team Signals",
  },
]

export const ANALYTICS_SERIES = [
  { day: "Mon", completed: 4, active: 7 },
  { day: "Tue", completed: 6, active: 8 },
  { day: "Wed", completed: 5, active: 6 },
  { day: "Thu", completed: 9, active: 5 },
  { day: "Fri", completed: 7, active: 4 },
] as const

export const STATUS_DISTRIBUTION = [
  { label: "Done", widthPercent: 38, color: "#299DE6" },
  { label: "In Progress", widthPercent: 28, color: "#EDEDED" },
  { label: "Todo", widthPercent: 22, color: "#929292" },
  { label: "Backlog", widthPercent: 12, color: "#666666" },
] as const

export const ROLE_PERMISSION_ROWS = [
  { action: "Delete workspace", owner: true, admin: false, member: false },
  { action: "Promote admins", owner: true, admin: false, member: false },
  { action: "Rename & invite members", owner: true, admin: true, member: false },
  { action: "Create projects", owner: true, admin: true, member: true },
  { action: "Create & update issues", owner: true, admin: true, member: true },
] as const

export const INVITE_PREVIEW_ITEMS = [
  { id: "inv-1", target: "rachel.dev", role: "Admin", status: "Pending" as const },
  { id: "inv-2", target: "darius@coreapi.io", role: "Member", status: "Accepted" as const },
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
    name: "Q3 Sandbox",
    scope: "Workspace",
    archivedAt: "Oct 14",
  },
  {
    id: "arc-3",
    name: "IF-112 · OAuth session cleanup",
    scope: "Issue",
    archivedAt: "Oct 09",
  },
] as const

export const TEAM_HIGHLIGHT_PILLARS = [
  {
    title: "Scoped",
    subtitle: "Isolated teams & project leads",
  },
  {
    title: "Audited",
    subtitle: "Automatic change history",
  },
  {
    title: "Reversible",
    subtitle: "Safe archive & restore",
  },
] as const

export type EngineeringNodeId =
  | "gateway"
  | "roles"
  | "storage"
  | "cache"
  | "workers"
  | "telemetry"

export type EngineeringItem = {
  id: EngineeringNodeId
  label: string
  tier: string
  detail: string
  pathSegment: number
}

export const ENGINEERING_ITEMS: EngineeringItem[] = [
  {
    id: "gateway",
    label: "Go REST API",
    tier: "Routing Layer",
    detail: "Modular HTTP handlers enforcing tenant and project isolation across every request.",
    pathSegment: 0,
  },
  {
    id: "roles",
    label: "Server-verified roles",
    tier: "Authorization",
    detail: "Owner, Admin and Member checks verified server-side across workspaces and projects.",
    pathSegment: 1,
  },
  {
    id: "storage",
    label: "PostgreSQL persistence",
    tier: "Relational Store",
    detail: "Transactional integrity for issues, comments, custom hex labels, invitations and audit logs.",
    pathSegment: 2,
  },
  {
    id: "cache",
    label: "Redis cache & rate control",
    tier: "Fast Reads",
    detail: "Short-lived handoff exchange, responsive project caches and tiered request throttling.",
    pathSegment: 1,
  },
  {
    id: "workers",
    label: "Async notification queue",
    tier: "Background Delivery",
    detail: "Worker queues dispatch relevant assignments and comment replies without self-notifications.",
    pathSegment: 3,
  },
  {
    id: "telemetry",
    label: "Prometheus observability",
    tier: "Metrics",
    detail: "Structured request rate, latency histograms and handler health metrics built in.",
    pathSegment: 2,
  },
]
