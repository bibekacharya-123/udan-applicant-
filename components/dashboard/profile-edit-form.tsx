"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { generateCV } from "@/components/dashboard/pdf-generator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/ui/file-upload"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Trash2, Save, X, User, Dessert as Passport, Briefcase, Award, FileText, CheckCircle } from "lucide-react"

interface ProfileEditFormProps {
  initialData: any
  onSave: (data: any) => void
  onCancel: () => void
}

export function ProfileEditForm({ initialData, onSave, onCancel }: ProfileEditFormProps) {
  const [formData, setFormData] = useState(initialData)
  const [activeTab, setActiveTab] = useState("personal")
  const [selectedTemplate, setSelectedTemplate] = useState<string>("europass")

  // Helper: returns true if given date string is within the next 6 months
  const isExpiryWithinSixMonths = (dateStr?: string | null) => {
    if (!dateStr) return false
    const expiry = new Date(dateStr)
    if (isNaN(expiry.getTime())) return false
    const now = new Date()
    const sixMonthsFromNow = new Date(now)
    sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)
    return expiry <= sixMonthsFromNow
  }

  const isExpiryExpired = (dateStr?: string | null) => {
    if (!dateStr) return false
    const expiry = new Date(dateStr)
    if (isNaN(expiry.getTime())) return false
    const now = new Date()
    return expiry < now
  }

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
    onSave(formData)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Personal
          </TabsTrigger>
          <TabsTrigger value="passport" className="flex items-center gap-2">
            <Passport className="h-4 w-4" />
            Passport
          </TabsTrigger>
          <TabsTrigger value="professional" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Professional
          </TabsTrigger>
          <TabsTrigger value="training" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            Training
          </TabsTrigger>
          <TabsTrigger value="documents" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Documents
          </TabsTrigger>
        </TabsList>

        {/* Personal Information Tab */}
        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contact">Contact Number</Label>
                  <Input
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter your full address"
                  className="min-h-[80px]"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Passport Information Tab */}
        <TabsContent value="passport">
          <Card>
            <CardHeader>
              <CardTitle>Passport Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="passportNumber">Passport Number</Label>
                <Input
                  id="passportNumber"
                  value={formData.passportNumber}
                  onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
                  placeholder="Enter passport number"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="issueDate">Issue Date</Label>
                  <Input
                    id="issueDate"
                    type="date"
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  />
                </div>
                <div>
                  {/* make expiry area visually distinct when expiry is within 6 months or already expired */}
                  {(() => {
                    const soon = isExpiryWithinSixMonths(formData.expiryDate)
                    const expired = isExpiryExpired(formData.expiryDate)
                    return (
                      <div className={`${soon ? "bg-red-50 border border-red-200 p-3 rounded" : ""}`}>
                        <Label htmlFor="expiryDate" className={soon ? "text-red-700" : undefined}>
                          Expiry Date
                        </Label>
                        <Input
                          id="expiryDate"
                          type="date"
                          value={formData.expiryDate}
                          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        />

                        {formData.expiryDate && expired && (
                          <p className="text-sm text-red-700 mt-2">Your passport has expired. Please renew it.</p>
                        )}

                        {formData.expiryDate && !expired && soon && (
                          <p className="text-sm text-red-700 mt-2">Notice: Your passport will expire within 6 months. Please renew it before travel.</p>
                        )}
                      </div>
                    )
                  })()}
                </div>
              </div>

              <div>
                <Label>Passport Image</Label>
                <FileUpload
                  accept="image/*"
                  onFileSelect={(file) => setFormData({ ...formData, passportImage: file })}
                  placeholder="Upload passport photo"
                  className="mt-1"
                />
                {formData.passportImage && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Current: {formData.passportImage.name || "passport-image.jpg"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Professional Information Tab */}
        <TabsContent value="professional">
          <div className="space-y-6">
            {/* Education */}
            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="educationLevel">Education Level</Label>
                  <Select
                    value={formData.educationLevel}
                    onValueChange={(value) => setFormData({ ...formData, educationLevel: value })}
                  >
                    <SelectTrigger>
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
              </CardContent>
            </Card>

            {/* Work Experience */}
            <Card>
              <CardHeader>
                <CardTitle>Work Experience</CardTitle>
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

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        placeholder="Company name"
                        value={exp.company}
                        onChange={(e) => updateExperience(index, "company", e.target.value)}
                      />
                      <Input
                        placeholder="Position"
                        value={exp.position}
                        onChange={(e) => updateExperience(index, "position", e.target.value)}
                      />
                    </div>

                    <Input
                      placeholder="Duration (e.g., Jan 2020 - Dec 2022)"
                      value={exp.duration}
                      onChange={(e) => updateExperience(index, "duration", e.target.value)}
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
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {formData.skills.map((skill: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Enter skill"
                      value={skill}
                      onChange={(e) => updateSkill(index, e.target.value)}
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
          </div>
        </TabsContent>

        {/* Training & Certificates Tab */}
        <TabsContent value="training">
          <Card>
            <CardHeader>
              <CardTitle>Training & Certificates</CardTitle>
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
                      <p className="text-sm text-muted-foreground mt-1">
                        Current: {training.certificate.name || "certificate.pdf"}
                      </p>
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
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Profile & Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Profile Image</Label>
                <FileUpload
                  accept="image/*"
                  onFileSelect={(file) => setFormData({ ...formData, profileImage: file })}
                  placeholder="Upload profile photo (JPG, PNG, GIF)"
                  className="mt-1"
                />
                {formData.profileImage && (
                  <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <p className="text-sm text-green-800">
                        Selected: {formData.profileImage.name || "profile-image.jpg"}
                      </p>
                    </div>
                    <p className="text-xs text-green-600 mt-1">
                      💡 A professional photo increases your profile visibility by 40%
                    </p>
                  </div>
                )}
                {!formData.profileImage && (
                  <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      📸 Add a professional headshot to make your profile stand out to employers
                    </p>
                  </div>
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
                  {formData.cvPdf && (
                    <p className="text-sm text-muted-foreground mt-1">Current: {formData.cvPdf.name || "cv.pdf"}</p>
                  )}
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
                    <p className="text-sm text-muted-foreground mt-1">Current: {formData.cvWord.name || "cv.docx"}</p>
                  )}
                </div>
              </div>
              {/* Create CV from current form (without saving) */}
              <div className="mt-4">
                <Label className="text-sm">Create CV</Label>
                <div className="flex gap-2 mt-2">
                  <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="europass_standard">Europass — Standard</option>
                    <option value="europass_modern">Europass — Modern (colored)</option>
                    <option value="europass_compact">Europass — Compact</option>
                    <option value="europass_clean">Europass — Clean (BW)</option>
                    <option value="modern">Modern (colored)</option>
                    <option value="clean">Clean (simple)</option>
                  </select>
                  <Button onClick={() => generateCV(formData, selectedTemplate)} className="flex-1">
                    Create CV
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
