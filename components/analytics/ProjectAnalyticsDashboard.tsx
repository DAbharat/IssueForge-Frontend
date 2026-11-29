"use client"

import { useProjectAnalytics } from "@/hooks/use-analytics"
import { AnalyticsDashboardView } from "./AnalyticsDashboardView"

type ProjectAnalyticsDashboardProps = {
  projectId: string | number
  projectName?: string
}

export function ProjectAnalyticsDashboard({
  projectId,
  projectName,
}: ProjectAnalyticsDashboardProps) {
  const { data, isLoading, error, days, setDays, reload } =
    useProjectAnalytics(projectId)

  const subtitle = projectName
    ? `Activity and velocity for ${projectName} over the selected period.`
    : "Activity and velocity over the selected period."

  const memberData = data?.member_leaderboard || data?.member_stats || []

  return (
    <AnalyticsDashboardView
      title="Project analytics"
      subtitle={subtitle}
      data={data}
      members={memberData}
      leaderboardTitle="Project member activity"
      leaderboardDescription={`Active contributors on this project in the last ${days} days.`}
      isLoading={isLoading}
      error={error}
      days={days}
      onSelectDays={setDays}
      onReload={() => reload()}
    />
  )
}
