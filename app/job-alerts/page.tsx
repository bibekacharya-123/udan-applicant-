"use client"

import { useState } from "react"
import { Bell, Settings, Plus, Trash2, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useJobAlerts } from "@/hooks/use-job-alerts"
import { formatDistanceToNow } from "date-fns"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function JobAlertsPage() {
  const {
    alerts,
    preferences,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteAlert,
    clearAllAlerts,
    updatePreferences,
  } = useJobAlerts()

  const [searchTerm, setSearchTerm] = useState("")
  const [showSettings, setShowSettings] = useState(false)
  const [newKeyword, setNewKeyword] = useState("")
  const [newLocation, setNewLocation] = useState("")
  const [newCompany, setNewCompany] = useState("")

  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addKeyword = () => {
    if (newKeyword.trim() && !preferences.keywords.includes(newKeyword.trim())) {
      updatePreferences({
        keywords: [...preferences.keywords, newKeyword.trim()],
      })
      setNewKeyword("")
    }
  }

  const removeKeyword = (keyword: string) => {
    updatePreferences({
      keywords: preferences.keywords.filter((k) => k !== keyword),
    })
  }

  const addLocation = () => {
    if (newLocation.trim() && !preferences.locations.includes(newLocation.trim())) {
      updatePreferences({
        locations: [...preferences.locations, newLocation.trim()],
      })
      setNewLocation("")
    }
  }

  const removeLocation = (location: string) => {
    updatePreferences({
      locations: preferences.locations.filter((l) => l !== location),
    })
  }

  const addCompany = () => {
    if (newCompany.trim() && !preferences.companies.includes(newCompany.trim())) {
      updatePreferences({
        companies: [...preferences.companies, newCompany.trim()],
      })
      setNewCompany("")
    }
  }

  const removeCompany = (company: string) => {
    updatePreferences({
      companies: preferences.companies.filter((c) => c !== company),
    })
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeItem="job-alerts" />

      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Job Alerts</h1>
              <p className="text-gray-600">Manage your job notifications and preferences</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setShowSettings(!showSettings)}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              {unreadCount > 0 && <Button onClick={markAllAsRead}>Mark all as read ({unreadCount})</Button>}
            </div>
          </div>

          {showSettings && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Alert Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="alerts-enabled">Enable Job Alerts</Label>
                    <p className="text-sm text-gray-500">Receive notifications when new jobs match your criteria</p>
                  </div>
                  <Switch
                    id="alerts-enabled"
                    checked={preferences.enabled}
                    onCheckedChange={(enabled) => updatePreferences({ enabled })}
                  />
                </div>

                <div>
                  <Label>Keywords</Label>
                  <p className="text-sm text-gray-500 mb-2">Get alerts for jobs containing these keywords</p>
                  <div className="flex gap-2 mb-2">
                    <Input
                      placeholder="Add keyword (e.g., 'nurse', 'engineer')"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addKeyword()}
                    />
                    <Button onClick={addKeyword}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {preferences.keywords.map((keyword) => (
                      <Badge key={keyword} variant="secondary" className="flex items-center gap-1">
                        {keyword}
                        <button onClick={() => removeKeyword(keyword)} className="ml-1 hover:text-red-500">
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Locations</Label>
                  <p className="text-sm text-gray-500 mb-2">Get alerts for jobs in these locations</p>
                  <div className="flex gap-2 mb-2">
                    <Input
                      placeholder="Add location (e.g., 'Dubai', 'Qatar')"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addLocation()}
                    />
                    <Button onClick={addLocation}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {preferences.locations.map((location) => (
                      <Badge key={location} variant="secondary" className="flex items-center gap-1">
                        {location}
                        <button onClick={() => removeLocation(location)} className="ml-1 hover:text-red-500">
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Companies/Agencies</Label>
                  <p className="text-sm text-gray-500 mb-2">Get alerts for jobs from specific companies or agencies</p>
                  <div className="flex gap-2 mb-2">
                    <Input
                      placeholder="Add company or agency name"
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addCompany()}
                    />
                    <Button onClick={addCompany}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {preferences.companies.map((company) => (
                      <Badge key={company} variant="secondary" className="flex items-center gap-1">
                        {company}
                        <button onClick={() => removeCompany(company)} className="ml-1 hover:text-red-500">
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="salary-min">Minimum Salary (NPR)</Label>
                  <Input
                    id="salary-min"
                    type="number"
                    placeholder="e.g., 50000"
                    value={preferences.salaryMin || ""}
                    onChange={(e) =>
                      updatePreferences({
                        salaryMin: e.target.value ? Number.parseInt(e.target.value) : undefined,
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Recent Alerts ({alerts.length})
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  {alerts.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearAllAlerts}
                      className="text-red-600 hover:text-red-700 bg-transparent"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Clear all
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredAlerts.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {alerts.length === 0 ? "No job alerts yet" : "No alerts match your search"}
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {alerts.length === 0
                      ? "Set up your alert preferences to get notified about new jobs that match your criteria."
                      : "Try adjusting your search terms or clear the search to see all alerts."}
                  </p>
                  {alerts.length === 0 && (
                    <Button onClick={() => setShowSettings(true)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Set up alerts
                    </Button>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        alert.isRead
                          ? "bg-white border-gray-200 hover:bg-gray-50"
                          : "bg-blue-50 border-blue-200 hover:bg-blue-100"
                      }`}
                      onClick={() => {
                        if (!alert.isRead) markAsRead(alert.id)
                        window.location.href = `/jobs/${alert.jobId}`
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-medium ${alert.isRead ? "text-gray-700" : "text-gray-900"}`}>
                              {alert.title}
                            </h3>
                            {!alert.isRead && (
                              <Badge variant="default" className="text-xs">
                                New
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            {alert.company} • {alert.location}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDistanceToNow(alert.postedAt, { addSuffix: true })}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteAlert(alert.id)
                          }}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
