"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, DollarSign, Clock, Building2, Zap, Bookmark, BookmarkCheck } from "lucide-react"
import { useRouter } from "next/navigation"
import { useSavedJobs } from "@/hooks/use-saved-jobs"

interface JobCardProps {
  job: {
    id: number
    title: string
    company: string
    location: string
    salary: string
    type: string
    posted?: string
    match?: string
    logo?: string
    description?: string
    country?: string
    agency?: string
    salaryAmount?: number
    genderRequirement?: string
    isUrgent?: boolean
    freeVisa?: boolean
    freeTicket?: boolean
  }
  showMatch?: boolean
  onApply?: (jobId: number) => void
  showSaveButton?: boolean
}

export function JobCard({ job, showMatch = false, onApply, showSaveButton = true }: JobCardProps) {
  const router = useRouter()
  const { isJobSaved, toggleSaveJob } = useSavedJobs()

  const handleApply = () => {
    router.push(`/jobs/${job.id}`)
  }

  const handleSaveJob = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleSaveJob(job)
  }

  const isSaved = isJobSaved(job.id)

  return (
    <Card
      className={`group relative h-full transition-all duration-150 ease-in-out transform hover:shadow-lg hover:-translate-y-0.5 ${
        job.isUrgent ? "ring-2 ring-red-500 ring-opacity-50" : ""
      }`}
    >
      {job.isUrgent && (
        <div className="absolute -top-2 -right-2 z-10">
          <div className="bg-red-500 text-white px-2 md:px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
            <Zap className="h-3 w-3" />
            <span className="hidden sm:inline">URGENT</span>
          </div>
        </div>
      )}

      {showSaveButton && (
        <div className="absolute top-3 md:top-4 right-3 md:right-4 z-10">
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 w-8 md:h-9 md:w-9 p-0 rounded-full ${
              isSaved
                ? "bg-primary/10 text-primary hover:bg-primary/20"
                : "bg-white/80 text-gray-600 hover:bg-white hover:text-primary"
            } shadow-sm`}
            onClick={handleSaveJob}
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </Button>
        </div>
      )}

      <CardContent className="p-3 md:p-4 h-full">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 h-full">
          {/* Details (no logo) */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start sm:items-center justify-between">
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="font-semibold text-gray-900 text-sm md:text-base truncate">{job.title}</h3>
                <p className="text-gray-600 text-xs md:text-sm truncate mt-1">
                  {job.company}
                  {job.agency ? <span className="text-gray-400"> • {job.agency}</span> : null}
                </p>
              </div>

              <div className="hidden sm:flex sm:flex-col sm:items-end sm:ml-3">
                {showMatch && job.match && (
                  <Badge variant="default" className="bg-green-100 text-green-800 text-xs mb-2">
                    {job.match}
                  </Badge>
                )}
                <div className="text-right">
                  <div className="text-sm md:text-base font-semibold text-primary">{job.salary}</div>
                  <div className="text-xs text-gray-500">{job.type}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-gray-400" />
                <span className="truncate">
                  {job.location}
                  {job.country && job.country !== job.location && (
                    <span className="text-gray-500"> ({job.country})</span>
                  )}
                </span>
              </span>

              {job.freeVisa && <Badge variant="outline" className="text-xs">Free Visa</Badge>}
              {job.freeTicket && <Badge variant="outline" className="text-xs">Free Ticket</Badge>}
              {job.genderRequirement && job.genderRequirement !== "any" && job.genderRequirement !== "no-preference" && (
                <Badge variant="outline" className="text-xs">{job.genderRequirement === "male" ? "Male Only" : "Female Only"}</Badge>
              )}
            </div>

            {job.description && <p className="text-gray-600 text-xs mt-2 line-clamp-2">{job.description}</p>}

            <div className="flex items-center justify-between mt-3">
              {job.posted && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="h-3 w-3" />
                  <span className="hidden sm:inline">{job.posted}</span>
                  <span className="sm:hidden">{job.posted.split(" ")[0]}</span>
                </div>
              )}

              {/* Mobile salary badge & apply */}
              <div className="flex items-center gap-3">
                <div className="sm:hidden text-sm font-semibold text-primary">{job.salary}</div>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-xs px-3 py-1"
                  onClick={handleApply}
                >
                  <span className="hidden sm:inline">Apply</span>
                  <span className="sm:hidden">Apply</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
