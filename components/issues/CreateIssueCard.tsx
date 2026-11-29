"use client"

import { Lock, Tag } from "lucide-react"
import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Label } from "@/services/labels.service"
import {
  ISSUE_PRIORITY_LABELS,
  IssuePriorityBars,
  IssueStatusIndicator,
  type IssuePriorityValue,
} from "./issue-indicators"

export type CreateIssueMember = {
  /** The user's numeric/string ID sent to the backend as assigned_to */
  id: string | number
  /** Display name shown in the dropdown */
  name: string
}

export type CreateIssuePayload = {
  title: string
  description: string
  /** undefined means Unassigned */
  assigned_to?: string | number
  /** Always "TODO" at creation time */
  status: "TODO"
  priority: "LOW" | "MEDIUM" | "HIGH"
  label_ids?: Array<string | number>
}

export type CreateIssueCardProps = {
  /** Project members to show in the Assignee dropdown */
  members: CreateIssueMember[]
  /** Called with the full payload when the user clicks Create issue */
  onSubmit: (payload: CreateIssuePayload) => void
  /** Called when the user clicks Cancel */
  onCancel: () => void
  /** Disables the form while the parent is saving */
  isSubmitting?: boolean
  /** Project labels available to assign on creation */
  labels?: Label[]
}

export default function CreateIssueCard({
  members,
  onSubmit,
  onCancel,
  isSubmitting = false,
  labels = [],
}: CreateIssueCardProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [assigneeId, setAssigneeId] = useState<string>("unassigned")
  const [priority, setPriority] = useState<IssuePriorityValue>("LOW")
  const [selectedLabelIds, setSelectedLabelIds] = useState<
    Array<string | number>
  >([])

  const canSubmit =
    title.trim().length >= 8 &&
    description.trim().length >= 10 &&
    !isSubmitting

  function handleSubmit() {
    if (!canSubmit) return

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      assigned_to: assigneeId === "unassigned" ? undefined : assigneeId,
      status: "TODO",
      priority,
      label_ids: selectedLabelIds,
    })
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="border-b border-[#262626] px-6 py-5">
        <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
          Create issue
        </h2>
        <p className="mt-1 text-[13px] text-[#929292]">
          Fill in the details below to open a new issue.
        </p>
      </div>

      <div className="space-y-5 px-6 py-5">
        <div className="space-y-2">
          <label
            htmlFor="create-issue-title"
            className="block text-[13px] font-medium text-[#EDEDED]"
          >
            Title <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            id="create-issue-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
            placeholder="e.g. Fix authentication redirect loop"
            className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <p className="text-[12px] text-[#929292]">Minimum 8 characters.</p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="create-issue-description"
            className="block text-[13px] font-medium text-[#EDEDED]"
          >
            Description <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <textarea
            id="create-issue-description"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
            placeholder="Describe steps to reproduce, context, and expected outcome..."
            rows={4}
            className="w-full resize-none rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 text-[13px] leading-relaxed text-[#EDEDED] placeholder:text-[#929292] transition-colors hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <p className="text-[12px] text-[#929292]">Minimum 10 characters.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="create-issue-assignee"
              className="block text-[13px] font-medium text-[#EDEDED]"
            >
              Assignee
            </label>
            <Select
              value={assigneeId}
              onValueChange={(v) => setAssigneeId(v ?? "unassigned")}
              disabled={isSubmitting}
            >
              <SelectTrigger
                id="create-issue-assignee"
                className="h-10 w-full cursor-pointer rounded-lg border-[#262626] bg-[#101010] text-xs font-medium text-[#EDEDED] hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
              >
                <SelectValue placeholder="Select member">
                  {assigneeId === "unassigned"
                    ? "Unassigned"
                    : members.find((m) => String(m.id) === assigneeId)?.name ??
                      "Select member"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-[#262626] bg-[#151515] text-[#EDEDED]">
                {members.map((m) => (
                  <SelectItem
                    key={m.id}
                    value={String(m.id)}
                    className="cursor-pointer rounded-lg text-xs text-[#EDEDED] focus:bg-[#202020] focus:text-[#EDEDED]"
                  >
                    {m.name}
                  </SelectItem>
                ))}
                <SelectItem
                  value="unassigned"
                  className="cursor-pointer rounded-lg text-xs text-[#929292] focus:bg-[#202020] focus:text-[#EDEDED]"
                >
                  Unassigned
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="create-issue-priority"
              className="block text-[13px] font-medium text-[#EDEDED]"
            >
              Priority
            </label>
            <Select
              value={priority}
              onValueChange={(v) => setPriority((v ?? "LOW") as IssuePriorityValue)}
              disabled={isSubmitting}
            >
              <SelectTrigger
                id="create-issue-priority"
                className="h-10 w-full cursor-pointer rounded-lg border-[#262626] bg-[#101010] text-xs font-medium text-[#EDEDED] hover:border-[#666666] focus-visible:border-[#299DE6] focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 sm:h-9"
              >
                <span className="flex items-center gap-2">
                  <IssuePriorityBars priority={priority} />
                  <SelectValue>{ISSUE_PRIORITY_LABELS[priority]}</SelectValue>
                </span>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-[#262626] bg-[#151515] text-[#EDEDED]">
                {(Object.keys(ISSUE_PRIORITY_LABELS) as IssuePriorityValue[]).map(
                  (key) => (
                    <SelectItem
                      key={key}
                      value={key}
                      className="cursor-pointer rounded-lg text-xs text-[#EDEDED] focus:bg-[#202020] focus:text-[#EDEDED]"
                    >
                      <span className="flex items-center gap-2">
                        <IssuePriorityBars priority={key} />
                        <span>{ISSUE_PRIORITY_LABELS[key]}</span>
                      </span>
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#EDEDED]">
            <Tag className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            <span>Labels</span>
          </span>
          {labels.length === 0 ? (
            <p className="rounded-lg border border-dashed border-[#262626] bg-[#101010] px-3.5 py-2.5 text-[12.5px] text-[#929292]">
              No project labels available. Create labels in Project Settings.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 rounded-lg border border-[#262626] bg-[#101010] p-3">
              {labels.map((label) => {
                const selected = selectedLabelIds.some(
                  (id) => String(id) === String(label.id)
                )
                return (
                  <button
                    key={label.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSelectedLabelIds((current) =>
                        selected
                          ? current.filter(
                              (id) => String(id) !== String(label.id)
                            )
                          : [...current, label.id]
                      )
                    }}
                    disabled={isSubmitting}
                    className={[
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50",
                      selected
                        ? "border-[#299DE6]/50 bg-[#299DE6]/15 text-[#EDEDED]"
                        : "border-[#262626] bg-[#151515] text-[#929292] hover:border-[#666666] hover:text-[#EDEDED]",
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
          )}
        </div>

        <div className="space-y-2">
          <span className="block text-[13px] font-medium text-[#EDEDED]">
            Initial status
          </span>
          <div className="flex h-10 w-full cursor-not-allowed items-center justify-between rounded-lg border border-[#262626] bg-[#101010] px-3 opacity-70 sm:h-9">
            <span className="flex items-center gap-2 text-xs font-medium text-[#EDEDED]">
              <IssueStatusIndicator status="TODO" />
              <span>Todo</span>
            </span>
            <Lock className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5 border-t border-[#262626] px-6 py-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
        >
          {isSubmitting ? "Creating..." : "Create issue"}
        </button>
      </div>
    </div>
  )
}
