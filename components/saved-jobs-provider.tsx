"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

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
  freeVisa?: boolean
  freeTicket?: boolean
  savedAt: string
}

interface SavedJobsContextValue {
  savedJobs: SavedJob[]
  saveJob: (job: any) => void
  unsaveJob: (jobId: number) => void
  isJobSaved: (jobId: number) => boolean
  toggleSaveJob: (job: any) => void
  clearAllSavedJobs: () => void
}

const SavedJobsContext = createContext<SavedJobsContextValue | null>(null)

export function SavedJobsProvider({ children }: { children: React.ReactNode }) {
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([])

  // Load saved jobs from localStorage once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("savedJobs")
      if (saved) setSavedJobs(JSON.parse(saved))
    } catch (error) {
      console.error("Failed to read saved jobs from localStorage:", error)
    }
  }, [])

  // Persist saved jobs
  useEffect(() => {
    try {
      localStorage.setItem("savedJobs", JSON.stringify(savedJobs))
    } catch (error) {
      console.error("Failed to write saved jobs to localStorage:", error)
    }
  }, [savedJobs])

  const saveJob = (job: any) => {
    const savedJob: SavedJob = {
      ...job,
      savedAt: new Date().toISOString(),
    }
    setSavedJobs((prev) => {
      if (prev.some((s) => s.id === job.id)) return prev
      return [...prev, savedJob]
    })
  }

  const unsaveJob = (jobId: number) => {
    setSavedJobs((prev) => prev.filter((j) => j.id !== jobId))
  }

  const isJobSaved = (jobId: number) => savedJobs.some((j) => j.id === jobId)

  const toggleSaveJob = (job: any) => {
    if (isJobSaved(job.id)) unsaveJob(job.id)
    else saveJob(job)
  }

  const clearAllSavedJobs = () => setSavedJobs([])

  return (
    <SavedJobsContext.Provider
      value={{ savedJobs, saveJob, unsaveJob, isJobSaved, toggleSaveJob, clearAllSavedJobs }}
    >
      {children}
    </SavedJobsContext.Provider>
  )
}

export function useSavedJobsContext() {
  const ctx = useContext(SavedJobsContext)
  if (!ctx) throw new Error("useSavedJobsContext must be used within SavedJobsProvider")
  return ctx
}
