"use client"

import {
  Activity,
  AlertCircle,
  CheckCircle2,
  PlusCircle,
  RefreshCw,
  TrendingUp,
} from "lucide-react"
import type { DateRangeDays } from "@/hooks/use-analytics"
import type {
  ActivityTypeBreakdown as ActivityTypeItem,
  DailyActivityStat,
  IssueVelocityStat,
  MemberActivityStat,
} from "@/services/analytics.service"
import { AnalyticsMetricCard } from "./AnalyticsMetricCard"
import { AnalyticsDateFilter } from "./AnalyticsDateFilter"
import { DailyActivityChart } from "./DailyActivityChart"
import { IssueVelocityChart } from "./IssueVelocityChart"
import { ActivityTypeBreakdown } from "./ActivityTypeBreakdown"
import { MemberActivityLeaderboard } from "./MemberActivityLeaderboard"

type AnalyticsDashboardData = {
  total_activities?: number
  daily_activities?: DailyActivityStat[]
  issue_velocity?: IssueVelocityStat[]
  activity_breakdown?: ActivityTypeItem[]
  activity_types?: ActivityTypeItem[]
  member_leaderboard?: MemberActivityStat[]
}

type AnalyticsDashboardViewProps = {
  title: string
  subtitle: string
  data: AnalyticsDashboardData | null
  members: MemberActivityStat[]
  leaderboardTitle: string
  leaderboardDescription: string
  isLoading: boolean
  error: string | null
  days: DateRangeDays
  onSelectDays: (days: DateRangeDays) => void
  onReload: () => void
}

export function AnalyticsDashboardView({
  title,
  subtitle,
  data,
  members,
  leaderboardTitle,
  leaderboardDescription,
  isLoading,
  error,
  days,
  onSelectDays,
  onReload,
}: AnalyticsDashboardViewProps) {
  const dailyActivities = data?.daily_activities ?? []
  const velocityItems = data?.issue_velocity ?? []

  const totalActivities =
    Number(data?.total_activities) ||
    dailyActivities.reduce(
      (acc, d) => acc + (Number(d.total_activities ?? d.activity_count ?? 0) || 0),
      0,
    )

  const totalCreated = velocityItems.reduce(
    (acc, v) => acc + (Number(v.issues_created ?? v.created_count ?? 0) || 0),
    0,
  )
  const totalResolved = velocityItems.reduce(
    (acc, v) => acc + (Number(v.issues_completed ?? v.resolved_count ?? 0) || 0),
    0,
  )
  const netVelocity = totalResolved - totalCreated

  const breakdownData = data?.activity_breakdown || data?.activity_types || []

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
        <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
              {title}
            </h2>
            <p className="mt-1 text-[13px] text-[#929292]">{subtitle}</p>
          </div>

          <div className="flex items-center gap-2.5">
            <AnalyticsDateFilter
              days={days}
              onSelect={onSelectDays}
              disabled={isLoading}
            />

            <button
              type="button"
              onClick={onReload}
              disabled={isLoading}
              aria-label="Refresh analytics data"
              title="Refresh analytics data"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#202020] text-[#929292] transition-colors hover:border-[#666666] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:w-9"
            >
              <RefreshCw
                aria-hidden="true"
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin motion-reduce:animate-none text-[#299DE6]" : ""}`}
              />
            </button>
          </div>
        </div>

        {isLoading && !data && (
          <div
            aria-live="polite"
            className="grid grid-cols-1 gap-px border-t border-[#262626] bg-[#262626] sm:grid-cols-2 lg:grid-cols-4"
          >
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-[#151515] px-6 py-5">
                <div className="h-3.5 w-24 animate-pulse motion-reduce:animate-none rounded bg-[#202020]" />
                <div className="mt-3 h-7 w-16 animate-pulse motion-reduce:animate-none rounded bg-[#202020]" />
                <div className="mt-2.5 h-3 w-32 animate-pulse motion-reduce:animate-none rounded bg-[#202020]" />
              </div>
            ))}
            <span className="sr-only">Loading analytics summary...</span>
          </div>
        )}

        {data && (
          <div className="grid grid-cols-1 gap-px border-t border-[#262626] bg-[#262626] sm:grid-cols-2 lg:grid-cols-4">
            <AnalyticsMetricCard
              title="Total activities"
              value={totalActivities}
              subtext={`Recorded across last ${days} days`}
              icon={Activity}
            />

            <AnalyticsMetricCard
              title="Issues created"
              value={totalCreated}
              subtext="New issues opened"
              icon={PlusCircle}
            />

            <AnalyticsMetricCard
              title="Issues resolved"
              value={totalResolved}
              subtext="Completed and closed issues"
              icon={CheckCircle2}
            />

            <AnalyticsMetricCard
              title="Net velocity"
              value={netVelocity >= 0 ? `+${netVelocity}` : `${netVelocity}`}
              subtext={
                netVelocity >= 0
                  ? "Closing more than opening"
                  : "More issues opened than closed"
              }
              icon={TrendingUp}
              trend={{
                label: netVelocity >= 0 ? "Positive" : "Backlog growth",
                isPositive: netVelocity >= 0,
              }}
            />
          </div>
        )}
      </section>

      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-500/30 bg-red-950/20 px-6 py-4 text-[13px] text-red-200 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={onReload}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-3.5 text-xs font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            Retry
          </button>
        </div>
      )}

      {isLoading && !data && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="h-72 animate-pulse motion-reduce:animate-none rounded-xl border border-[#262626] bg-[#151515]" />
          <div className="h-72 animate-pulse motion-reduce:animate-none rounded-xl border border-[#262626] bg-[#151515]" />
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <DailyActivityChart data={dailyActivities} />
            <IssueVelocityChart data={velocityItems} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ActivityTypeBreakdown data={breakdownData} />
            <MemberActivityLeaderboard
              members={members}
              title={leaderboardTitle}
              description={leaderboardDescription}
            />
          </div>
        </>
      )}
    </div>
  )
}
