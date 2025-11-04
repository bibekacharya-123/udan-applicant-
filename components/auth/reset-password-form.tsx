"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Eye, EyeOff, Lock, CheckCircle, ArrowLeft, AlertCircle } from "lucide-react"

export function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const contact = searchParams.get("contact") || ""

  // Password strength calculation
  const getPasswordStrength = (pwd: string) => {
    let strength = 0
    const checks = {
      length: pwd.length >= 8,
      lowercase: /[a-z]/.test(pwd),
      uppercase: /[A-Z]/.test(pwd),
      number: /\d/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    }

    strength = Object.values(checks).filter(Boolean).length
    return { strength, checks }
  }

  const { strength, checks } = getPasswordStrength(password)
  const strengthPercentage = (strength / 5) * 100
  const strengthColor = strength < 2 ? "bg-destructive" : strength < 4 ? "bg-yellow-500" : "bg-accent"
  const strengthText = strength < 2 ? "Weak" : strength < 4 ? "Medium" : "Strong"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      return
    }

    if (strength < 3) {
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
    }, 2000)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white backdrop-blur-sm">
          <CardContent className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Password Reset Successful!</h2>
            <p className="text-muted-foreground mb-8">
              Your password has been successfully updated. You can now sign in with your new password.
            </p>
            <Button
              onClick={() => router.push("/")}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Continue to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 bg-white backdrop-blur-sm">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-foreground">Reset Your Password</CardTitle>
          <p className="text-muted-foreground mt-2">
            Create a new password for <span className="font-medium">{contact}</span>
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* New Password */}
            <div>
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                New Password
              </Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  className="pl-11 pr-11 h-12 border-border focus:border-primary focus:ring-ring bg-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Password strength</span>
                    <span
                      className={`text-xs font-medium ${
                        strength < 2 ? "text-destructive" : strength < 4 ? "text-yellow-600" : "text-accent"
                      }`}
                    >
                      {strengthText}
                    </span>
                  </div>
                  <Progress value={strengthPercentage} className="h-2">
                    <div
                      className={`h-full transition-all ${strengthColor}`}
                      style={{ width: `${strengthPercentage}%` }}
                    />
                  </Progress>

                  {/* Password Requirements */}
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    <div
                      className={`flex items-center gap-1 ${checks.length ? "text-accent" : "text-muted-foreground"}`}
                    >
                      <div className={`w-1 h-1 rounded-full ${checks.length ? "bg-accent" : "bg-muted-foreground"}`} />
                      8+ characters
                    </div>
                    <div
                      className={`flex items-center gap-1 ${checks.uppercase ? "text-accent" : "text-muted-foreground"}`}
                    >
                      <div
                        className={`w-1 h-1 rounded-full ${checks.uppercase ? "bg-accent" : "bg-muted-foreground"}`}
                      />
                      Uppercase
                    </div>
                    <div
                      className={`flex items-center gap-1 ${checks.lowercase ? "text-accent" : "text-muted-foreground"}`}
                    >
                      <div
                        className={`w-1 h-1 rounded-full ${checks.lowercase ? "bg-accent" : "bg-muted-foreground"}`}
                      />
                      Lowercase
                    </div>
                    <div
                      className={`flex items-center gap-1 ${checks.number ? "text-accent" : "text-muted-foreground"}`}
                    >
                      <div className={`w-1 h-1 rounded-full ${checks.number ? "bg-accent" : "bg-muted-foreground"}`} />
                      Number
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                Confirm New Password
              </Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  className="pl-11 pr-11 h-12 border-border focus:border-primary focus:ring-ring bg-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {/* Password Match Indicator */}
              {confirmPassword && (
                <div className="mt-2">
                  {password === confirmPassword ? (
                    <div className="flex items-center gap-2 text-xs text-accent">
                      <CheckCircle className="h-3 w-3" />
                      Passwords match
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-destructive">
                      <AlertCircle className="h-3 w-3" />
                      Passwords don't match
                    </div>
                  )}
                </div>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              disabled={isLoading || password !== confirmPassword || strength < 3}
            >
              {isLoading ? "Updating Password..." : "Update Password"}
            </Button>
          </form>

          {/* Back to Login */}
          <div className="text-center pt-6 border-t border-border mt-6">
            <Button
              variant="link"
              className="text-sm text-muted-foreground hover:text-primary font-medium"
              onClick={() => router.push("/")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Login
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
