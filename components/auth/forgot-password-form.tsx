"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, ArrowLeft, CheckCircle } from "lucide-react"

export function ForgotPasswordForm() {
  const [contactMethod, setContactMethod] = useState<"email" | "phone">("email")
  const [contact, setContact] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [verificationCode, setVerificationCode] = useState("")
  const router = useRouter()

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsCodeSent(true)
    }, 2000)
  }

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate verification
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to reset password page with token
      router.push(`/reset-password?token=demo-token&contact=${encodeURIComponent(contact)}`)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 bg-white backdrop-blur-sm">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-foreground">
            {isCodeSent ? "Verify Code" : "Forgot Password?"}
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            {isCodeSent
              ? `Enter the verification code sent to your ${contactMethod}`
              : "Enter your email or phone number to reset your password"}
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {!isCodeSent ? (
            <form onSubmit={handleSendCode} className="space-y-6">
              {/* Contact Method Selection */}
              <div className="flex bg-muted rounded-lg p-1">
                <Button
                  type="button"
                  variant={contactMethod === "email" ? "default" : "ghost"}
                  className={`flex-1 h-10 font-medium transition-all ${
                    contactMethod === "email"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setContactMethod("email")}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
                <Button
                  type="button"
                  variant={contactMethod === "phone" ? "default" : "ghost"}
                  className={`flex-1 h-10 font-medium transition-all ${
                    contactMethod === "phone"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setContactMethod("phone")}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Phone
                </Button>
              </div>

              {/* Contact Input */}
              <div>
                <Label htmlFor="contact" className="text-sm font-medium text-foreground">
                  {contactMethod === "email" ? "Email Address" : "Phone Number"}
                </Label>
                <div className="relative mt-2">
                  {contactMethod === "email" ? (
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  )}
                  <Input
                    id="contact"
                    type={contactMethod === "email" ? "email" : "tel"}
                    placeholder={contactMethod === "email" ? "Enter your email address" : "Enter your phone number"}
                    className="pl-11 h-12 border-border focus:border-primary focus:ring-ring bg-input"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : `Send Verification Code`}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="space-y-6">
              {/* Success Message */}
              <div className="flex items-center gap-3 p-4 bg-accent/10 border border-accent/20 rounded-lg">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                <p className="text-sm text-foreground">
                  Verification code sent to <span className="font-medium">{contact}</span>
                </p>
              </div>

              {/* Verification Code Input */}
              <div>
                <Label htmlFor="code" className="text-sm font-medium text-foreground">
                  Verification Code
                </Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="Enter 6-digit code"
                  className="mt-2 h-12 text-center text-lg font-mono tracking-widest border-border focus:border-primary focus:ring-ring bg-input"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                disabled={isLoading || verificationCode.length !== 6}
              >
                {isLoading ? "Verifying..." : "Verify Code"}
              </Button>

              {/* Resend Code */}
              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  className="text-sm text-muted-foreground hover:text-primary"
                  onClick={() => {
                    setIsCodeSent(false)
                    setVerificationCode("")
                  }}
                >
                  Didn't receive code? Try again
                </Button>
              </div>
            </form>
          )}

          {/* Back to Login */}
          <div className="text-center pt-4 border-t border-border">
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
