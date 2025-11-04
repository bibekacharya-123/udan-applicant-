"use client"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { JobCard } from "@/components/dashboard/job-card"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  ArrowLeft,
  Search,
  MapPin,
  Star,
  CheckCircle,
  Users,
  TrendingUp,
  Award,
  Briefcase,
  Building2,
  Globe,
  Bell,
  LogOut,
} from "lucide-react"
import { SearchBar } from "@/components/dashboard/search-bar"

export default function AgenciesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAgency, setSelectedAgency] = useState<string | null>(null)
  const [activeNavItem, setActiveNavItem] = useState("agencies")

  // Sample agencies data with more details
  const agencies = [
    {
      name: "Global Workforce Solutions",
      rating: 4.8,
      jobs: 342,
      verified: true,
      location: "Kathmandu, Nepal",
      specialties: ["Gulf Countries", "Construction", "Hospitality"],
      successRate: "94%",
      established: "2015",
      totalPlacements: "12,500+",
      description:
        "Leading manpower agency specializing in Gulf countries with highest success rate in construction and hospitality sectors.",
      logo: "/global-workforce-logo.jpg",
    },
    {
      name: "International Career Partners",
      rating: 4.6,
      jobs: 298,
      verified: true,
      location: "Lalitpur, Nepal",
      specialties: ["Asia Pacific", "Hospitality", "Manufacturing"],
      successRate: "91%",
      established: "2012",
      totalPlacements: "9,800+",
      description:
        "Trusted partner for Asia Pacific opportunities with strong network in hospitality and manufacturing industries.",
      logo: "/international-career-logo.jpg",
    },
    {
      name: "Overseas Employment Services",
      rating: 4.5,
      jobs: 267,
      verified: false,
      location: "Pokhara, Nepal",
      specialties: ["Middle East", "Manufacturing", "Security"],
      successRate: "87%",
      established: "2018",
      totalPlacements: "6,200+",
      description: "Emerging agency with focus on Middle East markets and manufacturing sector placements.",
      logo: "/overseas-employment-logo.jpg",
    },
    {
      name: "World Job Connect",
      rating: 4.7,
      jobs: 234,
      verified: true,
      location: "Biratnagar, Nepal",
      specialties: ["Europe", "Healthcare", "Agriculture"],
      successRate: "92%",
      established: "2010",
      totalPlacements: "15,300+",
      description: "Pioneer in European job placements with expertise in healthcare and agricultural sectors.",
      logo: "/world-job-connect-logo.jpg",
    },
    {
      name: "Elite Recruitment",
      rating: 4.4,
      jobs: 189,
      verified: true,
      location: "Kathmandu, Nepal",
      specialties: ["Qatar", "UAE", "Hotel Management"],
      successRate: "89%",
      established: "2016",
      totalPlacements: "7,900+",
      description: "Specialized in luxury hotel and hospitality placements in Qatar and UAE markets.",
      logo: "/elite-recruitment-logo.jpg",
    },
    {
      name: "Asia Pacific Jobs",
      rating: 4.3,
      jobs: 156,
      verified: true,
      location: "Chitwan, Nepal",
      specialties: ["South Korea", "Japan", "Electronics"],
      successRate: "85%",
      established: "2019",
      totalPlacements: "4,500+",
      description: "Focused on East Asian markets with strong connections in electronics and technology sectors.",
      logo: "/asia-pacific-jobs-logo.jpg",
    },
    {
      name: "Gulf Opportunities",
      rating: 4.6,
      jobs: 201,
      verified: true,
      location: "Dharan, Nepal",
      specialties: ["Saudi Arabia", "Security", "Construction"],
      successRate: "90%",
      established: "2014",
      totalPlacements: "8,700+",
      description: "Dedicated to Gulf region opportunities with expertise in security and construction sectors.",
      logo: "/gulf-opportunities-logo.jpg",
    },
    {
      name: "Premier Placements",
      rating: 4.5,
      jobs: 178,
      verified: true,
      location: "Butwal, Nepal",
      specialties: ["Singapore", "Malaysia", "Food Service"],
      successRate: "88%",
      established: "2017",
      totalPlacements: "5,600+",
      description: "Southeast Asia specialist with strong network in food service and retail industries.",
      logo: "/premier-placements-logo.jpg",
    },
  ]

  // Sample jobs data with agency information
  const allJobs = [
    {
      id: 1,
      title: "Construction Worker",
      company: "Dubai Construction Co.",
      location: "Dubai",
      country: "UAE",
      agency: "Global Workforce Solutions",
      salary: "$2,500/month",
      salaryAmount: 75000,
      type: "Full-time",
      posted: "2 hours ago",
      logo: "/construction-company-site.png",
      description: "Join our team building the future of Dubai. Experience in concrete work preferred.",
      genderRequirement: "male",
      isUrgent: true,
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
      logo: "/hotel-company.jpg",
      description: "Hospitality professionals needed for luxury hotel operations in Doha.",
      genderRequirement: "any",
      isUrgent: false,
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
      logo: "/electronics-company-concept.png",
      description: "Manufacturing positions available in state-of-the-art electronics facility.",
      genderRequirement: "no-preference",
      isUrgent: true,
    },
    {
      id: 4,
      title: "Security Guard",
      company: "Al Haramain Security",
      location: "Riyadh",
      country: "Saudi Arabia",
      agency: "Gulf Opportunities",
      salary: "$2,300/month",
      salaryAmount: 69000,
      type: "Full-time",
      posted: "8 hours ago",
      logo: "/security-company.jpg",
      description: "Security personnel needed for commercial buildings and residential complexes.",
      genderRequirement: "male",
      isUrgent: false,
    },
    {
      id: 5,
      title: "Restaurant Server",
      company: "Marina Bay Restaurant",
      location: "Singapore",
      country: "Singapore",
      agency: "Premier Placements",
      salary: "$2,400/month",
      salaryAmount: 72000,
      type: "Full-time",
      posted: "12 hours ago",
      logo: "/cozy-italian-restaurant.png",
      description: "Fine dining experience required. Excellent English communication skills needed.",
      genderRequirement: "any",
      isUrgent: false,
    },
    {
      id: 6,
      title: "Care Assistant",
      company: "Sunrise Senior Living",
      location: "Toronto",
      country: "Canada",
      agency: "World Job Connect",
      salary: "$2,900/month",
      salaryAmount: 87000,
      type: "Full-time",
      posted: "1 day ago",
      logo: "/healthcare-abstract.png",
      description: "Compassionate care for elderly residents. Healthcare experience preferred.",
      genderRequirement: "female",
      isUrgent: false,
    },
  ]

  // Filter agencies based on search query
  const filteredAgencies = useMemo(() => {
    if (!searchQuery) return agencies
    return agencies.filter(
      (agency) =>
        agency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agency.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agency.specialties.some((specialty) => specialty.toLowerCase().includes(searchQuery.toLowerCase())),
    )
  }, [searchQuery])

  // Filter jobs by selected agency
  const filteredJobs = useMemo(() => {
    if (!selectedAgency) return []
    return allJobs.filter((job) => job.agency === selectedAgency)
  }, [selectedAgency])

  

  const handleApplyJob = (jobId: number) => {
    console.log("Apply to job:", jobId)
  }

  const handleAgencySelect = (agencyName: string) => {
    setSelectedAgency(agencyName)
  }

  const handleBackToAgencies = () => {
    setSelectedAgency(null)
  }

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "countries") {
      window.location.href = "/countries"
    } else if (item === "profile") {
      window.location.href = "/dashboard" // Navigate to dashboard and show profile
    } else if (item === "logout") {
      console.log("Logging out...")
    } else {
      console.log("Navigate to:", item)
    }
  }

  const renderMainContent = () => {
    if (selectedAgency) {
      const agency = agencies.find((a) => a.name === selectedAgency)
      return (
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={handleBackToAgencies}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Agencies
            </Button>
            <div>
              <h2 className="text-2xl font-bold text-primary">Jobs from {selectedAgency}</h2>
              <p className="text-gray-600">
                {filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""} available
              </p>
            </div>
          </div>

          {/* Agency Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Briefcase className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary">{agency?.jobs}</div>
                <div className="text-sm text-gray-600">Active Jobs</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-600">{agency?.totalPlacements}</div>
                <div className="text-sm text-gray-600">Total Placements</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-600">{agency?.successRate}</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-yellow-600">{agency?.rating}</div>
                <div className="text-sm text-gray-600">Agency Rating</div>
              </CardContent>
            </Card>
          </div>

          {/* Agency Info Card */}
          {agency && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <img
                    src={agency.logo || "/placeholder.svg"}
                    alt={agency.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold">{agency.name}</h3>
                      {agency.verified && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-600 mb-4">{agency.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{agency.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-purple-500" />
                        <span className="text-sm">Est. {agency.established}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-blue-500" />
                        <span className="text-sm">{agency.specialties.length} Specialties</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Professional Agency</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Jobs List */}
          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} onApply={handleApplyJob} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Jobs Available</h3>
                <p className="text-gray-600">This agency doesn't have any active job postings at the moment.</p>
              </CardContent>
            </Card>
          )}
        </div>
      )
    }

    return (
      <div className="space-y-8">
        

        {/* Attractive Search Bar */}
        <SearchBar
          initialQuery={searchQuery}
          onSearch={(q) => {
            setSearchQuery(q ?? "")
          }}
        />

        {/* Agencies Grid */}
        {filteredAgencies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgencies.map((agency) => (
              <Card key={agency.name} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <img
                      src={agency.logo || "/placeholder.svg"}
                      alt={agency.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg">{agency.name}</CardTitle>
                        {agency.verified && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        {agency.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{agency.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-semibold">{agency.rating}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">{agency.jobs} jobs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{agency.successRate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-purple-500" />
                      <span className="text-sm">Est. {agency.established}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Specialties:</div>
                    <div className="flex flex-wrap gap-1">
                      {agency.specialties.map((specialty) => (
                        <Badge key={specialty} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full" onClick={() => handleAgencySelect(agency.name)}>
                    View Jobs ({agency.jobs})
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Agencies Found</h3>
              <p className="text-gray-600">Try adjusting your search terms to find more agencies.</p>
            </CardContent>
          </Card>
        )}
      </div>
    )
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
                <h1 className="text-2xl font-bold text-primary">
                  {selectedAgency ? `${selectedAgency} Jobs` : "Employment Agencies"}
                </h1>
                <p className="text-sm text-gray-600">
                  {selectedAgency
                    ? `Browse jobs from ${selectedAgency}`
                    : "Discover trusted agencies that can help you find your dream job abroad"}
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
          <div className="p-6">{renderMainContent()}</div>
        </main>
      </div>
    </div>
  )
}
