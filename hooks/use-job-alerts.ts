"use client"

import { useState, useEffect, useCallback } from "react"

export interface JobAlert {
  id: string
  title: string
  company: string
  location: string
  postedAt: Date
  isRead: boolean
  jobId: number
}

export interface JobAlertPreferences {
  enabled: boolean
  keywords: string[]
  locations: string[]
  companies: string[]
  salaryMin?: number
  jobTypes: string[]
}

export function useJobAlerts() {
  const [alerts, setAlerts] = useState<JobAlert[]>([])
  const [preferences, setPreferences] = useState<JobAlertPreferences>({
    enabled: true,
    keywords: [],
    locations: [],
    companies: [],
    jobTypes: [],
  })
  const [unreadCount, setUnreadCount] = useState(0)

  // Load alerts and preferences from localStorage
  useEffect(() => {
    const savedAlerts = localStorage.getItem("job-alerts")
    const savedPreferences = localStorage.getItem("job-alert-preferences")

    if (savedAlerts) {
      const parsedAlerts = JSON.parse(savedAlerts).map((alert: any) => ({
        ...alert,
        postedAt: new Date(alert.postedAt),
      }))
      setAlerts(parsedAlerts)
      setUnreadCount(parsedAlerts.filter((alert: JobAlert) => !alert.isRead).length)
    }

    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences))
    }
  }, [])

  // Save alerts to localStorage
  useEffect(() => {
    localStorage.setItem("job-alerts", JSON.stringify(alerts))
    setUnreadCount(alerts.filter((alert) => !alert.isRead).length)
  }, [alerts])

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem("job-alert-preferences", JSON.stringify(preferences))
  }, [preferences])

  const addAlert = useCallback((job: any) => {
    const newAlert: JobAlert = {
      id: `alert-${Date.now()}-${job.id}`,
      title: job.title,
      company: job.company,
      location: job.location,
      postedAt: new Date(),
      isRead: false,
      jobId: job.id,
    }

    setAlerts((prev) => [newAlert, ...prev])
  }, [])

  const markAsRead = useCallback((alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, isRead: true } : alert)))
  }, [])

  const markAllAsRead = useCallback(() => {
    setAlerts((prev) => prev.map((alert) => ({ ...alert, isRead: true })))
  }, [])

  const deleteAlert = useCallback((alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId))
  }, [])

  const clearAllAlerts = useCallback(() => {
    setAlerts([])
  }, [])

  const updatePreferences = useCallback((newPreferences: Partial<JobAlertPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...newPreferences }))
  }, [])

  // Simulate checking for new jobs (in a real app, this would be an API call)
  const checkForNewJobs = useCallback(
    (jobs: any[]) => {
      if (!preferences.enabled) return

      const lastCheck = localStorage.getItem("last-job-check")
      const lastCheckTime = lastCheck ? new Date(lastCheck) : new Date(Date.now() - 24 * 60 * 60 * 1000)

      // Filter jobs that match user preferences and are newer than last check
      const matchingJobs = jobs.filter((job) => {
        const jobPosted = new Date(job.posted || Date.now())
        if (jobPosted <= lastCheckTime) return false

        // Check keywords
        if (preferences.keywords.length > 0) {
          const hasKeyword = preferences.keywords.some(
            (keyword) =>
              job.title.toLowerCase().includes(keyword.toLowerCase()) ||
              job.description?.toLowerCase().includes(keyword.toLowerCase()),
          )
          if (!hasKeyword) return false
        }

        // Check locations
        if (preferences.locations.length > 0) {
          const hasLocation = preferences.locations.some(
            (location) =>
              job.location.toLowerCase().includes(location.toLowerCase()) ||
              job.country?.toLowerCase().includes(location.toLowerCase()),
          )
          if (!hasLocation) return false
        }

        // Check companies
        if (preferences.companies.length > 0) {
          const hasCompany = preferences.companies.some(
            (company) =>
              job.company.toLowerCase().includes(company.toLowerCase()) ||
              job.agency?.toLowerCase().includes(company.toLowerCase()),
          )
          if (!hasCompany) return false
        }

        // Check job types
        if (preferences.jobTypes.length > 0) {
          const hasJobType = preferences.jobTypes.includes(job.type)
          if (!hasJobType) return false
        }

        // Check salary minimum
        if (preferences.salaryMin && job.salaryAmount && job.salaryAmount < preferences.salaryMin) {
          return false
        }

        return true
      })

      // Add alerts for matching jobs
      matchingJobs.forEach((job) => addAlert(job))

      // Update last check time
      localStorage.setItem("last-job-check", new Date().toISOString())
    },
    [preferences, addAlert],
  )

  return {
    alerts,
    preferences,
    unreadCount,
    addAlert,
    markAsRead,
    markAllAsRead,
    deleteAlert,
    clearAllAlerts,
    updatePreferences,
    checkForNewJobs,
  }
}
