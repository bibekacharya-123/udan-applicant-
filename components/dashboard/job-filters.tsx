"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Filter, X } from "lucide-react"

interface FilterState {
  country: string
  agency: string
  salaryRange: [number, number]
  genderRequirement: string
  urgentOnly: boolean
}

interface JobFiltersProps {
  onFiltersChange: (filters: FilterState) => void
  isOpen: boolean
  onToggle: () => void
}

const countries = [
  "All Countries",
  "UAE",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "Bahrain",
  "Malaysia",
  "Singapore",
  "South Korea",
  "Japan",
  "Australia",
  "Canada",
]

const agencies = [
  "All Agencies",
  "Global Manpower",
  "Elite Recruitment",
  "Prime Jobs",
  "International Careers",
  "Gulf Opportunities",
  "Asia Pacific Jobs",
  "Premier Placements",
  "Worldwide Workforce",
]

const genderOptions = [
  { value: "any", label: "Any Gender" },
  { value: "male", label: "Male Only" },
  { value: "female", label: "Female Only" },
  { value: "no-preference", label: "No Preference" },
]

export function JobFilters({ onFiltersChange, isOpen, onToggle }: JobFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    country: "All Countries",
    agency: "All Agencies",
    salaryRange: [20000, 150000],
    genderRequirement: "any",
    urgentOnly: false,
  })

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const clearFilters = () => {
    const defaultFilters: FilterState = {
      country: "All Countries",
      agency: "All Agencies",
      salaryRange: [20000, 150000],
      genderRequirement: "any",
      urgentOnly: false,
    }
    setFilters(defaultFilters)
    onFiltersChange(defaultFilters)
  }

  if (!isOpen) {
    return (
      <Button variant="outline" onClick={onToggle} className="mb-4 bg-white border-gray-200 hover:bg-gray-50">
        <Filter className="h-4 w-4 mr-2" />
        Show Filters
      </Button>
    )
  }

  return (
    <Card className="mb-6">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Jobs
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear All
            </Button>
            <Button variant="ghost" size="sm" onClick={onToggle}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Country Filter */}
          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Select value={filters.country} onValueChange={(value) => handleFilterChange("country", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Agency Filter */}
          <div className="space-y-2">
            <Label htmlFor="agency">Agency</Label>
            <Select value={filters.agency} onValueChange={(value) => handleFilterChange("agency", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select agency" />
              </SelectTrigger>
              <SelectContent>
                {agencies.map((agency) => (
                  <SelectItem key={agency} value={agency}>
                    {agency}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Gender Requirement Filter */}
          <div className="space-y-2">
            <Label htmlFor="gender">Gender Requirement</Label>
            <Select
              value={filters.genderRequirement}
              onValueChange={(value) => handleFilterChange("genderRequirement", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select gender requirement" />
              </SelectTrigger>
              <SelectContent>
                {genderOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Urgent Jobs Checkbox */}
          <div className="space-y-2">
            <Label>Job Priority</Label>
            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="urgent"
                checked={filters.urgentOnly}
                onCheckedChange={(checked) => handleFilterChange("urgentOnly", checked)}
              />
              <Label htmlFor="urgent" className="text-sm font-medium">
                Urgent jobs only
              </Label>
            </div>
          </div>
        </div>

        {/* Salary Range Filter */}
        <div className="space-y-3">
          <Label>Salary Range (NPR per month)</Label>
          <div className="px-2">
            <Slider
              value={filters.salaryRange}
              onValueChange={(value) => handleFilterChange("salaryRange", value as [number, number])}
              max={200000}
              min={15000}
              step={5000}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-2">
              <span>NPR {filters.salaryRange[0].toLocaleString()}</span>
              <span>NPR {filters.salaryRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
