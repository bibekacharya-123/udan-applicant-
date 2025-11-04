"use client"

import type React from "react"

import { useState } from "react"
import { Bell, Settings, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuHeader,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useJobAlerts, type JobAlert } from "@/hooks/use-job-alerts"
import { formatDistanceToNow } from "date-fns"

export function JobAlertsDropdown() {
  const { alerts, unreadCount, markAsRead, markAllAsRead, deleteAlert } = useJobAlerts()
  const [isOpen, setIsOpen] = useState(false)

  const handleAlertClick = (alert: JobAlert) => {
    if (!alert.isRead) {
      markAsRead(alert.id)
    }
    // Navigate to job details
    window.location.href = `/jobs/${alert.jobId}`
  }

  const handleDeleteAlert = (e: React.MouseEvent, alertId: string) => {
    e.stopPropagation()
    deleteAlert(alertId)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative p-2">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuHeader className="flex items-center justify-between p-4">
          <h3 className="font-semibold">Job Alerts</h3>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs">
                <Check className="h-3 w-3 mr-1" />
                Mark all read
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => (window.location.href = "/job-alerts")}
              className="text-xs"
            >
              <Settings className="h-3 w-3 mr-1" />
              Settings
            </Button>
          </div>
        </DropdownMenuHeader>
        <DropdownMenuSeparator />

        <ScrollArea className="h-96">
          {alerts.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No job alerts yet</p>
              <p className="text-xs text-gray-400 mt-1">Set up alerts to get notified about new jobs</p>
            </div>
          ) : (
            <div className="space-y-1">
              {alerts.slice(0, 10).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 hover:bg-gray-50 cursor-pointer border-l-2 ${
                    alert.isRead ? "border-transparent" : "border-blue-500 bg-blue-50"
                  }`}
                  onClick={() => handleAlertClick(alert)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${alert.isRead ? "text-gray-700" : "text-gray-900"}`}>
                        {alert.title}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {alert.company} • {alert.location}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDistanceToNow(alert.postedAt, { addSuffix: true })}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleDeleteAlert(e, alert.id)}
                      className="p-1 h-6 w-6 text-gray-400 hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}

              {alerts.length > 10 && (
                <div className="p-3 text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => (window.location.href = "/job-alerts")}
                    className="text-xs"
                  >
                    View all {alerts.length} alerts
                  </Button>
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
