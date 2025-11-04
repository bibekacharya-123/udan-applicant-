"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileUpload } from "@/components/ui/file-upload"
import { Calendar, FileText, ArrowLeft } from "lucide-react"

interface PassportInfoStepProps {
  formData: any
  setFormData: (data: any) => void
  onNext: () => void
  onPrev: () => void
}

export function PassportInfoStep({ formData, setFormData, onNext, onPrev }: PassportInfoStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="passportNumber" className="text-sm font-medium">
          Passport Number
        </Label>
        <div className="relative mt-1">
          <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="passportNumber"
            placeholder="Enter passport number"
            className="pl-10"
            value={formData.passportNumber}
            onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="issueDate" className="text-sm font-medium">
            Issue Date
          </Label>
          <div className="relative mt-1">
            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="issueDate"
              type="date"
              className="pl-10"
              value={formData.issueDate}
              onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="expiryDate" className="text-sm font-medium">
            Expiry Date
          </Label>
          <div className="relative mt-1">
            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="expiryDate"
              type="date"
              className="pl-10"
              value={formData.expiryDate}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
              required
            />
          </div>
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium">Passport Image</Label>
        <FileUpload
          accept="image/*"
          onFileSelect={(file) => setFormData({ ...formData, passportImage: file })}
          placeholder="Upload passport image (JPG, PNG)"
          className="mt-1"
        />
        {formData.passportImage && (
          <p className="text-sm text-muted-foreground mt-1">Selected: {formData.passportImage.name}</p>
        )}
      </div>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onPrev} className="flex-1 bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
          Continue to Professional Info
        </Button>
      </div>
    </form>
  )
}
