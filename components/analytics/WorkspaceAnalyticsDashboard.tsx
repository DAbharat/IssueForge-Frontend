"use client"

import { useWorkspaceAnalytics } from "@/hooks/use-analytics"
import { AnalyticsDashboardView } from "./AnalyticsDashboardView"

type WorkspaceAnalyticsDashboardProps = {
  workspaceId: string | number
  workspaceName?: string
}

export function WorkspaceAnalyticsDashboard({
  workspaceId,
  workspaceName,
}: WorkspaceAnalyticsDashboardProps) {
  const { data, isLoading, error, days, setDays, reload } =
    useWorkspaceAnalytics(workspaceId)

  const subtitle = workspaceName
    ? `Overview for ${workspaceName} across all projects, issues, and member activities.`
    : "Overview across all projects, issues, and member activities."

  const memberData = data?.member_leaderboard || data?.top_members || []

  return (
    <AnalyticsDashboardView
      title="Workspace analytics"
      subtitle={subtitle}
      data={data}
      members={memberData}
      leaderboardTitle="Top active contributors"
      leaderboardDescription={`Leading contributors across the workspace in the last ${days} days.`}
      isLoading={isLoading}
      error={error}
      days={days}
      onSelectDays={setDays}
      onReload={() => reload()}
    />
  )
}
