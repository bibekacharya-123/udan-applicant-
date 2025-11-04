"use client"
import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  const [activeNavItem, setActiveNavItem] = useState("settings")
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordChanged, setPasswordChanged] = useState(false)

  const handleNotificationToggle = () => {
    setNotificationsEnabled((prev) => !prev)
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword && newPassword === confirmPassword) {
      setPasswordChanged(true)
      setOldPassword("")
      setNewPassword("")
      setConfirmPassword("")
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <Sidebar activeItem={activeNavItem} onItemClick={setActiveNavItem} />
      <main className="flex-1 overflow-auto p-8 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-primary">Settings</h1>
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handlePasswordChange}>
                <div>
                  <label className="block text-sm font-medium mb-1">Old Password</label>
                  <input
                    type="password"
                    className="w-full border rounded px-3 py-2"
                    value={oldPassword}
                    onChange={e => setOldPassword(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">New Password</label>
                  <input
                    type="password"
                    className="w-full border rounded px-3 py-2"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    className="w-full border rounded px-3 py-2"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="bg-primary w-full">Change Password</Button>
                {passwordChanged && (
                  <p className="text-green-600 text-sm mt-2">Password changed successfully!</p>
                )}
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Enable Notifications</span>
                <Button variant="outline" onClick={handleNotificationToggle}>
                  {notificationsEnabled ? "On" : "Off"}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Terms and Conditions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-gray-700 text-sm space-y-2">
                <p>By using this platform, you agree to abide by all rules and regulations set forth by the company. Please read the terms and conditions carefully before proceeding.</p>
                <ul className="list-disc pl-5">
                  <li>Your data will be handled securely and confidentially.</li>
                  <li>Job applications are subject to verification and approval.</li>
                  <li>Notifications can be enabled or disabled at any time.</li>
                  <li>Changing your password regularly is recommended for security.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
