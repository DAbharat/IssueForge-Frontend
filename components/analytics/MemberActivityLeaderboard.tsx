"use client"

import type { MemberActivityStat } from "@/services/analytics.service"

type MemberActivityLeaderboardProps = {
  members: MemberActivityStat[]
  title?: string
  description?: string
}

export function MemberActivityLeaderboard({
  members,
  title = "Most active members",
  description = "Ranked by issues, status updates, and comments.",
}: MemberActivityLeaderboardProps) {
  const items = Array.isArray(members) ? members : []
  const safeItems = items.map((m) => {
    const rawCount = Number(m.issue_actions_count ?? m.activity_count ?? 0)
    const count = Number.isFinite(rawCount) ? rawCount : 0
    return {
      ...m,
      safeCount: count,
    }
  })

  const maxCount =
    safeItems.length > 0 ? Math.max(...safeItems.map((m) => m.safeCount), 1) : 1

  return (
    <section className="overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="border-b border-[#262626] px-6 py-5">
        <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#EDEDED]">
          {title}
        </h3>
        <p className="mt-1 text-[13px] text-[#929292]">{description}</p>
      </div>

      {safeItems.length === 0 ? (
        <div className="flex h-52 flex-col items-center justify-center px-6 text-center">
          <p className="text-[14px] font-medium text-[#EDEDED]">
            No member activity recorded yet
          </p>
          <p className="mt-1 text-[13px] text-[#929292]">
            Contributor rankings appear once team activity is recorded.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[#262626]">
          {safeItems.map((m, index) => {
            const rawPct = maxCount > 0 ? (m.safeCount / maxCount) * 100 : 0
            const pct = Number.isFinite(rawPct) ? Math.min(Math.max(rawPct, 4), 100) : 4
            const initial = (m.fullname || m.username || "U").charAt(0).toUpperCase()
            const isLeader = index === 0

            return (
              <li
                key={m.user_id || index}
                className="flex flex-col gap-2.5 px-6 py-3.5 transition-colors hover:bg-[#202020]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={[
                        "flex h-5 w-6 shrink-0 items-center justify-center font-mono text-[11px] font-medium tabular-nums",
                        isLeader ? "text-[#299DE6]" : "text-[#929292]",
                      ].join(" ")}
                    >
                      #{index + 1}
                    </span>

                    {m.avatar_url ? (
                      <img
                        src={m.avatar_url}
                        alt={m.fullname || m.username}
                        width={28}
                        height={28}
                        className="h-7 w-7 shrink-0 rounded-full border border-[#262626] object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[11px] font-medium text-[#EDEDED]"
                      >
                        {initial}
                      </div>
                    )}

                    <div className="min-w-0 truncate text-[13px]">
                      <span className="font-medium text-[#EDEDED]">
                        {m.fullname || m.username}
                      </span>
                      {m.username && (
                        <span className="ml-1.5 text-[12px] text-[#929292]">
                          @{m.username}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-[12px] tabular-nums">
                    <span className="font-medium text-[#EDEDED]">{m.safeCount}</span>
                    <span className="text-[#929292]">actions</span>
                  </div>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full border border-[#262626] bg-[#101010]">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-full transition-all duration-200 ${
                      isLeader ? "bg-[#299DE6]" : "bg-[#929292]"
                    }`}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
