"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, MapPin } from "lucide-react"
import { useState } from "react"

interface SearchBarProps {
  onSearch?: (query: string, location?: string, jobType?: string) => void
  initialQuery?: string
}

export function SearchBar({ onSearch, initialQuery = "" }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [location, setLocation] = useState("")
  const [jobType, setJobType] = useState("")

  const popular = ["Hospitality", "Construction", "Healthcare", "Security", "Manufacturing"]

  const doSearch = (q = searchQuery) => {
    onSearch?.(q, location, jobType)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") doSearch()
  }

  return (
    <div className="mb-8">
      <div className="p-6 bg-white/60 dark:bg-slate-800/60 rounded-2xl shadow-xl backdrop-blur-sm border border-gray-100 dark:border-slate-700">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search agencies, specialties or jobs..."
              className="pl-12 h-14 text-lg rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={onKeyDown}
            />
          </div>

          <div className="relative w-48">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Location"
              className="pl-10 h-14 rounded-xl"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={onKeyDown}
            />
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" className="h-14 px-4 rounded-xl flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </Button>

            <Button className="h-14 px-6 bg-primary text-white rounded-xl shadow-md hover:shadow-lg" onClick={() => doSearch()}>
              Search
            </Button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 flex-wrap">
          <span className="text-sm text-gray-500">Try:</span>
          {popular.map((p) => (
            <button
              key={p}
              onClick={() => {
                setSearchQuery(p)
                doSearch(p)
              }}
              className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 transition"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
