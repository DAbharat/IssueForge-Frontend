"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  delayMs?: number
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px",
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const cappedDelay = Math.min(Math.max(delayMs, 0), 300)

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={cappedDelay > 0 ? { transitionDelay: `${cappedDelay}ms` } : undefined}
      className={cn("if-reveal", className)}
    >
      {children}
    </div>
  )
}
