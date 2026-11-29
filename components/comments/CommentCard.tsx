"use client"

import { Check, CornerDownLeft, Pencil, Trash2, X } from "lucide-react"
import { useState, type ReactNode } from "react"
import type { Attachment } from "@/services/attachments.service"

export type CommentCardProps = {
  authorName: string
  authorUsername: string
  authorInitials: string
  authorAvatar?: string
  content: string
  relativeTime: string
  commentId: string | number
  isAuthor?: boolean
  isEdited?: boolean
  attachments?: Attachment[]
  isUpdating?: boolean
  replyCount?: number
  isRepliesOpen?: boolean
  onToggleReplies?: () => void
  replyComposer?: ReactNode
  children?: ReactNode
  onReply?: () => void
  onEdit?: (commentId: string | number, content: string) => Promise<void>
  onDelete?: (commentId: string | number) => Promise<void>
}

export default function CommentCard({
  authorName,
  authorUsername,
  authorInitials,
  authorAvatar,
  content,
  relativeTime,
  commentId,
  isAuthor = false,
  isEdited = false,
  attachments = [],
  isUpdating = false,
  replyCount = 0,
  isRepliesOpen = false,
  onToggleReplies,
  replyComposer,
  children,
  onReply,
  onEdit,
  onDelete,
}: CommentCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(content)

  async function handleEdit() {
    if (!onEdit || editContent.trim().length < 3) return
    await onEdit(commentId, editContent)
    setIsEditing(false)
  }

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-[#262626] bg-[#151515] px-5 py-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {authorAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={authorAvatar}
              alt={authorName}
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-full border border-[#262626] object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[10px] font-medium text-[#EDEDED]"
            >
              {authorInitials}
            </div>
          )}

          <span className="truncate text-[13px] font-medium text-[#EDEDED]">
            {authorName}
          </span>
          <span className="truncate text-[12px] text-[#929292]">
            @{authorUsername}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[11px] tabular-nums text-[#929292]">
            {relativeTime}
          </span>
          {isAuthor && !isEditing && (
            <>
              <button
                type="button"
                aria-label="Edit comment"
                onClick={() => setIsEditing(true)}
                disabled={isUpdating}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Delete comment"
                onClick={() => onDelete?.(commentId)}
                disabled={isUpdating}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-red-950/40 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-2.5">
          <textarea
            aria-label="Edit comment text"
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
            disabled={isUpdating}
            className="min-h-20 w-full resize-y rounded-lg border border-[#262626] bg-[#101010] px-3 py-2 text-[13.5px] text-[#EDEDED] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setEditContent(content)
                setIsEditing(false)
              }}
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>Cancel</span>
            </button>
            <button
              type="button"
              onClick={handleEdit}
              disabled={isUpdating || editContent.trim().length < 3}
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Check className="h-3 w-3" aria-hidden="true" />
              <span>Save</span>
            </button>
          </div>
        </div>
      ) : (
        <p className="whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-[#EDEDED]">
          {content}{" "}
          {isEdited && (
            <span className="text-[11.5px] text-[#929292]">(edited)</span>
          )}
        </p>
      )}

      {attachments.length > 0 && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {attachments.map(
            (attachment) =>
              attachment.url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={attachment.id}
                  src={attachment.url}
                  alt={attachment.original_name || "Comment attachment"}
                  className="max-h-40 w-full rounded-lg border border-[#262626] bg-[#101010] object-cover"
                />
              )
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={onReply}
          className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
        >
          <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reply</span>
        </button>

        {replyCount > 0 && (
          <button
            type="button"
            onClick={onToggleReplies}
            className="inline-flex h-7 cursor-pointer items-center rounded-md px-2 text-[12px] font-medium text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            {replyCount} {replyCount === 1 ? "reply" : "replies"}
          </button>
        )}
      </div>

      {replyComposer}

      {isRepliesOpen && children && (
        <div className="ml-3 border-l border-[#262626] pl-3 sm:ml-6 sm:pl-4">
          <div className="space-y-3">{children}</div>
        </div>
      )}
    </article>
  )
}
