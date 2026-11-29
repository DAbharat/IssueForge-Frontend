"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { AlertTriangle, ChevronDown, Plus, Save, Trash2 } from "lucide-react"
import type { Project } from "@/services/projects.service"
import type { Label } from "@/services/labels.service"
import type { ProjectMemberItem } from "@/components/projects/ProjectMembers"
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

type ProjectSettingsProps = {
  project: Project
  members: ProjectMemberItem[]
  isLead: boolean
  isSaving: boolean
  isDeleting: boolean
  labels: Label[]
  isUpdatingLabels: boolean
  onSaveDetails: (details: { name: string; description: string }) => Promise<void>
  onSaveLead: (leadId: string) => Promise<void>
  onDeleteProject: () => Promise<void>
  onCreateLabel: (name: string, color: string) => Promise<void>
  onDeleteLabel: (labelId: string | number) => Promise<void>
}

export default function ProjectSettings({
  project,
  members,
  isLead,
  isSaving,
  isDeleting,
  labels,
  isUpdatingLabels,
  onSaveDetails,
  onSaveLead,
  onDeleteProject,
  onCreateLabel,
  onDeleteLabel,
}: ProjectSettingsProps) {
  const initialLeadId = project.lead_id ? String(project.lead_id) : ""
  const initialDescription = project.description ?? ""

  const [name, setName] = useState(project.name)
  const [description, setDescription] = useState(initialDescription)
  const [leadId, setLeadId] = useState(initialLeadId)

  const [prevProjectName, setPrevProjectName] = useState(project.name)
  const [prevProjectDescription, setPrevProjectDescription] = useState(initialDescription)
  const [prevLeadId, setPrevLeadId] = useState(initialLeadId)

  if (
    project.name !== prevProjectName ||
    initialDescription !== prevProjectDescription ||
    initialLeadId !== prevLeadId
  ) {
    setPrevProjectName(project.name)
    setPrevProjectDescription(initialDescription)
    setPrevLeadId(initialLeadId)
    setName(project.name)
    setDescription(initialDescription)
    setLeadId(initialLeadId)
  }

  const [detailsOpen, setDetailsOpen] = useState(true)
  const [accessOpen, setAccessOpen] = useState(true)
  const [dangerOpen, setDangerOpen] = useState(true)

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [labelName, setLabelName] = useState("")
  const [labelColor, setLabelColor] = useState("#299DE6")
  const [pendingLabelId, setPendingLabelId] = useState<string | number | null>(null)

  const labelTooShort = labelName.trim().length > 0 && labelName.trim().length < 3

  async function handleDetailsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) return
    await onSaveDetails({ name: name.trim(), description: description.trim() })
  }

  async function handleLeadChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLeadId = event.target.value
    setLeadId(nextLeadId)
    if (nextLeadId) await onSaveLead(nextLeadId)
  }

  async function handleCreateLabel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (labelName.trim().length < 3) return

    await onCreateLabel(labelName.trim(), labelColor)
    setLabelName("")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[16px] font-medium text-[#EDEDED]">Project Settings</h2>
        <p className="mt-1 text-[13px] text-[#929292]">
          Manage how project details, ownership, labels, and deletion work for your team.
        </p>
      </div>

      {/* General details card */}
      <form
        onSubmit={handleDetailsSubmit}
        className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <div>
            <h3 className="text-[15px] font-medium text-[#EDEDED]">General Details</h3>
            <p className="mt-1 text-[13px] text-[#929292]">
              Update the project title and overview shown across your workspace.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={detailsOpen}
            aria-label={detailsOpen ? "Collapse General Details" : "Expand General Details"}
            onClick={() => setDetailsOpen((prev) => !prev)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-150 ${detailsOpen ? "" : "-rotate-90"}`}
            />
          </button>
        </div>

        {detailsOpen && (
          <>
            <div className="divide-y divide-[#262626] border-t border-[#262626]">
              <div className="grid gap-3 px-6 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:gap-6">
                <div>
                  <label
                    htmlFor="project-name"
                    className="block text-[13.5px] font-medium text-[#EDEDED]"
                  >
                    Project name
                  </label>
                  <p className="mt-0.5 text-[12px] text-[#929292]">
                    Visible in navigation and issue lists.
                  </p>
                </div>
                <input
                  id="project-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={!isLead || isSaving}
                  placeholder="e.g. IssueForge Web"
                  className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors enabled:hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              <div className="grid gap-3 px-6 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-start sm:gap-6">
                <div className="sm:pt-1">
                  <label
                    htmlFor="project-description"
                    className="block text-[13.5px] font-medium text-[#EDEDED]"
                  >
                    Description
                  </label>
                  <p className="mt-0.5 text-[12px] text-[#929292]">
                    Short summary of project scope and goals.
                  </p>
                </div>
                <textarea
                  id="project-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  disabled={!isLead || isSaving}
                  placeholder="Describe what this project tracks..."
                  rows={3}
                  className="w-full resize-y rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 text-[13px] leading-relaxed text-[#EDEDED] placeholder:text-[#929292] transition-colors enabled:hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] px-6 py-4">
              <p className="text-[12.5px] text-[#929292]">
                {isLead
                  ? "Changes apply immediately for all project members."
                  : "Only the project lead can edit these settings."}
              </p>
              <button
                type="submit"
                disabled={!isLead || isSaving || !name.trim()}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSaving ? "Saving..." : "Save changes"}</span>
              </button>
            </div>
          </>
        )}
      </form>

      {/* Ownership & labels card */}
      <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <div>
            <h3 className="text-[15px] font-medium text-[#EDEDED]">Ownership & Labels</h3>
            <p className="mt-1 text-[13px] text-[#929292]">
              Assign the project lead and manage classification labels for issues.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={accessOpen}
            aria-label={accessOpen ? "Collapse Ownership and Labels" : "Expand Ownership and Labels"}
            onClick={() => setAccessOpen((prev) => !prev)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-150 ${accessOpen ? "" : "-rotate-90"}`}
            />
          </button>
        </div>

        {accessOpen && (
          <div className="divide-y divide-[#262626] border-t border-[#262626]">
            {/* Project lead row */}
            <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <label
                  htmlFor="project-lead-select"
                  className="block text-[13.5px] font-medium text-[#EDEDED]"
                >
                  Project lead
                </label>
                <p className="mt-0.5 text-[12.5px] text-[#929292]">
                  Member responsible for settings, labels, and member management.
                </p>
              </div>
              <select
                id="project-lead-select"
                value={leadId}
                onChange={handleLeadChange}
                disabled={!isLead || isSaving || members.length === 0}
                className="h-10 w-full min-w-52 shrink-0 rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13px] text-[#EDEDED] transition-colors enabled:hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:w-auto"
              >
                <option value="">Select a member</option>
                {members.map((member) => (
                  <option key={member.id} value={String(member.id)}>
                    {member.fullname}
                  </option>
                ))}
              </select>
            </div>

            {/* Project labels row */}
            <div className="space-y-4 px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-[13.5px] font-medium text-[#EDEDED]">Project labels</h4>
                  <p className="mt-0.5 text-[12.5px] text-[#929292]">
                    Create and remove tags available on issues inside this project.
                  </p>
                </div>
                <span className="inline-flex h-5 items-center rounded-md border border-[#262626] bg-[#202020] px-2 text-[11px] font-medium tabular-nums text-[#EDEDED]">
                  {labels.length}
                </span>
              </div>

              <form onSubmit={handleCreateLabel} className="space-y-2">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <label htmlFor="project-label-name" className="sr-only">
                      Label name
                    </label>
                    <input
                      id="project-label-name"
                      value={labelName}
                      onChange={(event) => setLabelName(event.target.value)}
                      disabled={!isLead || isUpdatingLabels}
                      placeholder="New label name (3+ chars)"
                      maxLength={20}
                      className="h-10 w-full rounded-lg border border-[#262626] bg-[#101010] px-3 text-[13px] text-[#EDEDED] placeholder:text-[#929292] transition-colors enabled:hover:border-[#666666] focus:border-[#299DE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]/25 disabled:cursor-not-allowed disabled:opacity-50 sm:h-9"
                    />
                  </div>

                  <label
                    htmlFor="project-label-color"
                    className="flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#262626] bg-[#101010] px-3 text-[12.5px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] sm:h-9"
                  >
                    <input
                      id="project-label-color"
                      type="color"
                      value={labelColor}
                      onChange={(event) => setLabelColor(event.target.value)}
                      disabled={!isLead || isUpdatingLabels}
                      className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent disabled:cursor-not-allowed"
                    />
                    <span className="font-mono text-[12px] uppercase text-[#EDEDED]">
                      {labelColor}
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={!isLead || isUpdatingLabels || labelName.trim().length < 3}
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add label</span>
                  </button>
                </div>
                {labelTooShort && (
                  <p className="text-[12px] text-[#929292]">
                    Label names must be at least 3 characters.
                  </p>
                )}
              </form>

              {labels.length === 0 ? (
                <p className="text-[13px] text-[#929292]">
                  No labels created for this project yet.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {labels.map((label) => (
                    <span
                      key={label.id}
                      className="inline-flex items-center gap-2 rounded-md border border-[#262626] bg-[#101010] px-2.5 py-1 text-[12px] font-medium text-[#EDEDED]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: label.color }}
                      />
                      <span>{label.name}</span>
                      {isLead && (
                        <button
                          type="button"
                          aria-label={`Delete ${label.name} label`}
                          disabled={isUpdatingLabels}
                          onClick={() => setPendingLabelId(label.id)}
                          className="inline-flex h-5 w-5 items-center justify-center rounded text-[#929292] transition-colors hover:bg-[#202020] hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-40"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Danger Zone */}
      <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <div>
            <h3 className="text-[15px] font-medium text-red-400">Danger Zone</h3>
            <p className="mt-1 text-[13px] text-[#929292]">
              Permanent actions affecting this project and its issues.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={dangerOpen}
            aria-label={dangerOpen ? "Collapse Danger Zone" : "Expand Danger Zone"}
            onClick={() => setDangerOpen((prev) => !prev)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-150 ${dangerOpen ? "" : "-rotate-90"}`}
            />
          </button>
        </div>

        {dangerOpen && (
          <div className="flex flex-col gap-4 border-t border-[#262626] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-400">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-[13.5px] font-medium text-[#EDEDED]">Delete project</h4>
                <p className="mt-0.5 text-[12.5px] text-[#929292]">
                  Remove this project and its associated issues. Requires project lead access.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsDeleteDialogOpen(true)}
              disabled={!isLead || isDeleting}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 px-4 text-[13px] font-medium text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
            >
              {isDeleting ? "Deleting..." : "Delete project"}
            </button>
          </div>
        )}
      </section>

      {/* Delete project confirmation */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="overflow-hidden border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-none">
          <AlertDialogHeader className="px-6 pt-6">
            <AlertDialogTitle className="text-[16px] font-medium text-[#EDEDED]">
              Delete project?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-[#929292]">
              This will permanently remove{" "}
              <span className="font-medium text-[#EDEDED]">{project.name}</span> and its
              project data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 border-t border-[#262626] px-6 py-4">
            <AlertDialogCancel
              disabled={isDeleting}
              className="h-9 border border-[#262626] bg-[#202020] text-[13px] text-[#EDEDED] hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Keep project
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={isDeleting}
              onClick={onDeleteProject}
              className="h-9 border border-red-500/30 bg-red-500/10 px-4 text-[13px] font-medium text-red-400 hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              {isDeleting ? "Deleting..." : "Yes, delete project"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete label confirmation */}
      <AlertDialog
        open={pendingLabelId !== null}
        onOpenChange={(open) => {
          if (!open && !isUpdatingLabels) setPendingLabelId(null)
        }}
      >
        <AlertDialogContent className="overflow-hidden border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-none">
          <AlertDialogHeader className="px-6 pt-6">
            <AlertDialogTitle className="text-[16px] font-medium text-[#EDEDED]">
              Delete label?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-[#929292]">
              Issues using this label will no longer have it assigned.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4 border-t border-[#262626] px-6 py-4">
            <AlertDialogCancel
              disabled={isUpdatingLabels}
              className="h-9 border border-[#262626] bg-[#202020] text-[13px] text-[#EDEDED] hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Keep label
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={isUpdatingLabels}
              onClick={async () => {
                if (pendingLabelId === null) return
                await onDeleteLabel(pendingLabelId)
                setPendingLabelId(null)
              }}
              className="h-9 border border-red-500/30 bg-red-500/10 px-4 text-[13px] font-medium text-red-400 hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              {isUpdatingLabels ? "Deleting..." : "Yes, delete label"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
