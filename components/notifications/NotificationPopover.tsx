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
import { Bell, CheckCheck, Trash2 } from "lucide-react"

export function NotificationPopover() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const {
    notifications,
    unreadCount,
    filter,
    isLoading,
    setFilter,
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
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
      >
        <Bell className="h-4 w-4" aria-hidden="true" />

        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DDE1E5] px-1 text-[9.5px] font-semibold leading-none text-[#09090B] ring-2 ring-[#000000]"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="z-50 w-[22rem] overflow-hidden rounded-xl border border-[#24242A] bg-[#0B0B0D] p-0 text-[#F4F4F5] shadow-[0_12px_36px_rgba(0,0,0,0.8)] sm:w-[25rem]"
      >
        <div className="flex items-center justify-between border-b border-[#1E1E24] px-4 py-3">
          <div className="flex items-center gap-2">
            <h3 className="text-[13.5px] font-medium text-[#F4F4F5]">
              Notifications
            </h3>
            <span className="rounded-md border border-[#1E1E24] bg-[#141418] px-1.5 py-0.5 text-[11px] font-medium text-[#A1A1AA]">
              {unreadCount > 0 ? `${unreadCount} unread` : "Caught up"}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                aria-label="Mark all notifications as read"
                className="flex h-7 items-center gap-1 rounded-md px-2 text-[11.5px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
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
                className="flex h-7 w-7 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#141418] hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center border-b border-[#1E1E24] px-4 py-2">
          <div className="flex items-center gap-1 rounded-lg bg-[#141418] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] ${
                filter === "all"
                  ? "bg-[#1F1F26] text-[#F4F4F5]"
                  : "text-[#A1A1AA] hover:text-[#F4F4F5]"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setFilter("unread")}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE1E5] ${
                filter === "unread"
                  ? "bg-[#1F1F26] text-[#F4F4F5]"
                  : "text-[#A1A1AA] hover:text-[#F4F4F5]"
              }`}
            >
              <span>Unread</span>
              {unreadCount > 0 && (
                <span className="rounded bg-[#27272F] px-1.5 py-0.5 text-[10px] leading-none text-[#DDE1E5]">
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
            filter={filter}
            onSelect={handleSelectNotification}
            onMarkAsRead={handleMarkAsRead}
            onDelete={handleDelete}
          />
        </div>

        <div className="border-t border-[#1E1E24] bg-[#08080A] px-4 py-2 text-center">
          <p className="text-[11px] text-[#8E8E98]">
            Select a notification to open its target view
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
