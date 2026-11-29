"use client";

import React from "react";
import { NotificationItem } from "@/types/notification";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  FolderGit2,
  MessageSquare,
  Shield,
  Trash2,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
} from "lucide-react";

export interface NotificationCardProps {
  notification: NotificationItem;
  onSelect: (notification: NotificationItem) => void;
  onMarkAsRead: (id: number, e: React.MouseEvent) => void;
  onDelete: (id: number, e: React.MouseEvent) => void;
}

function getNotificationIcon(type: string, isUnread: boolean) {
  const accentClass = isUnread ? "text-[#299DE6]" : "text-[#929292]";
  const neutralClass = "text-[#929292]";

  switch (type) {
    case "WORKSPACE_INVITATION_RECEIVED":
    case "WORKSPACE_MEMBER_ADDED":
      return <UserPlus className={`h-4 w-4 ${accentClass}`} aria-hidden="true" />;
    case "WORKSPACE_INVITATION_ACCEPTED":
      return <UserCheck className={`h-4 w-4 ${accentClass}`} aria-hidden="true" />;
    case "WORKSPACE_INVITATION_DECLINED":
    case "WORKSPACE_MEMBER_REMOVED":
      return <UserMinus className={`h-4 w-4 ${neutralClass}`} aria-hidden="true" />;
    case "WORKSPACE_DETAILS_UPDATED":
    case "WORKSPACE_ARCHIVED":
    case "WORKSPACE_RESTORED":
    case "WORKSPACE_DELETED":
      return <Briefcase className={`h-4 w-4 ${neutralClass}`} aria-hidden="true" />;
    case "NEW_PROJECT_CREATED":
    case "PROJECT_DETAILS_UPDATED":
    case "PROJECT_ARCHIVED":
    case "PROJECT_RESTORED":
    case "PROJECT_DELETED":
      return <FolderGit2 className={`h-4 w-4 ${neutralClass}`} aria-hidden="true" />;
    case "PROJECT_MEMBER_ADDED":
    case "PROJECT_MEMBER_REMOVED":
      return <Users className={`h-4 w-4 ${neutralClass}`} aria-hidden="true" />;
    case "PROJECT_LEAD_CHANGED":
    case "PROJECT_LEAD_ADDED":
    case "PROJECT_LEAD_REMOVED":
      return <Shield className={`h-4 w-4 ${accentClass}`} aria-hidden="true" />;
    case "NEW_ISSUE_CREATED":
    case "ISSUE_ASSIGNED_TO_YOU":
      return <AlertCircle className={`h-4 w-4 ${accentClass}`} aria-hidden="true" />;
    case "ISSUE_STATUS_CHANGED":
      return <CheckCircle2 className={`h-4 w-4 ${accentClass}`} aria-hidden="true" />;
    case "ISSUE_PRIORITY_CHANGED":
    case "ISSUE_DETAILS_UPDATED":
    case "ISSUE_ASSIGNEE_REMOVED":
    case "ISSUE_ARCHIVED":
    case "ISSUE_RESTORED":
    case "ISSUE_DELETED":
      return <AlertCircle className={`h-4 w-4 ${neutralClass}`} aria-hidden="true" />;
    case "ISSUE_COMMENT_ADDED":
    case "COMMENT_REPLY":
      return <MessageSquare className={`h-4 w-4 ${accentClass}`} aria-hidden="true" />;
    default:
      return <AlertCircle className={`h-4 w-4 ${neutralClass}`} aria-hidden="true" />;
  }
}

function formatRelativeTime(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "Just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function NotificationCard({
  notification,
  onSelect,
  onMarkAsRead,
  onDelete,
}: NotificationCardProps) {
  const isUnread = !notification.is_read;

  return (
    <div
      className={[
        "group flex items-stretch transition-colors",
        isUnread ? "bg-[#151515]" : "bg-[#151515]",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={() => onSelect(notification)}
        className="flex min-w-0 flex-1 items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#202020] focus-visible:bg-[#202020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#299DE6]"
      >
        <div
          aria-hidden="true"
          className={[
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
            isUnread
              ? "border-[#299DE6]/35 bg-[#299DE6]/10"
              : "border-[#262626] bg-[#101010]",
          ].join(" ")}
        >
          {getNotificationIcon(notification.notification_type, isUnread)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              {isUnread && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#299DE6]"
                />
              )}
              <h4
                className={[
                  "truncate text-[13px] leading-snug",
                  isUnread
                    ? "font-medium text-[#EDEDED]"
                    : "font-normal text-[#929292]",
                ].join(" ")}
              >
                {notification.title}
                {isUnread && <span className="sr-only"> (unread)</span>}
              </h4>
            </div>

            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#929292]">
              {formatRelativeTime(notification.created_at)}
            </span>
          </div>

          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#929292]">
            {notification.message}
          </p>
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-1 border-l border-[#262626] px-2">
        {isUnread && (
          <button
            type="button"
            title="Mark as read"
            aria-label={`Mark "${notification.title}" as read`}
            onClick={(e) => onMarkAsRead(notification.id, e)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#299DE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          title="Delete notification"
          aria-label={`Delete "${notification.title}"`}
          onClick={(e) => onDelete(notification.id, e)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-red-950/40 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
