"use client"

import { useState, useEffect } from "react"
import { useSavedJobsContext } from "@/components/saved-jobs-provider"

interface SavedJob {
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
  savedAt: string
}

export function useSavedJobs() {
  // Prefer context if available (requires SavedJobsProvider at app root)
  try {
    const ctx = useSavedJobsContext()
    return ctx
  } catch (err) {
    // Fallback to local hook behavior when provider isn't used
  }

  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([])

  // Load saved jobs from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("savedJobs")
    if (saved) {
      try {
        setSavedJobs(JSON.parse(saved))
      } catch (error) {
        console.error("Error loading saved jobs:", error)
      }
    }
  }, [])

  // Save to localStorage whenever savedJobs changes
  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs))
  }, [savedJobs])

  const saveJob = (job: any) => {
    const savedJob: SavedJob = {
      ...job,
      savedAt: new Date().toISOString(),
    }
    setSavedJobs((prev) => {
      // Check if job is already saved
      if (prev.some((saved) => saved.id === job.id)) {
        return prev
      }
      return [...prev, savedJob]
    })
  }

  const unsaveJob = (jobId: number) => {
    setSavedJobs((prev) => prev.filter((job) => job.id !== jobId))
  }

  const isJobSaved = (jobId: number) => {
    return savedJobs.some((job) => job.id === jobId)
  }

  const toggleSaveJob = (job: any) => {
    if (isJobSaved(job.id)) {
      unsaveJob(job.id)
    } else {
      saveJob(job)
    }
  }

  const clearAllSavedJobs = () => setSavedJobs([])

  return {
    savedJobs,
    saveJob,
    unsaveJob,
    isJobSaved,
    toggleSaveJob,
    clearAllSavedJobs,
  }
}
