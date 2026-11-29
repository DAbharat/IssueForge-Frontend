"use client"

import { useState } from "react"
import type { IssueVelocityStat } from "@/services/analytics.service"
import { formatAnalyticsDate } from "./analytics-utils"

type IssueVelocityChartProps = {
  data: IssueVelocityStat[]
}

export function IssueVelocityChart({ data }: IssueVelocityChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const items = Array.isArray(data) ? data : []
  const createdCounts = items.map((d) => {
    const raw = Number(d.issues_created ?? d.created_count ?? 0)
    return Number.isFinite(raw) ? raw : 0
  })
  const resolvedCounts = items.map((d) => {
    const raw = Number(d.issues_completed ?? d.resolved_count ?? 0)
    return Number.isFinite(raw) ? raw : 0
  })

  const totalCreated = createdCounts.reduce((sum, c) => sum + c, 0)
  const totalResolved = resolvedCounts.reduce((sum, c) => sum + c, 0)
  const netVelocity = totalResolved - totalCreated

  const maxVal = Math.max(...createdCounts, ...resolvedCounts, 0)
  const chartMax = maxVal === 0 ? 8 : Math.ceil(maxVal * 1.25)

  const width = 600
  const height = 180
  const paddingLeft = 36
  const paddingRight = 16
  const paddingTop = 20
  const paddingBottom = 30

  const plotWidth = Math.max(width - paddingLeft - paddingRight, 10)
  const plotHeight = Math.max(height - paddingTop - paddingBottom, 10)

  const step = items.length > 1 ? plotWidth / (items.length - 1) : plotWidth
  const barWidth = Math.max(
    Math.min(items.length > 0 ? (plotWidth / items.length) * 0.34 : 8, 14),
    3,
  )

  const getY = (val: number) => {
    const num = Number(val) || 0
    const safeMax = chartMax > 0 ? chartMax : 8
    const computed = paddingTop + plotHeight - (num / safeMax) * plotHeight
    return Number.isFinite(computed) ? computed : paddingTop + plotHeight
  }

  const labelInterval = Math.max(1, Math.ceil(items.length / 6))

  return (
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] px-6 py-5">
        <div>
          <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            Issue velocity
          </h3>
          <p className="mt-1 text-[13px] text-[#929292]">
            Comparison of newly opened vs resolved issues.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[12px]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#929292]" aria-hidden="true" />
            <span className="text-[#929292]">Created</span>
            <span className="font-mono font-medium tabular-nums text-[#EDEDED]">
              {totalCreated}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#299DE6]" aria-hidden="true" />
            <span className="text-[#929292]">Resolved</span>
            <span className="font-mono font-medium tabular-nums text-[#EDEDED]">
              {totalResolved}
            </span>
          </div>

          <span
            className={[
              "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums",
              netVelocity >= 0
                ? "border-[#299DE6]/35 bg-[#299DE6]/10 text-[#299DE6]"
                : "border-[#262626] bg-[#202020] text-[#EDEDED]",
            ].join(" ")}
          >
            Net: {netVelocity >= 0 ? `+${netVelocity}` : String(netVelocity)}
          </span>
        </div>
      </div>

      {items.length === 0 || (totalCreated === 0 && totalResolved === 0) ? (
        <div className="flex h-56 flex-col items-center justify-center px-6 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            No issue velocity data for this period
          </p>
          <p className="mt-1 max-w-sm text-[13px] text-[#929292]">
            Issues created and marked closed or resolved will appear here.
          </p>
        </div>
      ) : (
        <div className="relative px-6 py-5">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full overflow-visible"
            aria-label="Issue velocity bar chart"
          >
            {[0, 0.5, 1].map((pct, i) => {
              const yVal = paddingTop + plotHeight * pct
              const rawLabel = Math.round(chartMax * (1 - pct))
              const labelVal = Number.isFinite(rawLabel) ? rawLabel : 0
              return (
                <g key={i}>
                  <line
                    x1={paddingLeft}
                    y1={yVal}
                    x2={width - paddingRight}
                    y2={yVal}
                    stroke="#262626"
                    strokeDasharray={pct === 1 ? undefined : "3 3"}
                    strokeWidth={1}
                  />
                  <text
                    x={paddingLeft - 8}
                    y={yVal + 3}
                    textAnchor="end"
                    fill="#929292"
                    fontSize={10}
                    fontFamily="monospace"
                  >
                    {String(labelVal)}
                  </text>
                </g>
              )
            })}

            {items.map((d, index) => {
              const created = createdCounts[index] ?? 0
              const resolved = resolvedCounts[index] ?? 0

              const xCenter = paddingLeft + (items.length > 1 ? index * step : plotWidth / 2)
              const createdX = xCenter - barWidth - 1
              const resolvedX = xCenter + 1

              const rawCreatedY = getY(created)
              const rawCreatedH = paddingTop + plotHeight - rawCreatedY
              const createdH = Number.isFinite(rawCreatedH) ? Math.max(rawCreatedH, 2) : 2
              const createdY = Number.isFinite(rawCreatedY)
                ? rawCreatedY
                : paddingTop + plotHeight - createdH

              const rawResolvedY = getY(resolved)
              const rawResolvedH = paddingTop + plotHeight - rawResolvedY
              const resolvedH = Number.isFinite(rawResolvedH) ? Math.max(rawResolvedH, 2) : 2
              const resolvedY = Number.isFinite(rawResolvedY)
                ? rawResolvedY
                : paddingTop + plotHeight - resolvedH

              const isActive = activeIndex === index
              const formattedDate = formatAnalyticsDate(d.date)

              return (
                <g
                  key={d.date || index}
                  tabIndex={0}
                  role="img"
                  aria-label={`${formattedDate}: ${created} created, ${resolved} resolved`}
                  className="cursor-pointer focus:outline-none"
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                >
                  <rect
                    x={xCenter - (step / 2 || barWidth * 2)}
                    y={paddingTop}
                    width={Math.max(step || barWidth * 4, 8)}
                    height={plotHeight}
                    rx={3}
                    fill={isActive ? "#202020" : "transparent"}
                  />

                  <rect
                    x={createdX}
                    y={createdY}
                    width={barWidth}
                    height={createdH}
                    rx={2}
                    fill={isActive ? "#EDEDED" : "#929292"}
                    className="transition-colors duration-150"
                  />

                  <rect
                    x={resolvedX}
                    y={resolvedY}
                    width={barWidth}
                    height={resolvedH}
                    rx={2}
                    fill={isActive ? "#56B4EE" : "#299DE6"}
                    className="transition-colors duration-150"
                  />

                  {(index % labelInterval === 0 || index === items.length - 1) && (
                    <text
                      x={xCenter}
                      y={height - 8}
                      textAnchor="middle"
                      fill="#929292"
                      fontSize={10}
                    >
                      {formattedDate}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>

          {activeIndex !== null && items[activeIndex] && (
            <div
              className={[
                "pointer-events-none absolute top-2 z-10 whitespace-nowrap rounded-lg border border-[#262626] bg-[#101010] px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.7)]",
                activeIndex === 0 && items.length > 1
                  ? "translate-x-0"
                  : activeIndex === items.length - 1 && items.length > 1
                    ? "-translate-x-full"
                    : "-translate-x-1/2",
              ].join(" ")}
              style={{
                left: `${
                  ((paddingLeft +
                    (items.length > 1
                      ? activeIndex * step
                      : plotWidth / 2)) /
                    width) *
                  100
                }%`,
              }}
            >
              <div className="text-[11px] font-medium text-[#EDEDED]">
                {formatAnalyticsDate(items[activeIndex].date)}
              </div>
              <div className="mt-1 flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5 text-[#929292]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#929292]" aria-hidden="true" />
                  <span>
                    Created:{" "}
                    <span className="font-mono font-medium tabular-nums text-[#EDEDED]">
                      {createdCounts[activeIndex] ?? 0}
                    </span>
                  </span>
                </span>
                <span className="flex items-center gap-1.5 text-[#929292]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#299DE6]" aria-hidden="true" />
                  <span>
                    Resolved:{" "}
                    <span className="font-mono font-medium tabular-nums text-[#299DE6]">
                      {resolvedCounts[activeIndex] ?? 0}
                    </span>
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
