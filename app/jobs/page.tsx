"use client"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Sidebar } from "@/components/dashboard/sidebar"
import { JobCard } from "@/components/dashboard/job-card"
import { JobFilters } from "@/components/dashboard/job-filters"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, LogOut, Search, Briefcase, Filter } from "lucide-react"

interface FilterState {
  country: string
  agency: string
  salaryRange: [number, number]
  genderRequirement: string
  urgentOnly: boolean
}

export default function JobsPage() {
  const [activeNavItem, setActiveNavItem] = useState("jobs")
  const [searchQuery, setSearchQuery] = useState("")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    country: "All Countries",
    agency: "All Agencies",
    salaryRange: [20000, 150000],
    genderRequirement: "any",
    urgentOnly: false,
  })

  // All jobs data combined from latest and recommended
  const allJobs = [
    {
      id: 1,
      title: "Construction Worker",
      company: "Dubai Construction Co.",
      location: "Dubai",
      country: "UAE",
      agency: "Global Manpower",
      salary: "$2,500/month",
      salaryAmount: 75000,
      type: "Full-time",
      posted: "2 hours ago",
      logo: "/construction-company-logo.png",
      description: "Join our team building the future of Dubai. Experience in concrete work preferred.",
      genderRequirement: "male",
      isUrgent: true,
      freeVisa: true,
      freeTicket: false,
    },
    {
      id: 2,
      title: "Hotel Staff",
      company: "Marriott International",
      location: "Doha",
      country: "Qatar",
      agency: "Elite Recruitment",
      salary: "$2,200/month",
      salaryAmount: 66000,
      type: "Full-time",
      posted: "4 hours ago",
      logo: "/hotel-company-logo.jpg",
      description: "Hospitality professionals needed for luxury hotel operations in Doha.",
      genderRequirement: "any",
      isUrgent: false,
      freeVisa: true,
      freeTicket: true,
    },
    {
      id: 3,
      title: "Factory Worker",
      company: "Samsung Electronics",
      location: "Seoul",
      country: "South Korea",
      agency: "Asia Pacific Jobs",
      salary: "$2,800/month",
      salaryAmount: 84000,
      type: "Contract",
      posted: "6 hours ago",
      logo: "/electronics-company-logo.png",
      description: "Manufacturing positions available in state-of-the-art electronics facility.",
      genderRequirement: "no-preference",
      isUrgent: true,
      freeVisa: false,
      freeTicket: false,
    },
    {
      id: 4,
      title: "Restaurant Server",
      company: "International Hotels Group",
      location: "Singapore",
      country: "Singapore",
      agency: "Premier Placements",
      salary: "$2,400/month",
      salaryAmount: 72000,
      type: "Full-time",
      match: "95%",
      logo: "/restaurant-logo.png",
      description: "Fine dining experience required. Excellent English communication skills needed.",
      genderRequirement: "any",
      isUrgent: false,
      freeVisa: false,
      freeTicket: true,
    },
    {
      id: 5,
      title: "Warehouse Assistant",
      company: "Amazon Logistics",
      location: "Berlin",
      country: "Germany",
      agency: "Worldwide Workforce",
      salary: "$3,200/month",
      salaryAmount: 96000,
      type: "Full-time",
      match: "88%",
      logo: "/logistics-company-logo.png",
      description: "Physical work in modern warehouse facility. Training provided.",
      genderRequirement: "male",
      isUrgent: true,
      freeVisa: false,
      freeTicket: false,
    },
    {
      id: 6,
      title: "Care Assistant",
      company: "Sunrise Senior Living",
      location: "Toronto",
      country: "Canada",
      agency: "Global Manpower",
      salary: "$2,900/month",
      salaryAmount: 87000,
      type: "Full-time",
      match: "92%",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Compassionate care for elderly residents. Healthcare experience preferred.",
      genderRequirement: "female",
      isUrgent: false,
      freeVisa: true,
      freeTicket: false,
    },
    {
      id: 7,
      title: "Security Guard",
      company: "Al Haramain Security",
      location: "Riyadh",
      country: "Saudi Arabia",
      agency: "Gulf Opportunities",
      salary: "$2,300/month",
      salaryAmount: 69000,
      type: "Full-time",
      posted: "8 hours ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Security personnel needed for commercial buildings and residential complexes.",
      genderRequirement: "male",
      isUrgent: false,
      freeVisa: false,
      freeTicket: false,
    },
    {
      id: 8,
      title: "Housekeeping Staff",
      company: "Shangri-La Hotels",
      location: "Kuala Lumpur",
      country: "Malaysia",
      agency: "International Careers",
      salary: "$1,800/month",
      salaryAmount: 54000,
      type: "Full-time",
      posted: "12 hours ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Join our housekeeping team at luxury hotel chain. Training provided.",
      genderRequirement: "female",
      isUrgent: true,
      freeVisa: false,
      freeTicket: true,
    },
    {
      id: 9,
      title: "Retail Assistant",
      company: "Emirates Mall",
      location: "Dubai",
      country: "UAE",
      agency: "Retail Experts",
      salary: "$2,000/month",
      salaryAmount: 60000,
      type: "Full-time",
      posted: "1 day ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Customer service role in premium shopping mall environment.",
      genderRequirement: "any",
      isUrgent: false,
    },
    {
      id: 10,
      title: "Nurse",
      company: "King Faisal Hospital",
      location: "Riyadh",
      country: "Saudi Arabia",
      agency: "Healthcare Professionals",
      salary: "$3,200/month",
      salaryAmount: 96000,
      type: "Full-time",
      posted: "2 days ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Registered nurses needed for leading healthcare facility.",
      genderRequirement: "female",
      isUrgent: true,
    },
  ]

  // Filter jobs based on search query and filters
  const filteredJobs = useMemo(() => {
    let filtered = allJobs

    // Search query filter
    if (searchQuery) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.description?.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply other filters
    filtered = filtered.filter((job) => {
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

    return filtered
  }, [allJobs, searchQuery, filters])

  const handleNavigation = (item: string) => {
    if (item === "dashboard") {
      window.location.href = "/dashboard"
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

  const handleSearch = () => {
    // Search is handled by the useMemo filter
    console.log("Search triggered:", searchQuery)
  }

  const clearFilters = () => {
    setFilters({
      country: "All Countries",
      agency: "All Agencies",
      salaryRange: [20000, 150000],
      genderRequirement: "any",
      urgentOnly: false,
    })
    setSearchQuery("")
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
                <h1 className="text-2xl font-bold text-primary">Jobs</h1>
                <p className="text-sm text-gray-600">Discover {filteredJobs.length} job opportunities abroad</p>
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
            {/* Search and Filters Section */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Redesigned Search & Filter Bar */}
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-6 text-gray-400" />
                      <Input
                        placeholder="Search for jobs, companies, locations..."
                        className="pl-10 h-12 rounded-r-none border-r-0"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Button
                      className="h-12 rounded-l-none border-l-0 md:w-auto w-full"
                      onClick={handleSearch}
                    >
                      Search
                    </Button>
                    <Button
                      variant="outline"
                      className="h-12 md:w-auto w-full flex items-center gap-2"
                      onClick={() => setFiltersOpen(!filtersOpen)}
                    >
                      <Filter className="h-5 w-5" />
                      {filtersOpen ? "Hide Filters" : "Show Filters"}
                    </Button>
                    <Button
                      variant="ghost"
                      className="h-12 md:w-auto w-full"
                      onClick={clearFilters}
                    >
                      Clear All
                    </Button>
                  </div>
                  {/* Filters Panel (collapsible) */}
                  {filtersOpen && (
                    <div className="pt-2">
                      <JobFilters
                        onFiltersChange={setFilters}
                        isOpen={filtersOpen}
                        onToggle={() => setFiltersOpen(!filtersOpen)}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Jobs Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  All Jobs
                  <span className="text-sm font-normal text-gray-500">
                    ({filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"})
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredJobs.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filteredJobs.map((job) => (
                      <JobCard key={job.id} job={job} showMatch={!!job.match} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                    <p className="text-gray-600 mb-4">
                      Try adjusting your search criteria or filters to find more opportunities.
                    </p>
                    <Button variant="outline" onClick={clearFilters}>
                      Clear all filters
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
