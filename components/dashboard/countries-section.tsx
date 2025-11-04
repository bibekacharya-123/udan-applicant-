"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, TrendingUp, Users } from "lucide-react"

interface Country {
  name: string
  jobs: number
  flag: string
  growth: string
  avgSalary?: string
  popularJobs?: string[]
}

interface CountriesSectionProps {
  countries: Country[]
  onViewAll?: () => void
  onCountryClick?: (country: Country) => void
}

export function CountriesSection({ countries, onViewAll, onCountryClick }: CountriesSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          Top Countries
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {countries.map((country, index) => (
          <div
            key={country.name}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm hover:border-primary/20 transition-all cursor-pointer"
            onClick={() => onCountryClick?.(country)}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{country.flag}</span>
              <div>
                <p className="font-semibold text-gray-900">{country.name}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Users className="h-4 w-4" />
                  <span>{country.jobs} jobs available</span>
                </div>
                {country.avgSalary && <p className="text-sm text-gray-600 mt-1">Avg: {country.avgSalary}</p>}
              </div>
            </div>
            <div className="text-right">
              <Badge variant="outline" className="text-green-600 border-green-200 mb-2">
                <TrendingUp className="h-3 w-3 mr-1" />
                {country.growth}
              </Badge>
              {country.popularJobs && (
                <div className="text-xs text-gray-500">Popular: {country.popularJobs.slice(0, 2).join(", ")}</div>
              )}
            </div>
          </div>
        ))}
        {onViewAll && (
          <Button variant="outline" className="w-full bg-transparent" size="sm" onClick={onViewAll}>
            View All Countries
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
