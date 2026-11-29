"use client"

import { AlertCircle, CheckCircle2, RefreshCw, X } from "lucide-react"
import { useArchive } from "@/hooks/use-archive"
import ArchiveSummaryCards from "@/components/archive/ArchiveSummaryCards"
import ArchiveTabs from "@/components/archive/ArchiveTabs"
import ArchiveSearch from "@/components/archive/ArchiveSearch"
import ArchivedWorkspacesTable from "@/components/archive/ArchivedWorkspacesTable"
import ArchivedProjectsTable from "@/components/archive/ArchivedProjectsTable"
import ArchivedIssuesTable from "@/components/archive/ArchivedIssuesTable"
import ArchivedAttachmentsTable from "@/components/archive/ArchivedAttachmentsTable"

export default function ArchivePage() {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    counts,
    workspaces,
    projects,
    issues,
    attachments,
    isLoadingCounts,
    isLoadingTab,
    isRestoring,
    restoringId,
    error,
    setError,
    successMessage,
    setSuccessMessage,
    handleRestore,
    reload,
  } = useArchive()

  const isSearching = Boolean(searchQuery.trim())

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[22px] font-medium tracking-[-0.02em] text-[#EDEDED]">
            Archive
          </h1>
          <p className="mt-1 text-[13.5px] text-[#929292]">
            Manage and restore deleted workspaces, projects, issues, and attachments.
          </p>
        </div>

        <button
          type="button"
          onClick={reload}
          disabled={isLoadingTab || isRestoring}
          className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9"
        >
          <RefreshCw
            aria-hidden="true"
            className={`h-3.5 w-3.5 text-[#929292] ${isLoadingTab ? "animate-spin" : ""}`}
          />
          <span>Refresh</span>
        </button>
      </header>

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-red-500/40 bg-red-950/30 px-5 py-3.5 text-[13px] text-red-200"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
            <span>{error}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={reload}
              className="inline-flex h-8 items-center rounded-md border border-red-500/40 bg-red-950/40 px-2.5 text-xs font-medium text-red-100 transition-colors hover:bg-red-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              Retry
            </button>
            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setError(null)}
              className="flex h-7 w-7 items-center justify-center rounded-md text-red-200 transition-colors hover:bg-red-950/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#299DE6]/40 bg-[#299DE6]/10 px-5 py-3.5 text-[13px] text-[#EDEDED]"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#299DE6]" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setSuccessMessage(null)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* 1. Summary Strip */}
      <ArchiveSummaryCards
        counts={counts}
        activeTab={activeTab}
        onTabSelect={setActiveTab}
        isLoading={isLoadingCounts}
      />

      {/* 2. Navigation Tabs */}
      <ArchiveTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={counts}
      />

      {/* 3. Search Bar */}
      <div className="flex items-center justify-between gap-4">
        <ArchiveSearch
          value={searchQuery}
          onChange={setSearchQuery}
          activeTab={activeTab}
        />
      </div>

      {/* 4. Tab Content Table */}
      <div
        role="tabpanel"
        id={`archive-panel-${activeTab.toLowerCase()}`}
        aria-labelledby={`archive-tab-${activeTab.toLowerCase()}`}
      >
        {isLoadingTab ? (
          <div
            aria-busy="true"
            className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]"
          >
            <div className="border-b border-[#262626] px-6 py-3 text-xs text-[#929292]">
              Loading {activeTab.toLowerCase()}...
            </div>
            <div className="divide-y divide-[#262626]">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <div className="space-y-2">
                    <div className="h-4 w-44 animate-pulse rounded bg-[#202020]" />
                    <div className="h-3 w-28 animate-pulse rounded bg-[#202020]" />
                  </div>
                  <div className="h-8 w-20 animate-pulse rounded-lg bg-[#202020]" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {activeTab === "Workspaces" && (
              <ArchivedWorkspacesTable
                workspaces={workspaces}
                isRestoring={isRestoring}
                restoringId={restoringId}
                onRestore={(id, name) => handleRestore("workspace", id, name)}
                isSearching={isSearching}
                onClearSearch={() => setSearchQuery("")}
              />
            )}

            {activeTab === "Projects" && (
              <ArchivedProjectsTable
                projects={projects}
                isRestoring={isRestoring}
                restoringId={restoringId}
                onRestore={(id, name) => handleRestore("project", id, name)}
                isSearching={isSearching}
                onClearSearch={() => setSearchQuery("")}
              />
            )}

            {activeTab === "Issues" && (
              <ArchivedIssuesTable
                issues={issues}
                isRestoring={isRestoring}
                restoringId={restoringId}
                onRestore={(id, name) => handleRestore("issue", id, name)}
                isSearching={isSearching}
                onClearSearch={() => setSearchQuery("")}
              />
            )}

            {activeTab === "Attachments" && (
              <ArchivedAttachmentsTable
                attachments={attachments}
                isRestoring={isRestoring}
                restoringId={restoringId}
                onRestore={(id, name) => handleRestore("attachment", id, name)}
                isSearching={isSearching}
                onClearSearch={() => setSearchQuery("")}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
