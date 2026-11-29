import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archive | IssueForge",
  description:
    "View and restore deleted workspaces, projects, issues, and attachments.",
};

export default function ArchiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

