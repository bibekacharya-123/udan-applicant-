"use client"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SuccessModal } from "@/components/ui/success-modal"
import {
  Bell,
  LogOut,
  ArrowLeft,
  MapPin,
  DollarSign,
  Clock,
  Building2,
  Calendar,
  Home,
  Utensils,
  Phone,
  FileText,
  Briefcase,
} from "lucide-react"

interface JobDetails {
  id: number
  title: string
  company: string
  location: string
  country: string
  agency: string
  salary: string
  salaryNPR: string
  type: string
  posted?: string
  logo?: string
  photo?: string // New property for job photo
  description: string
  genderRequirement: string
  isUrgent?: boolean
  freeVisa?: boolean
  freeTicket?: boolean
  overtimePolicy: string
  workingHours: string
  annualLeave: string
  foodAccommodation: {
    food: boolean
    accommodation: boolean
  }
  contactPeriod: string
  interviewDates: string[]
  lotNumber: string
}

interface ApplicationStatus {
  id: string
  step: string
  status: "completed" | "pending" | "rejected" | "not_started"
  date?: string
  notes?: string
}

interface JobApplication {
  id: string
  jobId: number
  jobTitle: string
  company: string
  country: string
  appliedDate: string
  lotNumber: string
  currentStage: string
  timeline: ApplicationStatus[]
}

export default function JobDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [activeNavItem, setActiveNavItem] = useState("jobs")
  const [jobDetails, setJobDetails] = useState<JobDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const allJobDetails: JobDetails[] = [
    {
      id: 1,
      title: "Construction Worker",
      company: "Dubai Construction Co.",
      location: "Dubai",
      country: "UAE",
      agency: "Global Manpower",
      salary: "$2,500/month",
      salaryNPR: "NPR 3,35,000/month",
      type: "Full-time",
      posted: "2 hours ago",
      logo: "/construction-company-logo.png",
      photo: "/construction-job-photo.jpg", // Example photo
      description:
        "Join our team building the future of Dubai. We are looking for experienced construction workers to work on high-rise building projects. The role involves concrete work, steel fixing, and general construction activities. Safety training will be provided.",
      genderRequirement: "Male Only",
      isUrgent: true,
  freeVisa: true,
  freeTicket: false,
      overtimePolicy: "1.5x rate after 8 hours, 2x rate on weekends",
      workingHours: "8 hours/day, 6 days/week",
      annualLeave: "30 days paid annual leave",
      foodAccommodation: {
        food: true,
        accommodation: true,
      },
      contactPeriod: "2 years renewable",
      interviewDates: ["2024-01-15", "2024-01-20", "2024-01-25"],
      lotNumber: "LOT-2024-UAE-001",
    },
    {
      id: 2,
      title: "Hotel Staff",
      company: "Marriott International",
      location: "Doha",
      country: "Qatar",
      agency: "Elite Recruitment",
      salary: "$2,200/month",
      salaryNPR: "NPR 2,95,000/month",
      type: "Full-time",
      posted: "4 hours ago",
      logo: "/hotel-company-logo.jpg",
      photo: "/hotel-job-photo.jpg", // Example photo
      description:
        "Hospitality professionals needed for luxury hotel operations in Doha. Responsibilities include guest services, housekeeping, and food service operations. Previous hotel experience preferred.",
      genderRequirement: "Any",
      isUrgent: false,
  freeVisa: true,
  freeTicket: true,
      overtimePolicy: "Standard overtime rates apply",
      workingHours: "8 hours/day, 5 days/week with rotating shifts",
      annualLeave: "21 days paid annual leave",
      foodAccommodation: {
        food: true,
        accommodation: true,
      },
      contactPeriod: "3 years",
      interviewDates: ["2024-01-18", "2024-01-22"],
      lotNumber: "LOT-2024-QAT-002",
    },
    // Add more job details as needed
  ]

  useEffect(() => {
    const jobId = Number.parseInt(params.id as string)
    const job = allJobDetails.find((j) => j.id === jobId)

    setTimeout(() => {
      setJobDetails(job || null)
      setLoading(false)
    }, 500)
  }, [params.id])

  const handleNavigation = (item: string) => {
    if (item === "dashboard") {
      router.push("/dashboard")
    } else if (item === "jobs") {
      router.push("/jobs")
    } else if (item === "countries") {
      router.push("/countries")
    } else if (item === "agencies") {
      router.push("/agencies")
    } else if (item === "applications") {
      router.push("/applications")
    } else if (item === "logout") {
      console.log("Logging out...")
    }
  }

  const handleApplyNow = () => {
    if (!jobDetails) return

    // Create new application with timeline
    const newApplication: JobApplication = {
      id: `app_${Date.now()}`,
      jobId: jobDetails.id,
      jobTitle: jobDetails.title,
      company: jobDetails.company,
      country: jobDetails.country,
      appliedDate: new Date().toISOString().split("T")[0],
      lotNumber: jobDetails.lotNumber,
      currentStage: "CV Review",
      timeline: [
        {
          id: "cv",
          step: "CV Review",
          status: "pending",
          date: new Date().toISOString().split("T")[0],
          notes: "Application submitted, waiting for CV review",
        },
        {
          id: "interview",
          step: "Interview",
          status: "not_started",
        },
        {
          id: "labour_permit",
          step: "Labour Permit",
          status: "not_started",
        },
        {
          id: "medical",
          step: "Medical Examination",
          status: "not_started",
        },
        {
          id: "air_ticket",
          step: "Air Ticket",
          status: "not_started",
        },
        {
          id: "deployment",
          step: "Candidate Deployed",
          status: "not_started",
        },
      ],
    }

    // Save to localStorage
    const existingApplications = JSON.parse(localStorage.getItem("jobApplications") || "[]")
    const updatedApplications = [...existingApplications, newApplication]
    localStorage.setItem("jobApplications", JSON.stringify(updatedApplications))

    console.log("Application saved:", newApplication)
    setShowSuccessModal(true)
  }

  const handleModalConfirm = () => {
    setShowSuccessModal(false)
    setTimeout(() => {
      router.push("/dashboard")
    }, 300)
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
        <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading job details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!jobDetails) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
        <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h2>
            <p className="text-gray-600 mb-4">The job you're looking for doesn't exist.</p>
            <Button onClick={() => router.push("/jobs")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Jobs
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => router.push("/jobs")}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Jobs
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-primary">Job Details</h1>
                  <p className="text-sm text-gray-600">Complete information about this opportunity</p>
                </div>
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
          <div className="p-6 max-w-4xl mx-auto">
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={jobDetails.logo || "/placeholder.svg?height=80&width=80"}
                      alt={jobDetails.company}
                      className="h-20 w-20 rounded-lg object-cover border border-gray-200"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{jobDetails.title}</h1>
                        <div className="flex items-center gap-2 mb-2">
                          <Building2 className="h-5 w-5 text-gray-500" />
                          <span className="text-lg text-gray-700">{jobDetails.company}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-600">{jobDetails.agency}</span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {jobDetails.location}, {jobDetails.country}
                          </span>
                          <Badge variant="secondary">{jobDetails.type}</Badge>
                          {jobDetails.isUrgent && <Badge variant="destructive">URGENT</Badge>}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary mb-1">{jobDetails.salary}</div>
                        <div className="text-lg text-gray-600">{jobDetails.salaryNPR}</div>
                        <div className="text-sm text-gray-500 mt-2">Lot: {jobDetails.lotNumber}</div>
                      </div>
                    </div>

                    <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={handleApplyNow}>
                      Apply Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Job Description
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{jobDetails.description}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Work Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Working Hours
                        </h4>
                        <p className="text-gray-700">{jobDetails.workingHours}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <DollarSign className="h-4 w-4" />
                          Overtime Policy
                        </h4>
                        <p className="text-gray-700">{jobDetails.overtimePolicy}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Annual Leave
                        </h4>
                        <p className="text-gray-700">{jobDetails.annualLeave}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Contract Period
                        </h4>
                        <p className="text-gray-700">{jobDetails.contactPeriod}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Home className="h-5 w-5" />
                      Food & Accommodation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Utensils className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Food</p>
                          <p className="text-sm text-gray-600">
                            {jobDetails.foodAccommodation.food ? "Provided" : "Not Provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Home className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="font-medium">Accommodation</p>
                          <p className="text-sm text-gray-600">
                            {jobDetails.foodAccommodation.accommodation ? "Provided" : "Not Provided"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Gender Requirement</p>
                      <p className="text-gray-900">{jobDetails.genderRequirement}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500">Posted</p>
                      <p className="text-gray-900">{jobDetails.posted || "Recently"}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500">Lot Number</p>
                      <p className="text-gray-900 font-mono text-sm">{jobDetails.lotNumber}</p>
                    </div>
                    {typeof jobDetails.freeVisa !== "undefined" && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">Free Visa</p>
                        <p className="text-gray-900">{jobDetails.freeVisa ? "Yes" : "No"}</p>
                      </div>
                    )}

                    {typeof jobDetails.freeTicket !== "undefined" && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">Free Ticket</p>
                        <p className="text-gray-900">{jobDetails.freeTicket ? "Yes" : "No"}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Interview Dates
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {jobDetails.interviewDates.map((date, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">
                            {new Date(date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90" onClick={handleApplyNow}>
                      Apply for This Job
                    </Button>
                    <p className="text-xs text-gray-500 text-center mt-2">Click to start your application process</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* New section for job photo */}
            <div className="mt-8 flex justify-center">
              <div className="border rounded-lg p-4 bg-white shadow w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl flex flex-col items-center">
                <h3 className="text-lg font-semibold mb-4 text-center">Job Photo</h3>
                <img
                  src={jobDetails.photo || "/placeholder.svg?height=240&width=360"}
                  alt={jobDetails.title + " photo"}
                  className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-48 sm:h-56 md:h-64 lg:h-72 object-cover rounded-xl border shadow-md transition-all duration-300"
                  style={{ aspectRatio: '16/9' }}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Application Submitted Successfully!"
        message={`Your application for ${jobDetails.title} at ${jobDetails.company} has been submitted successfully. You can track your application status in My Applications.`}
        onConfirm={handleModalConfirm}
        confirmText="Go to Dashboard"
      />
    </div>
  )
}
