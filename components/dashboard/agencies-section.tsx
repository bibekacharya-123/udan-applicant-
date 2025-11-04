"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Building2, Star, Shield, MapPin, Users } from "lucide-react"

interface Agency {
  name: string
  rating: number
  jobs: number
  verified: boolean
  location?: string
  specialties?: string[]
  logo?: string
  description?: string
  successRate?: string
}

interface AgenciesSectionProps {
  agencies: Agency[]
  onViewAll?: () => void
  onAgencyClick?: (agency: Agency) => void
}

export function AgenciesSection({ agencies, onViewAll, onAgencyClick }: AgenciesSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          Top Agencies
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {agencies.map((agency, index) => (
          <div
            key={agency.name}
            className="p-4 border border-gray-200 rounded-lg hover:shadow-sm hover:border-primary/20 transition-all cursor-pointer"
            onClick={() => onAgencyClick?.(agency)}
          >
            <div className="flex items-start gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={agency.logo || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {agency.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 text-sm leading-tight pr-2">{agency.name}</h4>
                  {agency.verified && (
                    <Badge variant="default" className="bg-blue-100 text-blue-800 text-xs flex-shrink-0">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-sm">{agency.rating}</span>
                    <span className="text-gray-500 text-sm">rating</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{agency.jobs} jobs</span>
                  </div>
                </div>

                {agency.location && (
                  <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                    <MapPin className="h-4 w-4" />
                    {agency.location}
                  </div>
                )}

                {agency.specialties && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {agency.specialties.slice(0, 2).map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                )}

                {agency.successRate && (
                  <p className="text-xs text-green-600 font-medium">{agency.successRate} success rate</p>
                )}
              </div>
            </div>
          </div>
        ))}
        {onViewAll && (
          <Button variant="outline" className="w-full bg-transparent" size="sm" onClick={onViewAll}>
            View All Agencies
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
