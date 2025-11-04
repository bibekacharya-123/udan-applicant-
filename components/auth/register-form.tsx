"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PersonalInfoStep } from "./register-steps/personal-info-step"
import { PassportInfoStep } from "./register-steps/passport-info-step"
import { ProfessionalInfoStep } from "./register-steps/professional-info-step"
import { Progress } from "@/components/ui/progress"

export function RegisterForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    address: "",
    contact: "",

    // Step 2: Passport Info
    passportNumber: "",
    issueDate: "",
    expiryDate: "",
    passportImage: null as File | null,

    // Step 3: Professional Info
    educationLevel: "",
    experiences: [{ company: "", position: "", duration: "", description: "" }],
    skills: [""],
    trainings: [{ name: "", provider: "", date: "", certificate: null as File | null }],
    profileImage: null as File | null,
    cvPdf: null as File | null,
    cvWord: null as File | null,
    // New flags for benefits
    freeVisa: false,
    freeTicket: false,
  })

  const router = useRouter()
  const totalSteps = 3
  const progress = (currentStep / totalSteps) * 100

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Registration data:", formData)
    router.push("/dashboard")
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6 lg:mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Create Account</h2>
        <p className="text-gray-600 mt-2 text-sm lg:text-base">
          Step {currentStep} of {totalSteps}: Build your professional profile
        </p>
      </div>

      <div className="space-y-3 mb-8">
        <Progress value={progress} className="h-3 bg-gray-100" />
        <div className="flex justify-between text-xs lg:text-sm">
          <span className={`font-medium transition-colors ${currentStep >= 1 ? "text-primary" : "text-gray-400"}`}>
            Personal Info
          </span>
          <span className={`font-medium transition-colors ${currentStep >= 2 ? "text-primary" : "text-gray-400"}`}>
            Passport Details
          </span>
          <span className={`font-medium transition-colors ${currentStep >= 3 ? "text-primary" : "text-gray-400"}`}>
            Professional Info
          </span>
        </div>
      </div>

      {/* Step Content */}
      {currentStep === 1 && <PersonalInfoStep formData={formData} setFormData={setFormData} onNext={nextStep} />}

      {currentStep === 2 && (
        <PassportInfoStep formData={formData} setFormData={setFormData} onNext={nextStep} onPrev={prevStep} />
      )}

      {currentStep === 3 && (
        <ProfessionalInfoStep formData={formData} setFormData={setFormData} onPrev={prevStep} onSubmit={handleSubmit} />
      )}
    </div>
  )
}
