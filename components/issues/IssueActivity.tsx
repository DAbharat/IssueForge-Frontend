"use client"

export type IssueActivityItem = {
  id?: string | number
  message: string
  timestamp: string
  actor?: string
}

export type IssueActivityProps = {
  activities: IssueActivityItem[]
}

export default function IssueActivity({
  activities,
}: IssueActivityProps) {
  return (
    <section className="w-full overflow-hidden rounded-xl border border-[#262626] bg-[#151515]">
      <div className="flex items-center justify-between border-b border-[#262626] px-5 py-3.5">
        <h2 className="text-[13.5px] font-medium text-[#EDEDED]">
          Recent activity
        </h2>
        <span className="font-mono text-[12px] tabular-nums text-[#929292]">
          {activities.length}
        </span>
      </div>

      {activities.length === 0 ? (
        <p className="px-5 py-6 text-[13px] text-[#929292]">
          No activity recorded yet.
        </p>
      ) : (
        <div className="divide-y divide-[#262626]">
          {activities.slice(0, 6).map((activity, index) => (
            <div
              key={activity.id ?? `${activity.message}-${index}`}
              className="px-5 py-3.5"
            >
              <p className="text-[12.5px] leading-relaxed text-[#929292]">
                {activity.actor && (
                  <span className="font-medium text-[#EDEDED]">
                    {activity.actor}{" "}
                  </span>
                )}
                <span>{activity.message}</span>
              </p>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-[#929292]">
                {activity.timestamp}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
