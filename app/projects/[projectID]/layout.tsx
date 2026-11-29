import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project | IssueForge",
  description:
    "View and manage project issues, members, activity, analytics, and settings.",
};

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

