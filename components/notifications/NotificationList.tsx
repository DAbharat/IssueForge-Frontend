"use client";

import React from "react";
import { NotificationItem } from "@/types/notification";
import { NotificationCard } from "./NotificationCard";
import { AlertCircle, BellOff, CheckCircle2 } from "lucide-react";

export interface NotificationListProps {
  notifications: NotificationItem[];
  isLoading: boolean;
  error?: string | null;
  filter: "all" | "unread";
  onSelect: (notification: NotificationItem) => void;
  onMarkAsRead: (id: number, e: React.MouseEvent) => void;
  onDelete: (id: number, e: React.MouseEvent) => void;
  onRetry?: () => void;
}

export function NotificationList({
  notifications,
  isLoading,
  error = null,
  filter,
  onSelect,
  onMarkAsRead,
  onDelete,
  onRetry,
}: NotificationListProps) {
  if (isLoading) {
    return (
      <div aria-busy="true" className="divide-y divide-[#262626]">
        <div className="px-4 py-2.5 text-[12px] text-[#929292]">
          Loading notifications...
        </div>
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex animate-pulse items-start gap-3 px-4 py-3.5">
            <div className="h-8 w-8 shrink-0 rounded-lg border border-[#262626] bg-[#202020]" />
            <div className="flex-1 space-y-2 py-0.5">
              <div className="flex justify-between gap-2">
                <div className="h-3.5 w-2/5 rounded bg-[#202020]" />
                <div className="h-3 w-10 rounded bg-[#202020]" />
              </div>
              <div className="h-3 w-4/5 rounded bg-[#202020]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="px-4 py-10 text-center">
        <AlertCircle
          aria-hidden="true"
          className="mx-auto h-5 w-5 text-red-400"
        />
        <p className="mt-2.5 text-[13px] text-red-300">{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex h-8 items-center justify-center rounded-lg border border-[#262626] bg-[#202020] px-3 text-[12px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
        {filter === "unread" ? (
          <>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#299DE6]/35 bg-[#299DE6]/10 text-[#299DE6]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h4 className="mt-3 text-[13.5px] font-medium text-[#EDEDED]">
              All caught up
            </h4>
            <p className="mt-1 text-[12.5px] text-[#929292]">
              You have no unread notifications right now.
            </p>
          </>
        ) : (
          <>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262626] bg-[#202020] text-[#666666]">
              <BellOff className="h-5 w-5" aria-hidden="true" />
            </div>
            <h4 className="mt-3 text-[13.5px] font-medium text-[#EDEDED]">
              No notifications
            </h4>
            <p className="mt-1 text-[12.5px] text-[#929292]">
              Updates about issues, projects, and workspaces will appear here.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="divide-y divide-[#262626]">
      {notifications.map((item) => (
        <NotificationCard
          key={item.id}
          notification={item}
          onSelect={onSelect}
          onMarkAsRead={onMarkAsRead}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
