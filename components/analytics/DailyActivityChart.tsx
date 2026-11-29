"use client"

import { useState } from "react"
import type { DailyActivityStat } from "@/services/analytics.service"
import { formatAnalyticsDate } from "./analytics-utils"

type DailyActivityChartProps = {
  data: DailyActivityStat[]
}

export function DailyActivityChart({ data }: DailyActivityChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const items = Array.isArray(data) ? data : []
  const counts = items.map((d) => {
    const raw = Number(d.total_activities ?? d.activity_count ?? 0)
    return Number.isFinite(raw) ? raw : 0
  })

  const maxVal = counts.length > 0 ? Math.max(...counts, 0) : 0
  const chartMax = maxVal === 0 ? 10 : Math.ceil(maxVal * 1.25)
  const totalActivities = counts.reduce((sum, c) => sum + c, 0)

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
    Math.min(items.length > 0 ? (plotWidth / items.length) * 0.6 : 12, 24),
    4,
  )

  const getY = (val: number) => {
    const num = Number(val) || 0
    const safeMax = chartMax > 0 ? chartMax : 10
    const computed = paddingTop + plotHeight - (num / safeMax) * plotHeight
    return Number.isFinite(computed) ? computed : paddingTop + plotHeight
  }

  const labelInterval = Math.max(1, Math.ceil(items.length / 6))

  return (
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] px-6 py-5">
        <div>
          <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
            Daily activity
          </h3>
          <p className="mt-1 text-[13px] text-[#929292]">
            Timeline of recorded actions, edits, and updates.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-md border border-[#262626] bg-[#101010] px-2.5 py-1 text-[12px]">
          <span className="h-2 w-2 rounded-full bg-[#299DE6]" aria-hidden="true" />
          <span className="text-[#929292]">Total</span>
          <span className="font-mono font-medium tabular-nums text-[#EDEDED]">
            {totalActivities}
          </span>
        </div>
      </div>

      {items.length === 0 || totalActivities === 0 ? (
        <div className="flex h-56 flex-col items-center justify-center px-6 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            No activity recorded in this period
          </p>
          <p className="mt-1 max-w-sm text-[13px] text-[#929292]">
            Actions such as issue creation, comments, and status updates will appear here.
          </p>
        </div>
      ) : (
        <div className="relative px-6 py-5">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full overflow-visible"
            aria-label="Daily activity bar chart"
          >
            {[0, 0.5, 1].map((pct, i) => {
              const yVal = paddingTop + plotHeight * pct
              const rawLabelVal = Math.round(chartMax * (1 - pct))
              const labelVal = Number.isFinite(rawLabelVal) ? rawLabelVal : 0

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
              const count = counts[index] ?? 0
              const xCenter = paddingLeft + (items.length > 1 ? index * step : plotWidth / 2)
              const barX = xCenter - barWidth / 2
              const barY = getY(count)
              const rawBarH = paddingTop + plotHeight - barY
              const barH = Number.isFinite(rawBarH) ? Math.max(rawBarH, 2) : 2
              const safeBarY = Number.isFinite(barY) ? barY : paddingTop + plotHeight - barH
              const isActive = activeIndex === index
              const formattedDate = formatAnalyticsDate(d.date)

              return (
                <g
                  key={d.date || index}
                  tabIndex={0}
                  role="img"
                  aria-label={`${formattedDate}: ${count} activities`}
                  className="cursor-pointer focus:outline-none"
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                >
                  <rect
                    x={xCenter - (step / 2 || barWidth)}
                    y={paddingTop}
                    width={Math.max(step || barWidth * 2, 8)}
                    height={plotHeight}
                    rx={3}
                    fill={isActive ? "#202020" : "transparent"}
                  />

                  <rect
                    x={barX}
                    y={safeBarY}
                    width={barWidth}
                    height={barH}
                    rx={2}
                    fill={isActive ? "#299DE6" : "#4B9CD3"}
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
                "pointer-events-none absolute top-2 z-10 whitespace-nowrap rounded-lg border border-[#262626] bg-[#101010] px-3 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.7)]",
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
              <div className="mt-0.5 text-[11px] text-[#929292]">
                Activities:{" "}
                <span className="font-mono font-medium tabular-nums text-[#EDEDED]">
                  {counts[activeIndex] ?? 0}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
