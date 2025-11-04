"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/ui/file-upload"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, ArrowLeft, User, GraduationCap, Briefcase, Award } from "lucide-react"

interface ProfessionalInfoStepProps {
  formData: any
  setFormData: (data: any) => void
  onPrev: () => void
  onSubmit: () => void
}

export function ProfessionalInfoStep({ formData, setFormData, onPrev, onSubmit }: ProfessionalInfoStepProps) {
  const addExperience = () => {
    setFormData({
      ...formData,
      experiences: [...formData.experiences, { company: "", position: "", duration: "", description: "" }],
    })
  }

  const removeExperience = (index: number) => {
    const newExperiences = formData.experiences.filter((_: any, i: number) => i !== index)
    setFormData({ ...formData, experiences: newExperiences })
  }

  const updateExperience = (index: number, field: string, value: string) => {
    const newExperiences = [...formData.experiences]
    newExperiences[index][field] = value
    setFormData({ ...formData, experiences: newExperiences })
  }

  const addSkill = () => {
    setFormData({ ...formData, skills: [...formData.skills, ""] })
  }

  const removeSkill = (index: number) => {
    const newSkills = formData.skills.filter((_: any, i: number) => i !== index)
    setFormData({ ...formData, skills: newSkills })
  }

  const updateSkill = (index: number, value: string) => {
    const newSkills = [...formData.skills]
    newSkills[index] = value
    setFormData({ ...formData, skills: newSkills })
  }

  const addTraining = () => {
    setFormData({
      ...formData,
      trainings: [...formData.trainings, { name: "", provider: "", date: "", certificate: null }],
    })
  }

  const removeTraining = (index: number) => {
    const newTrainings = formData.trainings.filter((_: any, i: number) => i !== index)
    setFormData({ ...formData, trainings: newTrainings })
  }

  const updateTraining = (index: number, field: string, value: string | File | null) => {
    const newTrainings = [...formData.trainings]
    newTrainings[index][field] = value
    setFormData({ ...formData, trainings: newTrainings })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Education Level */}
      <div>
        <Label htmlFor="educationLevel" className="text-sm font-medium flex items-center gap-2">
          <GraduationCap className="w-4 h-4" />
          Education Level
        </Label>
        <Select
          value={formData.educationLevel}
          onValueChange={(value) => setFormData({ ...formData, educationLevel: value })}
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select education level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="high-school">High School</SelectItem>
            <SelectItem value="diploma">Diploma</SelectItem>
            <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
            <SelectItem value="master">Master's Degree</SelectItem>
            <SelectItem value="phd">PhD</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Work Experience */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Work Experience
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.experiences.map((exp: any, index: number) => (
            <div key={index} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-medium">Experience {index + 1}</h4>
                {formData.experiences.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(index)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Company name"
                  value={exp.company}
                  onChange={(e) => updateExperience(index, "company", e.target.value)}
                  required
                />
                <Input
                  placeholder="Position"
                  value={exp.position}
                  onChange={(e) => updateExperience(index, "position", e.target.value)}
                  required
                />
              </div>

              <Input
                placeholder="Duration (e.g., Jan 2020 - Dec 2022)"
                value={exp.duration}
                onChange={(e) => updateExperience(index, "duration", e.target.value)}
                required
              />

              <Textarea
                placeholder="Job description and responsibilities"
                value={exp.description}
                onChange={(e) => updateExperience(index, "description", e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          ))}

          <Button type="button" variant="outline" onClick={addExperience} className="w-full bg-transparent">
            <Plus className="w-4 h-4 mr-2" />
            Add Experience
          </Button>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Skills</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {formData.skills.map((skill: string, index: number) => (
            <div key={index} className="flex gap-2">
              <Input
                placeholder="Enter skill"
                value={skill}
                onChange={(e) => updateSkill(index, e.target.value)}
                required
              />
              {formData.skills.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeSkill(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}

          <Button type="button" variant="outline" onClick={addSkill} className="w-full bg-transparent">
            <Plus className="w-4 h-4 mr-2" />
            Add Skill
          </Button>
        </CardContent>
      </Card>

      {/* Training & Certificates */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Award className="w-5 h-5" />
            Training & Certificates
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.trainings.map((training: any, index: number) => (
            <div key={index} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-medium">Training {index + 1}</h4>
                {formData.trainings.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTraining(index)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Training/Course name"
                  value={training.name}
                  onChange={(e) => updateTraining(index, "name", e.target.value)}
                />
                <Input
                  placeholder="Provider/Institution"
                  value={training.provider}
                  onChange={(e) => updateTraining(index, "provider", e.target.value)}
                />
              </div>

              <Input
                type="date"
                placeholder="Completion date"
                value={training.date}
                onChange={(e) => updateTraining(index, "date", e.target.value)}
              />

              <div>
                <Label className="text-sm">Certificate (Optional)</Label>
                <FileUpload
                  accept=".pdf,.jpg,.jpeg,.png"
                  onFileSelect={(file) => updateTraining(index, "certificate", file)}
                  placeholder="Upload certificate"
                  className="mt-1"
                />
                {training.certificate && (
                  <p className="text-sm text-muted-foreground mt-1">Selected: {training.certificate.name}</p>
                )}
              </div>
            </div>
          ))}

          <Button type="button" variant="outline" onClick={addTraining} className="w-full bg-transparent">
            <Plus className="w-4 h-4 mr-2" />
            Add Training
          </Button>
        </CardContent>
      </Card>

      {/* Profile Image & CV */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile & Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Profile Image</Label>
            <FileUpload
              accept="image/*"
              onFileSelect={(file) => setFormData({ ...formData, profileImage: file })}
              placeholder="Upload profile photo"
              className="mt-1"
            />
            {formData.profileImage && (
              <p className="text-sm text-muted-foreground mt-1">Selected: {formData.profileImage.name}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium">CV (PDF)</Label>
              <FileUpload
                accept=".pdf"
                onFileSelect={(file) => setFormData({ ...formData, cvPdf: file })}
                placeholder="Upload CV in PDF"
                className="mt-1"
              />
              {formData.cvPdf && <p className="text-sm text-muted-foreground mt-1">Selected: {formData.cvPdf.name}</p>}
            </div>

            <div>
              <Label className="text-sm font-medium">CV (Word)</Label>
              <FileUpload
                accept=".doc,.docx"
                onFileSelect={(file) => setFormData({ ...formData, cvWord: file })}
                placeholder="Upload CV in Word"
                className="mt-1"
              />
              {formData.cvWord && (
                <p className="text-sm text-muted-foreground mt-1">Selected: {formData.cvWord.name}</p>
              )}
            </div>
          </div>

          {/* New benefit flags: Free Visa / Free Ticket */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Checkbox
                id="freeVisa"
                checked={!!formData.freeVisa}
                onCheckedChange={(val) => setFormData({ ...formData, freeVisa: !!val })}
              />
              <div>
                <p className="font-medium">Free Visa</p>
                <p className="text-sm text-gray-600">Employer covers visa processing fees</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="freeTicket"
                checked={!!formData.freeTicket}
                onCheckedChange={(val) => setFormData({ ...formData, freeTicket: !!val })}
              />
              <div>
                <p className="font-medium">Free Ticket</p>
                <p className="text-sm text-gray-600">Employer provides travel/air ticket</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onPrev} className="flex-1 bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
          Complete Registration
        </Button>
      </div>
    </form>
  )
}
