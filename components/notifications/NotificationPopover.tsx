"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { useNotifications } from "@/hooks/use-notifications"
import { NotificationItem } from "@/types/notification"
import { NotificationList } from "./NotificationList"
import { getNotificationDestination } from "./getNotificationDestination"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Bell, CheckCheck, RefreshCw, Trash2 } from "lucide-react"

export function NotificationPopover() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const {
    notifications,
    unreadCount,
    filter,
    isLoading,
    error,
    setFilter,
    refresh,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllNotifications,
  } = useNotifications()

  const handleSelectNotification = async (notification: NotificationItem) => {
    if (!notification.is_read) {
      await markAsRead(notification.id)
    }
    const destination = getNotificationDestination(notification)
    setIsOpen(false)
    router.push(destination)
  }

  const handleMarkAsRead = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    markAsRead(id)
  }

  const handleDelete = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteNotification(id)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        aria-label={
          unreadCount > 0
            ? `Notifications (${unreadCount} unread)`
            : "Notifications"
        }
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
      >
        <Bell className="h-4 w-4" aria-hidden="true" />

        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-[#299DE6]/60 bg-[#151515] px-1 text-[9.5px] font-semibold leading-none text-[#299DE6] ring-2 ring-[#111111]"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="z-50 w-[22rem] overflow-hidden rounded-xl border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-[0_16px_48px_rgba(0,0,0,0.65)] sm:w-[26rem]"
      >
        <div className="flex items-center justify-between border-b border-[#262626] px-4 py-3.5">
          <div className="flex items-center gap-2">
            <h3 className="text-[14px] font-medium text-[#EDEDED]">
              Notifications
            </h3>
            <span
              className={[
                "inline-flex h-5 items-center rounded-md border px-1.5 text-[11px] font-medium tabular-nums",
                unreadCount > 0
                  ? "border-[#299DE6]/40 bg-[#299DE6]/10 text-[#299DE6]"
                  : "border-[#262626] bg-[#202020] text-[#929292]",
              ].join(" ")}
            >
              {unreadCount > 0 ? `${unreadCount} unread` : "All read"}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={refresh}
              disabled={isLoading}
              aria-label="Refresh notifications"
              title="Refresh"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:opacity-40"
            >
              <RefreshCw
                aria-hidden="true"
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin text-[#299DE6]" : ""}`}
              />
            </button>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                aria-label="Mark all notifications as read"
                className="flex h-7 items-center gap-1 rounded-md px-2 text-[11.5px] font-medium text-[#929292] transition-colors hover:bg-[#202020] hover:text-[#EDEDED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Mark all read</span>
              </button>
            )}

            {notifications.length > 0 && (
              <button
                type="button"
                onClick={deleteAllNotifications}
                aria-label="Clear all notifications"
                title="Clear all"
                className="flex h-7 w-7 items-center justify-center rounded-md text-[#929292] transition-colors hover:bg-red-950/40 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-[#262626] px-4 py-2.5">
          <div
            role="tablist"
            aria-label="Notification filter"
            className="inline-flex items-center gap-1 rounded-lg border border-[#262626] bg-[#101010] p-0.5 text-[12px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              onClick={() => setFilter("all")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] ${
                filter === "all"
                  ? "bg-[#202020] text-[#EDEDED]"
                  : "text-[#929292] hover:text-[#EDEDED]"
              }`}
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "unread"}
              onClick={() => setFilter("unread")}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] ${
                filter === "unread"
                  ? "bg-[#202020] text-[#EDEDED]"
                  : "text-[#929292] hover:text-[#EDEDED]"
              }`}
            >
              <span>Unread</span>
              {unreadCount > 0 && (
                <span className="rounded bg-[#299DE6]/15 px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums text-[#299DE6]">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="max-h-[24rem] overflow-y-auto overscroll-contain">
          <NotificationList
            notifications={notifications}
            isLoading={isLoading}
            error={error}
            filter={filter}
            onSelect={handleSelectNotification}
            onMarkAsRead={handleMarkAsRead}
            onDelete={handleDelete}
            onRetry={refresh}
          />
        </div>

        <div className="border-t border-[#262626] px-4 py-2.5 text-center">
          <p className="text-[11.5px] text-[#929292]">
            Select a notification to open its target view
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
