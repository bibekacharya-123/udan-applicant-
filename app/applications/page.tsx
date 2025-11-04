"use client"
import { useState, useEffect } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { SearchBar } from "@/components/dashboard/search-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Users,
  Heart,
  Plane,
  MapPin,
  Building2,
  Calendar,
  Briefcase,
  Search,
  Shield,
  ShieldCheck,
  CreditCard,
  FileCheck,
  Stethoscope,
  UserCheck,
  FileImage,
} from "lucide-react"

interface ApplicantData {
  fullName: string
  phoneNumber: string
  email: string
  citizenshipNumber: string
  agencyName?: string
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
  jobTitle: string
  company: string
  country: string
  appliedDate: string
  lotNumber: string
  currentStage: string
  timeline: ApplicationStatus[]
  applicantData?: ApplicantData
}

// Ensure timeline contains the required steps after the interview in the correct order.
const ensureTimelineSteps = (application: JobApplication): JobApplication => {
  const requiredAfterInterview = [
    "passport_submitted",
    "police_report",
    "work_permit",
    "visa",
    "labour_permit",
  ]

  const existingMap = new Map(application.timeline.map((t) => [t.id, t]))
  const pushed = new Set<string>()
  const newTimeline: ApplicationStatus[] = []

  const humanLabel = (id: string) => {
    switch (id) {
      case "passport_submitted":
        return "Passport Submitted"
      case "police_report":
        return "Police Report"
      case "work_permit":
        return "Work Permit"
      case "visa":
        return "Visa"
      case "labour_permit":
        return "Labour Permit"
      default:
        return id.replace(/_/g, " ")
    }
  }

  for (const step of application.timeline) {
    if (step.id === "interview") {
      // push the interview step
      newTimeline.push(step)
      pushed.add(step.id)

      // then push required steps (existing or default not_started)
      for (const id of requiredAfterInterview) {
        if (existingMap.has(id)) {
          const existing = existingMap.get(id) as ApplicationStatus
          newTimeline.push(existing)
          pushed.add(id)
        } else {
          newTimeline.push({ id, step: humanLabel(id), status: "not_started" })
          pushed.add(id)
        }
      }
      continue
    }

    // skip required steps here — they were added immediately after interview
    if (requiredAfterInterview.includes(step.id)) {
      continue
    }

    // otherwise keep the step
    newTimeline.push(step)
    pushed.add(step.id)
  }

  // If there was no interview in the original timeline, append required steps at the end (if not present)
  if (!pushed.has("interview")) {
    for (const id of requiredAfterInterview) {
      if (existingMap.has(id) && !pushed.has(id)) {
        newTimeline.push(existingMap.get(id) as ApplicationStatus)
        pushed.add(id)
      } else if (!pushed.has(id)) {
        newTimeline.push({ id, step: humanLabel(id), status: "not_started" })
        pushed.add(id)
      }
    }
  }

  return { ...application, timeline: newTimeline }
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<JobApplication[]>([])
  const [filteredApplications, setFilteredApplications] = useState<JobApplication[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    // Load applications from localStorage or API
    const savedApplications = localStorage.getItem("jobApplications")
    if (savedApplications) {
      const parsedApplications = JSON.parse(savedApplications) as JobApplication[]
      const normalized = parsedApplications.map((app) => ensureTimelineSteps(app))
      setApplications(normalized)
      setFilteredApplications(normalized)
    } else {
      // Sample data for demonstration
      const sampleApplications: JobApplication[] = [
        {
          id: "1",
          jobTitle: "Construction Worker",
          company: "Dubai Construction Co.",
          country: "UAE",
          appliedDate: "2024-01-15",
          lotNumber: "LOT-2024-001",
          currentStage: "Interview",
          timeline: [
            {
              id: "document_review",
              step: "CV/Document Review",
              status: "completed" as const,
              date: "2024-01-16",
              notes: "CV and documents accepted by employer",
            },
            {
              id: "interview",
              step: "Interview",
              status: "pending" as const,
              date: "2024-01-20",
              notes: "Interview scheduled for next week",
            },
            {
              id: "passport_submitted",
              step: "Passport Submitted",
              status: "not_started" as const,
            },
            {
              id: "police_report",
              step: "Police Report",
              status: "not_started" as const,
            },
            {
              id: "work_permit",
              step: "Work Permit",
              status: "not_started" as const,
            },
            {
              id: "visa",
              step: "Visa",
              status: "not_started" as const,
            },
            {
              id: "labour_permit",
              step: "Labour Permit",
              status: "not_started" as const,
            },
            {
              id: "medical",
              step: "Medical Examination",
              status: "not_started" as const,
            },
            {
              id: "air_ticket",
              step: "Air Ticket",
              status: "not_started" as const,
            },
            {
              id: "deployment",
              step: "Candidate Deployed",
              status: "not_started" as const,
            },
          ],
          applicantData: {
            fullName: "John Doe",
            phoneNumber: "123-456-7890",
            email: "john.doe@example.com",
            citizenshipNumber: "CIT-123456",
            agencyName: "Global Recruitment Agency",
          },
        },
        {
          id: "2",
          jobTitle: "Chef",
          company: "Luxury Hotel Group",
          country: "Qatar",
          appliedDate: "2024-01-20",
          lotNumber: "LOT-2024-002",
          currentStage: "Medical Examination",
          timeline: [
            {
              id: "document_review",
              step: "CV/Document Review",
              status: "completed" as const,
              date: "2024-01-21",
              notes: "CV and documents accepted by employer",
            },
            {
              id: "interview",
              step: "Interview",
              status: "completed" as const,
              date: "2024-01-25",
              notes: "Successfully passed video interview",
            },
            {
              id: "passport_submitted",
              step: "Passport Submitted",
              status: "completed" as const,
              date: "2024-01-28",
              notes: "Original passport submitted to agency",
            },
            {
              id: "police_report",
              step: "Police Report",
              status: "completed" as const,
              date: "2024-01-30",
              notes: "Police clearance certificate obtained",
            },
            {
              id: "work_permit",
              step: "Work Permit",
              status: "completed" as const,
              date: "2024-02-01",
              notes: "Work permit approved by authorities",
            },
            {
              id: "visa",
              step: "Visa",
              status: "completed" as const,
              date: "2024-02-03",
              notes: "Visa approved and stamped",
            },
            {
              id: "labour_permit",
              step: "Labour Permit",
              status: "completed" as const,
              date: "2024-02-01",
              notes: "Labour permit processed",
            },
            {
              id: "medical",
              step: "Medical Examination",
              status: "pending" as const,
              date: "2024-02-05",
              notes: "Medical examination scheduled at authorized center",
            },
            {
              id: "air_ticket",
              step: "Air Ticket",
              status: "not_started" as const,
            },
            {
              id: "deployment",
              step: "Candidate Deployed",
              status: "not_started" as const,
            },
          ],
          applicantData: {
            fullName: "Maria Garcia",
            phoneNumber: "987-654-3210",
            email: "maria.garcia@email.com",
            citizenshipNumber: "CIT-789012",
            agencyName: "Elite Placement Services",
          },
        },
        {
          id: "3",
          jobTitle: "Nurse",
          company: "Healthcare International",
          country: "Saudi Arabia",
          appliedDate: "2024-02-01",
          lotNumber: "LOT-2024-003",
          currentStage: "CV Review",
          timeline: [
            {
              id: "document_review",
              step: "CV/Document Review",
              status: "pending" as const,
              date: "2024-02-02",
              notes: "Documents under review by employer",
            },
            {
              id: "interview",
              step: "Interview",
              status: "not_started" as const,
            },
            {
              id: "passport_submitted",
              step: "Passport Submitted",
              status: "not_started" as const,
            },
            {
              id: "police_report",
              step: "Police Report",
              status: "not_started" as const,
            },
            {
              id: "work_permit",
              step: "Work Permit",
              status: "not_started" as const,
            },
            {
              id: "visa",
              step: "Visa",
              status: "not_started" as const,
            },
            {
              id: "labour_permit",
              step: "Labour Permit",
              status: "not_started" as const,
            },
            {
              id: "medical",
              step: "Medical Examination",
              status: "not_started" as const,
            },
            {
              id: "air_ticket",
              step: "Air Ticket",
              status: "not_started" as const,
            },
            {
              id: "deployment",
              step: "Candidate Deployed",
              status: "not_started" as const,
            },
          ],
          applicantData: {
            fullName: "Ahmed Hassan",
            phoneNumber: "555-123-4567",
            email: "ahmed.hassan@email.com",
            citizenshipNumber: "CIT-345678",
            agencyName: "Professional Overseas Recruitment",
          },
        },
      ]
      const normalizedSamples = sampleApplications.map((app) => ensureTimelineSteps(app))
      setApplications(normalizedSamples)
      setFilteredApplications(normalizedSamples)
    }
  }, [])

  // Update filtered applications when search query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredApplications(applications)
    } else {
      const filtered = applications.filter((application) => {
        const searchLower = searchQuery.toLowerCase()
        return (
          application.jobTitle.toLowerCase().includes(searchLower) ||
          application.company.toLowerCase().includes(searchLower) ||
          application.country.toLowerCase().includes(searchLower) ||
          application.applicantData?.fullName.toLowerCase().includes(searchLower) ||
          application.applicantData?.email.toLowerCase().includes(searchLower) ||
          application.applicantData?.agencyName?.toLowerCase().includes(searchLower) ||
          application.lotNumber.toLowerCase().includes(searchLower)
        )
      })
      setFilteredApplications(filtered)
    }
  }, [applications, searchQuery])

  const handleSearch = (query: string, location?: string, jobType?: string) => {
    setSearchQuery(query)
  }

  const getStatusIcon = (status: ApplicationStatus["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-500" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
    }
  }

  const getStepIcon = (stepId: string) => {
    switch (stepId) {
      case "document_review":
        return <FileText className="h-4 w-4 text-blue-500" />
      case "interview":
        return <Users className="h-4 w-4 text-purple-500" />
      case "passport_submitted":
        return <FileImage className="h-4 w-4 text-indigo-500" />
      case "police_report":
        return <Shield className="h-4 w-4 text-orange-500" />
      case "work_permit":
        return <FileCheck className="h-4 w-4 text-teal-500" />
      case "visa":
        return <CreditCard className="h-4 w-4 text-green-500" />
      case "labour_permit":
        return <ShieldCheck className="h-4 w-4 text-cyan-500" />
      case "medical":
        return <Stethoscope className="h-4 w-4 text-red-500" />
      case "air_ticket":
        return <Plane className="h-4 w-4 text-sky-500" />
      case "deployment":
        return <UserCheck className="h-4 w-4 text-emerald-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status: ApplicationStatus["status"]) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-800 border-green-200 font-medium px-3 py-1">
            <CheckCircle className="h-3 w-3 mr-1" />
            Completed
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 border-red-200 font-medium px-3 py-1">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 font-medium px-3 py-1">
            <Clock className="h-3 w-3 mr-1" />
            In Progress
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="text-gray-600 border-gray-300 font-medium px-3 py-1">
            <Clock className="h-3 w-3 mr-1 text-gray-400" />
            Awaiting
          </Badge>
        )
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeItem="applications" />

      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">My Applicants</h1>
            <p className="text-gray-600 mt-2">Track the status of your applicants' job applications</p>
          </div>

          <SearchBar onSearch={handleSearch} />

          {applications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Applicants Yet</h3>
                <p className="text-gray-600 mb-4">You haven't submitted any applications for applicants yet.</p>
                <Button onClick={() => (window.location.href = "/jobs")}>Browse Jobs</Button>
              </CardContent>
            </Card>
          ) : filteredApplications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Results Found</h3>
                <p className="text-gray-600 mb-4">No applicants match your search criteria. Try adjusting your search terms.</p>
              </CardContent>
            </Card>
          ) : (
            <Accordion type="single" collapsible className="space-y-6">
              {filteredApplications.map((application) => (
                <AccordionItem key={application.id} value={application.id} className="border rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                  <AccordionTrigger className="px-6 py-5 hover:no-underline">
                    <div className="flex justify-between items-center w-full mr-4">
                      <div className="text-left">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {(application.applicantData?.fullName || "A").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">
                              {application.applicantData?.fullName || "Applicant"}
                            </h3>
                            <p className="text-sm font-medium text-blue-600">{application.jobTitle}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 mt-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
                            <Building2 className="h-4 w-4 text-gray-500" />
                            <span className="font-medium">{application.company}</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-full">
                            <MapPin className="h-4 w-4 text-blue-500" />
                            <span className="font-medium text-blue-700">{application.country}</span>
                          </div>
                          {application.applicantData?.agencyName && (
                            <div className="flex items-center gap-2 px-3 py-1 bg-purple-100 rounded-full">
                              <Building2 className="h-4 w-4 text-purple-500" />
                              <span className="font-medium text-purple-700">{application.applicantData.agencyName}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="mb-3">
                          <Badge variant="outline" className="px-3 py-1 font-semibold border-2 border-indigo-200 text-indigo-700 bg-indigo-50">
                            {application.lotNumber}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          <p className="text-gray-500 mb-1">Current Stage</p>
                          <p className="font-bold text-gray-900 text-base">{application.currentStage}</p>
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="px-6 pb-6">
                    <div className="border-t pt-6">
                      <div className="flex items-center gap-3 mb-6 p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Calendar className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Application Submitted</p>
                          <p className="text-sm font-bold text-gray-900">
                            {new Date(application.appliedDate).toLocaleDateString('en-US', { 
                              weekday: 'long',
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                      </div>

                      {application.applicantData && (
                        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                          <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Users className="h-5 w-5 text-blue-500" />
                            Candidate Information
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Users className="h-5 w-5 text-blue-600" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 font-medium">Full Name</p>
                                <p className="text-sm font-semibold text-gray-900">{application.applicantData.fullName}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <Users className="h-5 w-5 text-green-600" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 font-medium">Phone Number</p>
                                <p className="text-sm font-semibold text-gray-900">{application.applicantData.phoneNumber}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                <Users className="h-5 w-5 text-purple-600" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 font-medium">Email Address</p>
                                <p className="text-sm font-semibold text-gray-900">{application.applicantData.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                                <FileImage className="h-5 w-5 text-orange-600" />
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 font-medium">Citizenship Number</p>
                                <p className="text-sm font-semibold text-gray-900">{application.applicantData.citizenshipNumber}</p>
                              </div>
                            </div>
                            {application.applicantData.agencyName && (
                              <div className="md:col-span-2 flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-100">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                  <Building2 className="h-5 w-5 text-indigo-600" />
                                </div>
                                <div>
                                  <p className="text-xs text-gray-500 font-medium">Recruitment Agency</p>
                                  <p className="text-sm font-semibold text-gray-900">{application.applicantData.agencyName}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-gray-900 flex items-center gap-2 text-lg">
                            <Briefcase className="h-6 w-6 text-blue-500" />
                            Application Journey
                          </h4>
                          <div className="text-right">
                            {(() => {
                              const completedSteps = application.timeline.filter(step => step.status === 'completed').length;
                              const totalSteps = application.timeline.length;
                              const percentage = Math.round((completedSteps / totalSteps) * 100);
                              return (
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-gray-600">
                                    {completedSteps} of {totalSteps} completed
                                  </span>
                                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                                    <div 
                                      className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-300"
                                      style={{ width: `${percentage}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-sm font-bold text-gray-900">{percentage}%</span>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">
                          Track your candidate's progress through each step of the employment process
                        </p>
                      </div>

                      <div className="relative">
                        <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-200"></div>
                        
                        <div className="space-y-6">
                          {application.timeline.map((step, index) => (
                            <div key={step.id} className={`relative flex items-start gap-6 p-4 rounded-lg border transition-all duration-200 hover:shadow-md ${
                              step.status === 'completed' ? 'bg-green-50 border-green-200' :
                              step.status === 'pending' ? 'bg-yellow-50 border-yellow-200' :
                              step.status === 'rejected' ? 'bg-red-50 border-red-200' :
                              'bg-gray-50 border-gray-200'
                            }`}>
                              {/* Step number circle */}
                              <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 text-sm font-semibold ${
                                step.status === 'completed' ? 'bg-green-500 border-green-500 text-white' :
                                step.status === 'pending' ? 'bg-yellow-500 border-yellow-500 text-white' :
                                step.status === 'rejected' ? 'bg-red-500 border-red-500 text-white' :
                                'bg-white border-gray-300 text-gray-400'
                              }`}>
                                {step.status === 'completed' ? (
                                  <CheckCircle className="h-4 w-4" />
                                ) : step.status === 'rejected' ? (
                                  <XCircle className="h-4 w-4" />
                                ) : step.status === 'pending' ? (
                                  <Clock className="h-4 w-4" />
                                ) : (
                                  index + 1
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-3">
                                    {getStepIcon(step.id)}
                                    <h5 className="font-semibold text-gray-900 text-lg">{step.step}</h5>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {getStatusBadge(step.status)}
                                  </div>
                                </div>

                                {step.date && (
                                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(step.date).toLocaleDateString('en-US', { 
                                      weekday: 'short',
                                      year: 'numeric', 
                                      month: 'short', 
                                      day: 'numeric' 
                                    })}
                                  </div>
                                )}

                                {step.notes && (
                                  <p className="text-sm text-gray-700 bg-white/60 p-2 rounded border-l-4 border-blue-200">
                                    {step.notes}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </div>
    </div>
  )
}
