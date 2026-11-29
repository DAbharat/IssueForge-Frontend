"use client"

import { useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertCircle, ArrowLeft, Pencil, Trash2 } from "lucide-react"
import CommentBox from "@/components/comments/CommentBox"
import CommentCard from "@/components/comments/CommentCard"
import IssueActivity, {
  type IssueActivityItem,
} from "@/components/issues/IssueActivity"
import IssueActivityTab, {
  type IssueActivityTabItem,
} from "@/components/issues/IssueActivityTab"
import IssueDate from "@/components/issues/IssueDate"
import IssueDetails, {
  type IssueAttachment,
} from "@/components/issues/IssueDetails"
import IssueStatusAndPriority, {
  type IssuePriority,
  type IssueStatus,
} from "@/components/issues/IssueStatusAndPriority"
import IssueTabs, { type IssueTabKey } from "@/components/issues/IssueTabs"
import {
  ISSUE_PRIORITY_LABELS,
  ISSUE_STATUS_LABELS,
  IssuePriorityBars,
  IssueStatusIndicator,
} from "@/components/issues/issue-indicators"
import {
  getIssueById,
  updateIssueDetails,
  updateIssuePriority,
  updateIssueStatus,
  deleteIssue,
} from "@/services/issues.service"
import { listIssueActivities } from "@/services/activities.service"
import { getProjectById } from "@/services/projects.service"
import { me } from "@/services/account.service"
import {
  createAttachment,
  deleteAttachment,
  listIssueAttachments,
} from "@/services/attachments.service"
import { useComments, type CommentViewModel } from "@/hooks/use-comments"
import { useLabels } from "@/hooks/use-labels"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/toast"

function formatDate(dateString?: string) {
  if (!dateString) return "-"

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(dateString))
}

function normalizeStatus(value?: string): IssueStatus {
  const status = value?.toUpperCase()

  if (status === "DONE") return "DONE"
  if (status === "IN_PROGRESS") return "IN_PROGRESS"
  return "TODO"
}

function normalizePriority(value?: string): IssuePriority {
  const priority = value?.toUpperCase()

  if (priority === "HIGH") return "HIGH"
  if (priority === "MEDIUM") return "MEDIUM"
  return "LOW"
}

function mapActivityType(action?: string): IssueActivityTabItem["type"] {
  const text = (action ?? "").toLowerCase()

  if (text.includes("comment")) return "comment"
  if (text.includes("assignee") || text.includes("assigned")) return "assignee"
  if (text.includes("status")) return "status"
  return "update"
}

export default function IssuePage({
  params,
}: {
  params: Promise<{ projectID: string; issueID: string }>
}) {
  const [projectID, setProjectID] = useState<string | null>(null)
  const [issueID, setIssueID] = useState<string | null>(null)
  const [issueTitle, setIssueTitle] = useState("")
  const [issueDescription, setIssueDescription] = useState("")
  const [status, setStatus] = useState<IssueStatus>("TODO")
  const [priority, setPriority] = useState<IssuePriority>("LOW")
  const [assigneeLabel, setAssigneeLabel] = useState("Unassigned")
  const [projectName, setProjectName] = useState("Project")
  const [createdAt, setCreatedAt] = useState<string | undefined>()
  const [updatedAt, setUpdatedAt] = useState<string | undefined>()
  const [activity, setActivity] = useState<IssueActivityTabItem[]>([])
  const [activeTab, setActiveTab] = useState<IssueTabKey>("Details")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [currentUserId, setCurrentUserId] = useState<string | number | null>(
    null
  )
  const [issueAssigneeId, setIssueAssigneeId] = useState<
    string | number | null
  >(null)
  const [issueCreatedBy, setIssueCreatedBy] = useState<string | number | null>(
    null
  )
  const [projectLeadId, setProjectLeadId] = useState<string | number | null>(
    null
  )
  const [attachments, setAttachments] = useState<IssueAttachment[]>([])
  const [isUploadingAttachment, setIsUploadingAttachment] = useState(false)
  const [deletingAttachmentId, setDeletingAttachmentId] = useState<
    string | null
  >(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [isSavingEdit, setIsSavingEdit] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isDeletingIssue, setIsDeletingIssue] = useState(false)
  const router = useRouter()

  const {
    comments,
    isSubmitting,
    error: commentsError,
    submitComment,
    editComment,
    removeComment,
    reload: reloadComments,
  } = useComments(issueID, currentUserId)
  const {
    projectLabels,
    issueLabels,
    isLoading: isLoadingLabels,
    isUpdating: isUpdatingLabels,
    attachLabels,
    removeLabel,
  } = useLabels(projectID, issueID)
  const [commentText, setCommentText] = useState("")
  const [replyToCommentId, setReplyToCommentId] = useState<
    string | number | null
  >(null)
  const [commentAttachment, setCommentAttachment] = useState<File | null>(null)
  const [expandedCommentIds, setExpandedCommentIds] = useState<Set<string>>(
    new Set()
  )

  useEffect(() => {
    params.then((p) => {
      setProjectID(p.projectID)
      setIssueID(p.issueID)
    })
  }, [params])

  useEffect(() => {
    if (!issueID || !projectID) return

    const resolvedProjectID = projectID
    let cancelled = false

    async function loadIssue() {
      setIsLoading(true)
      setError(null)

      try {
        const resolvedIssueId = issueID
        if (!resolvedIssueId) return

        const [
          issue,
          issueActivities,
          project,
          currentUser,
          issueAttachments,
        ] = await Promise.all([
          getIssueById(resolvedIssueId),
          listIssueActivities(resolvedIssueId),
          getProjectById(resolvedProjectID),
          me(),
          listIssueAttachments(resolvedIssueId),
        ])

        if (cancelled) return

        setIssueTitle(issue.title || "Untitled issue")
        setIssueDescription(issue.description || "")
        setStatus(normalizeStatus(issue.status))
        setPriority(normalizePriority(issue.priority))
        setAssigneeLabel(
          issue.assignee_name ||
            (issue.assigned_to ? `Assignee #${issue.assigned_to}` : "Unassigned")
        )
        setProjectName(project.name)
        setCreatedAt(issue.created_at)
        setUpdatedAt(issue.updated_at)

        setCurrentUserId(currentUser?.id ?? null)
        setIssueAssigneeId(issue.assigned_to ?? null)
        setIssueCreatedBy(issue.created_by ?? issue.creator_id ?? null)
        setProjectLeadId(project.lead_id ?? null)
        setAttachments(
          issueAttachments.map((attachment) => ({
            id: String(attachment.id),
            name: attachment.original_name,
            url: attachment.url,
          }))
        )

        setActivity(
          issueActivities.map((item) => ({
            id: item.id,
            actor:
              item.actor_name ??
              (item.actor_id ? `User #${item.actor_id}` : "System"),
            action: item.activity_type,
            details: item.field_name
              ? `${item.field_name}: ${item.old_value ?? "-"} to ${item.new_value ?? "-"}`
              : undefined,
            type: mapActivityType(item.activity_type),
            timestamp: formatDate(item.created_at),
          }))
        )
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load issue details"
          )
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    loadIssue()

    return () => {
      cancelled = true
    }
  }, [issueID, projectID])

  const activitySidebar = useMemo<IssueActivityItem[]>(
    () =>
      activity.map((item) => ({
        id: item.id,
        actor: item.actor,
        message: item.details ? `${item.action} (${item.details})` : item.action,
        timestamp: item.timestamp,
      })),
    [activity]
  )

  const handleStatusChange = async (nextStatus: IssueStatus) => {
    if (!issueID) return

    const prev = status
    setStatus(nextStatus)

    try {
      await updateIssueStatus(issueID, nextStatus)
      toast.success(
        "Status updated",
        `Issue status set to ${nextStatus.replace("_", " ")}.`
      )
    } catch (err) {
      setStatus(prev)
      toast.error(
        "Failed to update status",
        err instanceof Error ? err.message : "Unable to update issue status."
      )
    }
  }

  const handlePriorityChange = async (nextPriority: IssuePriority) => {
    if (!issueID) return

    const prev = priority
    setPriority(nextPriority)

    try {
      await updateIssuePriority(issueID, nextPriority)
      toast.success("Priority updated", `Issue priority set to ${nextPriority}.`)
    } catch (err) {
      setPriority(prev)
      toast.error(
        "Failed to update priority",
        err instanceof Error ? err.message : "Unable to update issue priority."
      )
    }
  }

  const canEditDetails =
    currentUserId !== null &&
    (String(currentUserId) === String(issueCreatedBy) ||
      String(currentUserId) === String(projectLeadId))

  const isPropertiesLocked =
    currentUserId === null ||
    (String(currentUserId) !== String(issueAssigneeId) &&
      String(currentUserId) !== String(issueCreatedBy) &&
      String(currentUserId) !== String(projectLeadId))

  function handleOpenEditDialog() {
    setEditTitle(issueTitle)
    setEditDescription(issueDescription)
    setIsEditDialogOpen(true)
  }

  async function handleSaveIssueDetails() {
    if (
      !issueID ||
      editTitle.trim().length < 8 ||
      editDescription.trim().length < 10
    ) {
      return
    }

    setIsSavingEdit(true)
    try {
      const updatedIssue = await updateIssueDetails(issueID, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      })
      setIssueTitle(updatedIssue.title)
      setIssueDescription(updatedIssue.description ?? "")
      setUpdatedAt(updatedIssue.updated_at)
      setIsEditDialogOpen(false)
      toast.success("Issue updated", "Issue details saved successfully.")
    } catch (err) {
      toast.error(
        "Failed to update issue",
        err instanceof Error ? err.message : "Unable to update issue details."
      )
    } finally {
      setIsSavingEdit(false)
    }
  }

  async function handleDeleteIssue() {
    if (!issueID || !projectID) return
    setIsDeletingIssue(true)
    try {
      await deleteIssue(issueID)
      toast.success("Issue deleted", "Issue was deleted successfully.")
      router.push(`/projects/${projectID}`)
    } catch (err) {
      toast.error(
        "Failed to delete issue",
        err instanceof Error ? err.message : "Unable to delete issue."
      )
      setIsDeletingIssue(false)
      setIsDeleteDialogOpen(false)
    }
  }

  const handleUploadImages = async (
    images: Array<{ file: File; blob: Blob }>
  ) => {
    if (!issueID) return

    setIsUploadingAttachment(true)
    try {
      const uploaded = await Promise.all(
        images.map(({ file, blob }) => {
          const formData = new FormData()
          formData.append("file", blob, file.name)
          return createAttachment(issueID, formData)
        })
      )
      setAttachments((current) => [
        ...current,
        ...uploaded.map((attachment, index) => ({
          id: String(attachment.id),
          name: attachment.original_name,
          url: attachment.url,
          previewUrl: URL.createObjectURL(images[index].blob),
        })),
      ])
      toast.success("Attachment uploaded", "Image uploaded successfully.")
    } catch (err) {
      toast.error(
        "Upload failed",
        err instanceof Error ? err.message : "Unable to upload attachment."
      )
      throw err
    } finally {
      setIsUploadingAttachment(false)
    }
  }

  const handleDeleteAttachment = async (attachmentId: string) => {
    setDeletingAttachmentId(attachmentId)
    try {
      await deleteAttachment(attachmentId)
      setAttachments((current) =>
        current.filter((attachment) => attachment.id !== attachmentId)
      )
      toast.success("Attachment deleted", "Attachment removed.")
    } catch (err) {
      toast.error(
        "Failed to delete attachment",
        err instanceof Error ? err.message : "Unable to delete attachment."
      )
      throw err
    } finally {
      setDeletingAttachmentId(null)
    }
  }

  async function handleSubmitComment(parentCommentId?: string | number) {
    try {
      const created = await submitComment(commentText, parentCommentId)
      if (!created) return

      if (commentAttachment && issueID) {
        const formData = new FormData()
        formData.append("file", commentAttachment)
        formData.append("comment_id", String(created.id))
        await createAttachment(issueID, formData)
        await reloadComments()
      }

      setCommentText("")
      setReplyToCommentId(null)
      setCommentAttachment(null)
    } catch (err) {
      toast.error(
        "Failed to post comment",
        err instanceof Error ? err.message : "Unable to post comment."
      )
    }
  }

  function toggleCommentReplies(commentId: string | number) {
    setExpandedCommentIds((current) => {
      const next = new Set(current)
      const key = String(commentId)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function renderCommentTree(
    comment: CommentViewModel,
    allComments: CommentViewModel[]
  ): ReactNode {
    const replies = allComments.filter(
      (candidate) => String(candidate.parentCommentId) === String(comment.id)
    )
    const replyComposer =
      replyToCommentId !== null &&
      String(replyToCommentId) === String(comment.id) ? (
        <div className="mt-2">
          <CommentBox
            value={commentText}
            onChange={setCommentText}
            onImageSelect={setCommentAttachment}
            placeholder={`Reply to ${comment.authorName}`}
            selectedFileName={commentAttachment?.name}
            onSubmit={() => handleSubmitComment(comment.id)}
            isSubmitting={isSubmitting}
          />
        </div>
      ) : null

    return (
      <CommentCard
        key={comment.id}
        commentId={comment.id}
        authorName={comment.authorName}
        authorUsername={comment.authorUsername}
        authorInitials={comment.authorInitials}
        content={comment.content}
        relativeTime={comment.relativeTime}
        isAuthor={
          currentUserId !== null &&
          String(comment.authorId) === String(currentUserId)
        }
        isEdited={comment.isEdited}
        attachments={comment.attachments}
        isUpdating={isSubmitting}
        replyCount={replies.length}
        isRepliesOpen={expandedCommentIds.has(String(comment.id))}
        onToggleReplies={() => toggleCommentReplies(comment.id)}
        replyComposer={replyComposer}
        onReply={() => {
          setReplyToCommentId(comment.id)
          setCommentText("")
          setCommentAttachment(null)
          setExpandedCommentIds((current) =>
            new Set(current).add(String(comment.id))
          )
        }}
        onEdit={editComment}
        onDelete={removeComment}
      >
        {replies.map((reply) => renderCommentTree(reply, allComments))}
      </CommentCard>
    )
  }

  const renderTabContent = () => {
    if (activeTab === "Details") {
      return (
        <IssueDetails
          embedded
          title={issueTitle}
          description={issueDescription}
          attachments={attachments}
          labels={issueLabels}
          availableLabels={projectLabels}
          isUploadingAttachment={isUploadingAttachment}
          isLoadingLabels={isLoadingLabels}
          isUpdatingLabels={isUpdatingLabels}
          deletingAttachmentId={deletingAttachmentId}
          onDeleteAttachment={handleDeleteAttachment}
          onAttachLabels={attachLabels}
          onRemoveLabel={removeLabel}
          onUploadImages={handleUploadImages}
        />
      )
    }

    if (activeTab === "Comments") {
      return (
        <div className="flex flex-col gap-5 p-6">
          {commentsError && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-950/20 px-4 py-3 text-[13px] text-red-200"
            >
              {commentsError}
            </div>
          )}

          {replyToCommentId === null && (
            <CommentBox
              value={commentText}
              onChange={setCommentText}
              onImageSelect={setCommentAttachment}
              placeholder="Write a comment"
              selectedFileName={commentAttachment?.name}
              onSubmit={() => handleSubmitComment()}
              isSubmitting={isSubmitting}
            />
          )}

          {comments.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#262626] bg-[#101010] px-6 py-10 text-center">
              <p className="text-[13.5px] font-medium text-[#EDEDED]">
                No comments yet
              </p>
              <p className="mt-1 text-[12.5px] text-[#929292]">
                Start a thread above to discuss implementation or status updates.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {comments
                .filter((comment) => !comment.parentCommentId)
                .map((comment) => renderCommentTree(comment, comments))}
            </div>
          )}
        </div>
      )
    }

    return <IssueActivityTab embedded activities={activity} />
  }

  if (isLoading) {
    return (
      <div aria-live="polite" className="mx-auto w-full max-w-6xl space-y-6">
        <p className="sr-only">Loading issue...</p>
        <div className="h-4 w-44 animate-pulse motion-reduce:animate-none rounded bg-[#202020]" />
        <div className="h-28 animate-pulse motion-reduce:animate-none rounded-xl border border-[#262626] bg-[#151515]" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_310px]">
          <div className="h-80 animate-pulse motion-reduce:animate-none rounded-xl border border-[#262626] bg-[#151515]" />
          <div className="h-72 animate-pulse motion-reduce:animate-none rounded-xl border border-[#262626] bg-[#151515]" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <div
          role="alert"
          className="rounded-xl border border-[#262626] bg-[#151515] px-6 py-12 text-center"
        >
          <AlertCircle
            className="mx-auto h-5 w-5 text-red-400"
            aria-hidden="true"
          />
          <h1 className="mt-3 text-[18px] font-medium text-[#EDEDED]">
            Failed to load issue
          </h1>
          <p className="mt-1 text-[13px] text-[#929292]">{error}</p>
          {projectID && (
            <Link
              href={`/projects/${projectID}`}
              className="mt-5 inline-flex h-9 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Back to project
            </Link>
          )}
        </div>
      </div>
    )
  }

  const assigneeInitials =
    assigneeLabel === "Unassigned"
      ? "U"
      : assigneeLabel
          .split(" ")
          .slice(0, 2)
          .map((part) => part[0])
          .join("")

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-[13px] text-[#929292]"
      >
        {projectID ? (
          <Link
            href={`/projects/${projectID}`}
            className="inline-flex items-center gap-1.5 rounded-md font-medium text-[#929292] transition-colors hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{projectName}</span>
          </Link>
        ) : (
          <span>{projectName}</span>
        )}
        <span aria-hidden="true" className="text-[#666666]">
          /
        </span>
        <span className="font-mono text-[12.5px] tabular-nums text-[#EDEDED]">
          #{issueID}
        </span>
      </nav>

      {/* Issue Header Card */}
      <header className="rounded-xl border border-[#262626] bg-[#151515] px-6 py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-[#929292]">
              <span className="font-mono font-medium tabular-nums text-[#929292]">
                #{issueID}
              </span>
              <span aria-hidden="true" className="text-[#666666]">
                &middot;
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#EDEDED]">
                <IssueStatusIndicator status={status} />
                <span>{ISSUE_STATUS_LABELS[status]}</span>
              </span>
              <span aria-hidden="true" className="text-[#666666]">
                &middot;
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#EDEDED]">
                <IssuePriorityBars priority={priority} />
                <span>{ISSUE_PRIORITY_LABELS[priority]}</span>
              </span>
            </div>

            <h1 className="text-[20px] font-medium leading-snug tracking-[-0.02em] text-[#EDEDED] sm:text-[22px]">
              {issueTitle}
            </h1>
          </div>

          {canEditDetails && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleOpenEditDialog}
                disabled={isSavingEdit}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Pencil className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
                <span>{isSavingEdit ? "Saving..." : "Edit"}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDeleteDialogOpen(true)}
                disabled={isDeletingIssue}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-950/30 px-3.5 text-xs font-medium text-red-300 transition-colors hover:border-red-500/50 hover:bg-red-950/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isDeletingIssue ? "Deleting..." : "Delete"}</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content + Inspector Rail */}
      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_310px]">
        <main className="min-w-0 overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
          <IssueTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            labels={issueLabels}
            commentCount={comments.length}
            activityCount={activity.length}
          />
          <div>{renderTabContent()}</div>
        </main>

        <aside className="min-w-0 space-y-5 lg:sticky lg:top-6 lg:self-start">
          <IssueStatusAndPriority
            status={status}
            priority={priority}
            assignee={{
              initials: assigneeInitials,
              name: assigneeLabel,
            }}
            project={{
              initials: projectName.slice(0, 2).toUpperCase(),
              name: projectName,
            }}
            disabled={isPropertiesLocked}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
          />
          <IssueDate
            createdAt={formatDate(createdAt)}
            updatedAt={formatDate(updatedAt)}
          />
          <IssueActivity activities={activitySidebar} />
        </aside>
      </div>

      {/* Edit Issue Dialog */}
      <Dialog
        open={isEditDialogOpen}
        onOpenChange={(open) => {
          if (!isSavingEdit) setIsEditDialogOpen(open)
        }}
      >
        <DialogContent className="rounded-xl border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:max-w-lg">
          <DialogHeader className="border-b border-[#262626] px-6 py-4">
            <DialogTitle className="text-[15px] font-medium text-[#EDEDED]">
              Edit issue
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#929292]">
              Update the issue title and description.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 px-6 py-5">
            <div className="space-y-2">
              <label
                htmlFor="edit-issue-title"
                className="block text-[13px] font-medium text-[#EDEDED]"
              >
                Title
              </label>
              <input
                id="edit-issue-title"
                value={editTitle}
                onChange={(event) => setEditTitle(event.target.value)}
                disabled={isSavingEdit}
                className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13.5px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none disabled:opacity-50"
              />
              <p className="text-[12px] text-[#929292]">Use 8 to 50 characters.</p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="edit-issue-description"
                className="block text-[13px] font-medium text-[#EDEDED]"
              >
                Description
              </label>
              <textarea
                id="edit-issue-description"
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                disabled={isSavingEdit}
                className="min-h-32 w-full resize-y rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 text-[13.5px] leading-relaxed text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none disabled:opacity-50"
              />
              <p className="text-[12px] text-[#929292]">
                Use 10 to 300 characters.
              </p>
            </div>
          </div>

          <DialogFooter className="border-t border-[#262626] px-6 py-4">
            <button
              type="button"
              onClick={() => setIsEditDialogOpen(false)}
              disabled={isSavingEdit}
              className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveIssueDetails}
              disabled={
                isSavingEdit ||
                editTitle.trim().length < 8 ||
                editDescription.trim().length < 10
              }
              className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isSavingEdit ? "Saving..." : "Save changes"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Issue Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="rounded-xl border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:max-w-md">
          <DialogHeader className="px-6 pt-6">
            <DialogTitle className="text-[15px] font-medium text-[#EDEDED]">
              Delete issue #{issueID}?
            </DialogTitle>
            <DialogDescription className="text-[13px] leading-relaxed text-[#929292]">
              This issue will be removed from the project and moved to the Archive. You can restore it anytime from the Archive page.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 border-t border-[#262626] px-6 py-4 sm:justify-end">
            <button
              type="button"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeletingIssue}
              className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteIssue}
              disabled={isDeletingIssue}
              className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-red-500/40 bg-red-950/50 px-4 text-xs font-medium text-red-200 transition-colors hover:bg-red-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isDeletingIssue ? "Deleting..." : "Delete issue"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
