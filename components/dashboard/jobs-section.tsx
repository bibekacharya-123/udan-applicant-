"use client"

import type React from "react"
import { useState, useMemo, useEffect } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { JobCard } from "./job-card"
import { JobFilters } from "./job-filters"
import { useJobAlerts } from "@/hooks/use-job-alerts" // Added job alerts hook

interface Job {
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
}

interface FilterState {
  country: string
  agency: string
  salaryRange: [number, number]
  genderRequirement: string
  urgentOnly: boolean
}

interface JobsSectionProps {
  title: string
  jobs: Job[]
  icon: React.ReactNode
  showMatch?: boolean
  showFilters?: boolean
  onViewAll?: () => void
  onApply?: (jobId: number) => void
}

export function JobsSection({
  title,
  jobs,
  icon,
  showMatch = false,
  showFilters = false,
  onViewAll,
  onApply,
}: JobsSectionProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    country: "All Countries",
    agency: "All Agencies",
    salaryRange: [20000, 150000],
    genderRequirement: "any",
    urgentOnly: false,
  })

  const { checkForNewJobs } = useJobAlerts() // Added job alerts hook

  useEffect(() => {
    if (jobs.length > 0) {
      checkForNewJobs(jobs)
    }
  }, [jobs, checkForNewJobs])

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Country filter
      if (filters.country !== "All Countries" && job.country !== filters.country) {
        return false
      }

      // Agency filter
      if (filters.agency !== "All Agencies" && job.agency !== filters.agency) {
        return false
      }

      // Salary range filter
      if (
        job.salaryAmount &&
        (job.salaryAmount < filters.salaryRange[0] || job.salaryAmount > filters.salaryRange[1])
      ) {
        return false
      }

      // Gender requirement filter
      if (filters.genderRequirement !== "any" && job.genderRequirement !== filters.genderRequirement) {
        return false
      }

      // Urgent only filter
      if (filters.urgentOnly && !job.isUrgent) {
        return false
      }

      return true
    })
  }, [jobs, filters])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
          {showFilters && filteredJobs.length !== jobs.length && (
            <span className="text-sm font-normal text-gray-500">
              ({filteredJobs.length} of {jobs.length})
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {showFilters && (
          <JobFilters onFiltersChange={setFilters} isOpen={filtersOpen} onToggle={() => setFiltersOpen(!filtersOpen)} />
        )}

        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} showMatch={showMatch} onApply={onApply} />
        ))}

        {filteredJobs.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No jobs match your current filters.</p>
            <Button
              variant="ghost"
              onClick={() =>
                setFilters({
                  country: "All Countries",
                  agency: "All Agencies",
                  salaryRange: [20000, 150000],
                  genderRequirement: "any",
                  urgentOnly: false,
                })
              }
              className="mt-2"
            >
              Clear filters
            </Button>
          </div>
        )}

        {onViewAll && filteredJobs.length > 0 && (
          <Button variant="outline" className="w-full bg-transparent" onClick={onViewAll}>
            View All {title}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
