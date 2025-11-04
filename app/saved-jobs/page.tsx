"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Sidebar } from "@/components/dashboard/sidebar"
import { JobCard } from "@/components/dashboard/job-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, LogOut, Search, Bookmark, Trash2, Calendar } from "lucide-react"
import { useSavedJobs } from "@/hooks/use-saved-jobs"
import { Badge } from "@/components/ui/badge"

export default function SavedJobsPage() {
  const [activeNavItem, setActiveNavItem] = useState("saved-jobs")
  const [searchQuery, setSearchQuery] = useState("")
  const { savedJobs, unsaveJob } = useSavedJobs()

  // Filter saved jobs based on search query
  const filteredJobs = useMemo(() => {
    if (!searchQuery) return savedJobs

    return savedJobs.filter(
      (job) =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.country?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description?.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [savedJobs, searchQuery])

  const handleNavigation = (item: string) => {
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "jobs") {
      window.location.href = "/jobs"
    } else if (item === "countries") {
      window.location.href = "/countries"
    } else if (item === "agencies") {
      window.location.href = "/agencies"
    } else if (item === "logout") {
      console.log("Logging out...")
    } else {
      console.log("Navigate to:", item)
    }
  }

  const handleRemoveJob = (jobId: number) => {
    unsaveJob(jobId)
  }

  const clearAllSavedJobs = () => {
    if (confirm("Are you sure you want to remove all saved jobs?")) {
      savedJobs.forEach((job) => unsaveJob(job.id))
    }
  }

  const formatSavedDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString()
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-primary">Saved Jobs</h1>
                <p className="text-sm text-gray-600">
                  {filteredJobs.length} saved {filteredJobs.length === 1 ? "job" : "jobs"} to apply later
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm">
                  <Bell className="h-5 w-5" />
                </Button>
                <Avatar>
                  <AvatarImage src="/diverse-user-avatars.png" />
                  <AvatarFallback>UN</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" onClick={() => handleNavigation("logout")}>
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {/* Search and Actions */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Search saved jobs..."
                      className="pl-10 h-12"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="h-12 bg-transparent"
                      onClick={() => (window.location.href = "/jobs")}
                    >
                      Browse More Jobs
                    </Button>
                    {savedJobs.length > 0 && (
                      <Button
                        variant="outline"
                        className="h-12 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                        onClick={clearAllSavedJobs}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Clear All
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Saved Jobs List */}
            {filteredJobs.length > 0 ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bookmark className="h-5 w-5 text-primary" />
                    Your Saved Jobs
                    <Badge variant="secondary" className="ml-2">
                      {filteredJobs.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {filteredJobs.map((job) => (
                    <div key={job.id} className="relative">
                      {/* Saved date indicator */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          Saved {formatSavedDate(job.savedAt)}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleRemoveJob(job.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      </div>
                      <JobCard job={job} showMatch={!!job.match} showSaveButton={false} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-12">
                  <div className="text-center">
                    <Bookmark className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {searchQuery ? "No matching saved jobs" : "No saved jobs yet"}
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      {searchQuery
                        ? "Try adjusting your search terms to find your saved jobs."
                        : "Start browsing jobs and save the ones you're interested in to apply later."}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      {searchQuery && (
                        <Button variant="outline" onClick={() => setSearchQuery("")}>
                          Clear Search
                        </Button>
                      )}
                      <Button
                        className="bg-primary hover:bg-primary/90"
                        onClick={() => (window.location.href = "/jobs")}
                      >
                        Browse Jobs
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
