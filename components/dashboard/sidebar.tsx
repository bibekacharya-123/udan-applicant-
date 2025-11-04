"use client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Home,
  Search,
  Briefcase,
  MapPin,
  Building2,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Bell,
  Bookmark,
} from "lucide-react"
import { useState } from "react"
import { JobAlertsDropdown } from "./job-alerts-dropdown" // Added job alerts dropdown import

interface SidebarProps {
  activeItem?: string
  onItemClick?: (item: string) => void
}

export function Sidebar({ activeItem = "dashboard", onItemClick }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "jobs", label: "Jobs", icon: Search },
    { id: "saved-jobs", label: "Saved Jobs", icon: Bookmark },
    { id: "job-alerts", label: "Job Alerts", icon: Bell }, // Added job alerts navigation
    { id: "applications", label: "My Applications", icon: Briefcase },
   
    { id: "agencies", label: "Agencies", icon: Building2 },
    { id: "profile", label: "Profile", icon: User },
  ]

  const bottomItems = [
    { id: "settings", label: "Settings", icon: Settings },
    { id: "help", label: "Help & Support", icon: HelpCircle },
  ]

  const handleItemClick = (itemId: string) => {
    if (itemId === "countries") {
      window.location.href = "/countries"
    } else if (itemId === "dashboard") {
      window.location.href = "/dashboard"
    } else if (itemId === "agencies") {
      window.location.href = "/agencies"
    } else if (itemId === "jobs") {
      window.location.href = "/jobs"
    } else if (itemId === "saved-jobs") {
      window.location.href = "/saved-jobs"
    } else if (itemId === "job-alerts") {
      window.location.href = "/job-alerts"
    } else if (itemId === "applications") {
      window.location.href = "/applications"
    } else if (itemId === "settings") {
      window.location.href = "/settings"
    } else if (itemId === "help") {
      window.location.href = "/help-support"
    } else if (itemId === "logout") {
      // Logout functionality: clear localStorage and redirect to login
      localStorage.clear();
      window.location.href = "/";
    }
    onItemClick?.(itemId)
  }

  return (
    <div
      className={`bg-white border-r border-gray-200 shadow-sm transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      } flex flex-col h-screen`}
    >
      {/* Header */}
      <div className="p-3 md:p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 md:gap-3">
          <img src="/udaan-logo.png" alt="Udaan Nepal" className="h-6 md:h-8 w-auto" />
          {!collapsed && <h1 className="text-lg md:text-xl font-bold text-primary">Udaan Nepal</h1>}
        </div>
      </div>

      {/* User Profile Section */}
      

      {/* Navigation Items */}
      <nav className="flex-1 p-3 md:p-4 space-y-1 md:space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start gap-2 md:gap-3 h-10 md:h-11 text-sm md:text-base ${
                collapsed ? "px-2" : "px-3"
              } ${isActive ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100"}`}
              onClick={() => handleItemClick(item.id)}
            >
              <Icon className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Button>
          )
        })}
      </nav>

      {/* Bottom Items */}
      <div className="p-3 md:p-4 border-t border-gray-200 space-y-1 md:space-y-2">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start gap-2 md:gap-3 h-10 md:h-11 text-sm md:text-base ${
                collapsed ? "px-2" : "px-3"
              } ${isActive ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100"}`}
              onClick={() => handleItemClick(item.id)}
            >
              <Icon className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Button>
          )
        })}

        <Button
          variant="ghost"
          className={`w-full justify-start gap-2 md:gap-3 h-10 md:h-11 text-sm md:text-base text-red-600 hover:bg-red-50 ${collapsed ? "px-2" : "px-3"}`}
          onClick={() => handleItemClick("logout")}
        >
          <LogOut className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
          {!collapsed && <span className="truncate">Logout</span>}
        </Button>
      </div>

      {/* Collapse Toggle - Hidden on mobile */}
      <div className="p-2 border-t border-gray-200 hidden lg:block">
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "→" : "←"}
        </Button>
      </div>
    </div>
  )
}
