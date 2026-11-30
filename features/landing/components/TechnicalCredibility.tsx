"use client"

import { useState } from "react"
import { ENGINEERING_ITEMS, type EngineeringNodeId } from "@/features/landing/data"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"

const NODE_COORDS: Record<
  EngineeringNodeId,
  { cx: number; cy: number; label: string; layer: string }
> = {
  gateway: { cx: 74, cy: 105, label: "API", layer: "Request & Tenant Routing" },
  roles: { cx: 186, cy: 62, label: "RBAC", layer: "Role & Project Isolation" },
  cache: { cx: 186, cy: 148, label: "Cache", layer: "Handoff & Read Layer" },
  storage: { cx: 300, cy: 62, label: "DB", layer: "Relational Ledger & Audit" },
  telemetry: { cx: 300, cy: 148, label: "Metrics", layer: "Handler Telemetry" },
  workers: { cx: 408, cy: 105, label: "Queue", layer: "Notification Delivery" },
}

export function TechnicalCredibility() {
  const [activeId, setActiveId] = useState<EngineeringNodeId>("gateway")
  const activeItem =
    ENGINEERING_ITEMS.find((item) => item.id === activeId) ?? ENGINEERING_ITEMS[0]
  const activeNode = NODE_COORDS[activeItem.id]

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="border-y border-if-border bg-if-rail py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Left Heading & Interactive Architectural Schematic */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <h2
                  id="engineering-heading"
                  className="text-[32px] font-medium tracking-[-0.03em] leading-[1.1] text-if-ink sm:text-[40px]"
                >
                  Built with engineering{" "}
                  <span className="font-light italic text-if-accent">discipline.</span>
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-if-muted">
                  Select any layer to trace how workspace isolation, validation, caching and
                  asynchronous notifications connect from request to persistence.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-if-border bg-if-canvas p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-if-border pb-3 text-xs">
                  <span className="font-medium text-if-ink">{activeNode.layer}</span>
                  <span className="font-mono text-[11px] text-if-accent">
                    {activeItem.tier}
                  </span>
                </div>

                <svg
                  viewBox="0 0 480 210"
                  fill="none"
                  className="mt-3 h-auto w-full"
                  role="img"
                  aria-label={`System routing diagram highlighting ${activeItem.label}`}
                >
                  {/* Structural horizontal rails */}
                  <line x1="20" y1="105" x2="460" y2="105" stroke="#1E1E1E" strokeWidth="1" />

                  {/* Routing links */}
                  <path
                    d="M74 105 C118 105 142 62 186 62"
                    stroke={activeId === "gateway" || activeId === "roles" ? "#299DE6" : "#2D3138"}
                    strokeWidth={activeId === "gateway" || activeId === "roles" ? "1.8" : "1.1"}
                    className="transition-all duration-300"
                  />
                  <path
                    d="M74 105 C118 105 142 148 186 148"
                    stroke={activeId === "gateway" || activeId === "cache" ? "#299DE6" : "#2D3138"}
                    strokeWidth={activeId === "gateway" || activeId === "cache" ? "1.8" : "1.1"}
                    className="transition-all duration-300"
                  />
                  <path
                    d="M186 62 L300 62"
                    stroke={activeId === "roles" || activeId === "storage" ? "#299DE6" : "#2D3138"}
                    strokeWidth={activeId === "roles" || activeId === "storage" ? "1.8" : "1.1"}
                    className="transition-all duration-300"
                  />
                  <path
                    d="M186 148 L300 148"
                    stroke={activeId === "cache" || activeId === "telemetry" ? "#299DE6" : "#2D3138"}
                    strokeWidth={activeId === "cache" || activeId === "telemetry" ? "1.8" : "1.1"}
                    className="transition-all duration-300"
                  />
                  <path
                    d="M300 62 C344 62 364 105 408 105"
                    stroke={activeId === "storage" || activeId === "workers" ? "#299DE6" : "#2D3138"}
                    strokeWidth={activeId === "storage" || activeId === "workers" ? "1.8" : "1.1"}
                    className="transition-all duration-300"
                  />
                  <path
                    d="M300 148 C344 148 364 105 408 105"
                    stroke={activeId === "telemetry" || activeId === "workers" ? "#299DE6" : "#2D3138"}
                    strokeWidth={activeId === "telemetry" || activeId === "workers" ? "1.8" : "1.1"}
                    className="transition-all duration-300"
                  />

                  {/* Architectural node plates */}
                  {(Object.keys(NODE_COORDS) as EngineeringNodeId[]).map((key) => {
                    const node = NODE_COORDS[key]
                    const isSelected = key === activeId
                    return (
                      <g key={key}>
                        <rect
                          x={node.cx - 32}
                          y={node.cy - 18}
                          width="64"
                          height="36"
                          rx="8"
                          fill={isSelected ? "#131E29" : "#151515"}
                          stroke={isSelected ? "#299DE6" : "#2A2E35"}
                          strokeWidth={isSelected ? "1.5" : "1"}
                        />
                        <text
                          x={node.cx}
                          y={node.cy + 4}
                          textAnchor="middle"
                          fill={isSelected ? "#EDEDED" : "#929292"}
                          fontSize="11"
                          fontWeight="500"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>

            {/* Right Clean Hairline Architectural Ledger */}
            <div className="divide-y divide-if-border border-y border-if-border">
              {ENGINEERING_ITEMS.map((item) => {
                const isSelected = item.id === activeId
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex w-full flex-col gap-1.5 px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-if-accent sm:flex-row sm:items-baseline sm:justify-between sm:gap-6",
                      isSelected ? "bg-if-surface" : "hover:bg-if-surface/55"
                    )}
                  >
                    <div className="flex shrink-0 items-center gap-2.5 sm:w-52">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full transition-colors",
                          isSelected ? "bg-if-accent" : "bg-if-border"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm font-medium transition-colors",
                          isSelected ? "text-if-ink" : "text-if-ink/85"
                        )}
                      >
                        {item.label}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-if-muted sm:flex-1">
                      {item.detail}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
