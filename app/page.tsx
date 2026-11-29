import type { Metadata } from "next"
import { FeatureGrid } from "@/features/landing/components/FeatureGrid"
import { FinalCta } from "@/features/landing/components/FinalCta"
import { Footer } from "@/features/landing/components/Footer"
import { Header } from "@/features/landing/components/Header"
import { Hero } from "@/features/landing/components/Hero"
import { HowItWorks } from "@/features/landing/components/HowItWorks"
import { TechnicalCredibility } from "@/features/landing/components/TechnicalCredibility"

export const metadata: Metadata = {
  title: "IssueForge | Developer-first issue management",
  description:
    "Organize projects, track issues, manage your team, and keep engineering work moving in one focused workspace.",
  openGraph: {
    title: "IssueForge | Developer-first issue management",
    description:
      "Turn complex work into clear progress with isolated workspaces, Kanban issue tracking, role-based access, and automatic activity history.",
    type: "website",
    siteName: "IssueForge",
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-if-canvas text-if-ink">
      <Header />
      <main>
        <Hero />
        <FeatureGrid />
        <HowItWorks />
        <TechnicalCredibility />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
