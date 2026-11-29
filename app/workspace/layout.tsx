import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workspace | IssueForge",
  description:
    "Manage your IssueForge workspace, members, projects, invitations, and settings.",
};

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

