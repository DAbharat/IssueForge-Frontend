import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Profile | IssueForge",
  description: "View your IssueForge account details, workspaces, projects, and issues.",
}

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}

