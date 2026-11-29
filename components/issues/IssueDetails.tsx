"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Loader2,
  Paperclip,
  Plus,
  Tag,
  Trash2,
  X,
} from "lucide-react"
import ImageUploadWithCrop from "@/components/common/ImageUploadWithCrop"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export type IssueAttachment = {
  id: string
  name: string
  url?: string
  previewUrl?: string
}

export type IssueLabel = {
  id: string | number
  name: string
  color?: string
}

export type IssueDetailsProps = {
  title: string
  description?: string
  attachments?: IssueAttachment[]
  labels?: IssueLabel[]
  availableLabels?: IssueLabel[]
  isUploadingAttachment?: boolean
  isLoadingLabels?: boolean
  isUpdatingLabels?: boolean
  deletingAttachmentId?: string | null
  embedded?: boolean
  onAddLabel?: () => void
  onAttachLabels?: (labelIds: Array<string | number>) => Promise<void>
  onRemoveLabel?: (labelId: string | number) => Promise<void>
  onDeleteAttachment?: (attachmentId: string) => Promise<void>
  /**
   * Called with each image blob to upload.
   * The parent page calls createAttachment per image.
   */
  onUploadImages?: (images: Array<{ file: File; blob: Blob }>) => Promise<void>
}

export default function IssueDetails({
  description,
  attachments = [],
  labels = [],
  availableLabels = [],
  isUploadingAttachment = false,
  isLoadingLabels = false,
  isUpdatingLabels = false,
  deletingAttachmentId = null,
  embedded = false,
  onAddLabel,
  onAttachLabels,
  onRemoveLabel,
  onDeleteAttachment,
  onUploadImages,
}: IssueDetailsProps) {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [activeAttachmentIndex, setActiveAttachmentIndex] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [slideDirection, setSlideDirection] = useState<"left" | "right" | null>(
    null
  )
  const [isLabelPickerOpen, setIsLabelPickerOpen] = useState(false)
  const [selectedLabelIds, setSelectedLabelIds] = useState<
    Array<string | number>
  >([])

  const pendingAttachment = attachments.find(
    (file) => file.id === pendingDeleteId
  )
  const safeActiveAttachmentIndex =
    attachments.length === 0
      ? 0
      : Math.min(activeAttachmentIndex, attachments.length - 1)
  const activeAttachment = attachments[safeActiveAttachmentIndex]

  function showPreviousAttachment() {
    setSlideDirection("right")
    setActiveAttachmentIndex((current) => {
      const safeIndex =
        attachments.length === 0
          ? 0
          : Math.min(current, attachments.length - 1)
      return safeIndex === 0 ? attachments.length - 1 : safeIndex - 1
    })
  }

  function showNextAttachment() {
    setSlideDirection("left")
    setActiveAttachmentIndex((current) => {
      const safeIndex =
        attachments.length === 0
          ? 0
          : Math.min(current, attachments.length - 1)
      return safeIndex === attachments.length - 1 ? 0 : safeIndex + 1
    })
  }

  function handleTouchEnd(clientX: number) {
    if (touchStartX === null) return

    const distance = clientX - touchStartX
    if (Math.abs(distance) > 40) {
      if (distance > 0) showPreviousAttachment()
      else showNextAttachment()
    }
    setTouchStartX(null)
  }

  function toggleLabelSelection(labelId: string | number) {
    setSelectedLabelIds((current) =>
      current.some((id) => String(id) === String(labelId))
        ? current.filter((id) => String(id) !== String(labelId))
        : [...current, labelId]
    )
  }

  async function handleAttachLabels() {
    if (!onAttachLabels || selectedLabelIds.length === 0) return
    await onAttachLabels(selectedLabelIds)
    setSelectedLabelIds([])
    setIsLabelPickerOpen(false)
  }

  return (
    <div
      className={
        embedded
          ? "divide-y divide-[#262626]"
          : "divide-y divide-[#262626] overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      }
    >
      {/* Description */}
      <section className="px-6 py-5">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#929292]" aria-hidden="true" />
          <h2 className="text-[14px] font-medium text-[#EDEDED]">
            Description
          </h2>
        </div>

        <div className="mt-3">
          {description ? (
            <p className="whitespace-pre-wrap text-[13.5px] leading-relaxed text-[#EDEDED]">
              {description}
            </p>
          ) : (
            <p className="text-[13px] text-[#929292]">
              No description provided.
            </p>
          )}
        </div>
      </section>

      {/* Labels */}
      <section className="px-6 py-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-[#929292]" aria-hidden="true" />
            <h2 className="text-[14px] font-medium text-[#EDEDED]">Labels</h2>
            <span className="font-mono text-[12px] tabular-nums text-[#929292]">
              {labels.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddLabel?.()
              setIsLabelPickerOpen((open) => !open)
            }}
            disabled={isLoadingLabels || isUpdatingLabels}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            <span>{isLoadingLabels ? "Loading..." : "Add label"}</span>
          </button>
        </div>

        {isLabelPickerOpen && (
          <div className="mt-4 rounded-xl border border-[#262626] bg-[#101010] p-4">
            <div className="flex flex-wrap gap-2">
              {availableLabels.map((label) => {
                const isAssigned = labels.some(
                  (assigned) => String(assigned.id) === String(label.id)
                )
                const isSelected = selectedLabelIds.some(
                  (id) => String(id) === String(label.id)
                )

                return (
                  <button
                    key={label.id}
                    type="button"
                    disabled={isAssigned || isUpdatingLabels}
                    aria-pressed={isSelected}
                    onClick={() => toggleLabelSelection(label.id)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]",
                      isAssigned
                        ? "cursor-not-allowed border-[#262626] bg-[#151515] text-[#666666]"
                        : isSelected
                          ? "cursor-pointer border-[#299DE6]/50 bg-[#299DE6]/15 text-[#EDEDED]"
                          : "cursor-pointer border-[#262626] bg-[#151515] text-[#929292] hover:border-[#666666] hover:text-[#EDEDED]",
                    ].join(" ")}
                  >
                    {label.color && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: label.color }}
                      />
                    )}
                    <span>{label.name}</span>
                  </button>
                )
              })}
            </div>
            {availableLabels.length === 0 && (
              <p className="text-[12.5px] text-[#929292]">
                No project labels are available. Create one in Project Settings first.
              </p>
            )}
            <div className="mt-4 flex justify-end gap-2 border-t border-[#262626] pt-3">
              <button
                type="button"
                onClick={() => setIsLabelPickerOpen(false)}
                className="inline-flex h-8 cursor-pointer items-center rounded-lg border border-[#262626] bg-[#202020] px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={selectedLabelIds.length === 0 || isUpdatingLabels}
                onClick={handleAttachLabels}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-3 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isUpdatingLabels && (
                  <Loader2
                    className="h-3 w-3 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                )}
                <span>Apply labels</span>
              </button>
            </div>
          </div>
        )}

        {labels.length === 0 ? (
          <p className="mt-3 text-[13px] text-[#929292]">No labels attached.</p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {labels.map((label) => (
              <span
                key={label.id}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#101010] px-2.5 py-1 text-xs font-medium text-[#EDEDED]"
              >
                {label.color && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: label.color }}
                  />
                )}
                <span>{label.name}</span>
                {onRemoveLabel && (
                  <button
                    type="button"
                    aria-label={`Remove ${label.name} label`}
                    disabled={isUpdatingLabels}
                    onClick={() => onRemoveLabel(label.id)}
                    className="ml-0.5 cursor-pointer rounded-sm text-[#929292] transition-colors hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Attachments */}
      <section className="px-6 py-5">
        <div className="flex items-center gap-2">
          <Paperclip className="h-4 w-4 text-[#929292]" aria-hidden="true" />
          <h2 className="text-[14px] font-medium text-[#EDEDED]">
            Attachments
          </h2>
          <span className="font-mono text-[12px] tabular-nums text-[#929292]">
            {attachments.length}
          </span>
        </div>

        {attachments.length === 0 ? (
          <p className="mt-2.5 text-[13px] text-[#929292]">
            No attachments uploaded yet.
          </p>
        ) : (
          activeAttachment && (
            <div
              className="group relative mt-3.5 overflow-hidden rounded-xl border border-[#262626] bg-[#101010]"
              onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
              onTouchEnd={(event) =>
                handleTouchEnd(event.changedTouches[0].clientX)
              }
            >
              {activeAttachment.previewUrl || activeAttachment.url ? (
                <div
                  key={activeAttachment.id}
                  className={`relative ${
                    slideDirection === "left"
                      ? "attachment-slide-in-right"
                      : slideDirection === "right"
                        ? "attachment-slide-in-left"
                        : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeAttachment.previewUrl ?? activeAttachment.url}
                    alt={activeAttachment.name || "Attachment preview"}
                    className="block max-h-[26rem] min-h-48 w-full object-contain"
                  />

                  {attachments.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous attachment"
                        onClick={showPreviousAttachment}
                        className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#262626] bg-[#151515] text-[#EDEDED] transition-colors hover:border-[#666666] hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next attachment"
                        onClick={showNextAttachment}
                        className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#262626] bg-[#151515] text-[#EDEDED] transition-colors hover:border-[#666666] hover:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md border border-[#262626] bg-[#151515] px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#EDEDED]">
                        {safeActiveAttachmentIndex + 1} / {attachments.length}
                      </span>
                    </>
                  )}

                  {onDeleteAttachment && (
                    <button
                      type="button"
                      aria-label={`Delete attachment ${activeAttachment.name}`}
                      title="Delete attachment"
                      disabled={deletingAttachmentId === activeAttachment.id}
                      onClick={() => setPendingDeleteId(activeAttachment.id)}
                      className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#151515] text-[#929292] opacity-0 transition-all hover:border-red-500/40 hover:bg-red-950/60 hover:text-red-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {deletingAttachmentId === activeAttachment.id ? (
                        <Loader2
                          className="h-4 w-4 animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                      ) : (
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex min-h-48 items-center justify-center">
                  <Paperclip
                    className="h-5 w-5 text-[#929292]"
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
          )
        )}

        <AlertDialog
          open={pendingDeleteId !== null}
          onOpenChange={(open) => {
            if (!open && deletingAttachmentId === null) setPendingDeleteId(null)
          }}
        >
          <AlertDialogContent className="rounded-xl border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
            <AlertDialogHeader className="px-6 pt-6">
              <AlertDialogTitle className="text-[15px] font-medium text-[#EDEDED]">
                Delete attachment?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[13px] leading-relaxed text-[#929292]">
                This image will be removed from the issue. This action cannot be undone.
                {pendingAttachment?.name && (
                  <span className="mt-2 block truncate font-mono text-xs text-[#EDEDED]">
                    {pendingAttachment.name}
                  </span>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-4 border-t border-[#262626] px-6 py-4">
              <AlertDialogCancel
                className="h-9 cursor-pointer rounded-lg border border-[#262626] bg-[#202020] px-4 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
                disabled={deletingAttachmentId !== null}
              >
                Keep image
              </AlertDialogCancel>
              <AlertDialogAction
                disabled={deletingAttachmentId !== null}
                onClick={async () => {
                  if (pendingDeleteId && onDeleteAttachment) {
                    await onDeleteAttachment(pendingDeleteId)
                    setPendingDeleteId(null)
                  }
                }}
                className="h-9 cursor-pointer rounded-lg border border-red-500/40 bg-red-950/50 px-4 text-xs font-medium text-red-200 transition-colors hover:bg-red-950/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                {deletingAttachmentId !== null ? "Deleting..." : "Yes, delete image"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <div className="mt-4">
          <ImageUploadWithCrop
            onUpload={onUploadImages ?? (async () => {})}
            isUploading={isUploadingAttachment}
          />
        </div>
      </section>
    </div>
  )
}
