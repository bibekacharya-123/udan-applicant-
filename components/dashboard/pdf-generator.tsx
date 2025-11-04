"use client"

import { jsPDF } from "jspdf"

interface ProfileData {
  name: string
  email: string
  contact: string
  address: string
  gender: string
  passportNumber: string
  educationLevel: string
  experiences: Array<{
    company: string
    position: string
    duration: string
    description: string
  }>
  skills: string[]
  trainings: Array<{
    name: string
    provider: string
    date: string
  }>
}

export const generateProfilePDF = (profileData: ProfileData) => {
  const doc = new jsPDF()
  let yPosition = 20

  // Helper function to add text with automatic line wrapping
  const addText = (text: string, x: number, y: number, maxWidth?: number, fontSize?: number) => {
    if (fontSize) doc.setFontSize(fontSize)
    if (maxWidth) {
      const lines = doc.splitTextToSize(text, maxWidth)
      doc.text(lines, x, y)
      return y + lines.length * (fontSize || 12) * 0.4
    } else {
      doc.text(text, x, y)
      return y + (fontSize || 12) * 0.4
    }
  }

  // Header
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  yPosition = addText(profileData.name || "Professional Profile", 20, yPosition, undefined, 24)

  doc.setFontSize(12)
  doc.setFont("helvetica", "normal")
  yPosition = addText(`Email: ${profileData.email || "N/A"}`, 20, yPosition + 5)
  yPosition = addText(`Contact: ${profileData.contact || "N/A"}`, 20, yPosition + 5)
  yPosition = addText(`Address: ${profileData.address || "N/A"}`, 20, yPosition + 5, 170)

  // Add line separator
  yPosition += 10
  doc.line(20, yPosition, 190, yPosition)
  yPosition += 15

  // Personal Information Section
  doc.setFontSize(16)
  doc.setFont("helvetica", "bold")
  yPosition = addText("PERSONAL INFORMATION", 20, yPosition, undefined, 16)
  yPosition += 5

  doc.setFontSize(11)
  doc.setFont("helvetica", "normal")
  yPosition = addText(`Gender: ${profileData.gender || "N/A"}`, 20, yPosition)
  yPosition = addText(`Passport Number: ${profileData.passportNumber || "N/A"}`, 20, yPosition + 5)
  yPosition = addText(`Education Level: ${profileData.educationLevel || "N/A"}`, 20, yPosition + 5)
  yPosition += 15

  // Work Experience Section
  if (profileData.experiences && profileData.experiences.length > 0 && profileData.experiences[0].company) {
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    yPosition = addText("WORK EXPERIENCE", 20, yPosition, undefined, 16)
    yPosition += 5

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")

    profileData.experiences.forEach((exp, index) => {
      if (exp.company) {
        // Check if we need a new page
        
        doc.setFontSize(9)
        doc.setFont("helvetica", "italic")
        doc.text(exp.duration || "Duration", 150, yPosition + 5)

        if (exp.description) {
          doc.setFontSize(10)
          doc.setFont("helvetica", "normal")
          const descLines = doc.splitTextToSize(exp.description, 170)
          doc.text(descLines, 20, yPosition + 12)
          yPosition += descLines.length * 4 + 15
        } else {
          yPosition += 15
        }
      }
    })
    yPosition += 5
  }

  // Education
  if (yPosition < 240) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("EDUCATION", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.text(profileData.educationLevel || "Education Level", 20, yPosition)
    yPosition += 15
  }

  // Skills
  if (profileData.skills && profileData.skills.length > 0 && profileData.skills[0] && yPosition < 230) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("SKILLS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const validSkills = profileData.skills.filter((skill) => skill.trim())
    const skillsPerRow = 3

    for (let i = 0; i < validSkills.length; i += skillsPerRow) {
      const rowSkills = validSkills.slice(i, i + skillsPerRow)
      doc.text(`• ${rowSkills.join("  • ")}`, 20, yPosition)
      yPosition += 5
    }
    yPosition += 10
  }

  // Training & Certifications
  if (profileData.trainings && profileData.trainings.length > 0 && profileData.trainings[0].name && yPosition < 220) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("CERTIFICATIONS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    profileData.trainings.forEach((training) => {
      if (training.name && yPosition < 270) {
        doc.text(`• ${training.name}`, 20, yPosition)
        if (training.provider) {
          doc.text(`${training.provider}`, 25, yPosition + 4)
        }
        yPosition += training.provider ? 12 : 8
      }
    })
  }

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text("Generated by Udaan Nepal Job Portal", 20, 285)
  doc.text(new Date().toLocaleDateString(), 150, 285)

  // Save
  const fileName = `${profileData.name?.replace(/\s+/g, "_") || "Professional"}_CV.pdf`
  doc.save(fileName)
}

// Multi-template CV generator (europass / modern / clean)
export const generateCVTemplate = (profileData: ProfileData): void => {
  return generateCV(profileData, "modern")
}

export const generateCV = (profileData: ProfileData, template: string = "europass"): void => {
  const doc = new jsPDF()

  const safeText = (t?: string) => t || ""

  // shared renderer for Europass-structured CV
  const renderEuropassLayout = (opts: { color?: [number, number, number]; compact?: boolean } = {}) => {
    const leftX = opts.compact ? 12 : 14
    const leftWidth = opts.compact ? 70 : 76
    const rightX = leftX + leftWidth + 8
    let yLeft = 22
    let yRight = 22

    const [r = 41, g = 128, b = 185] = opts.color || [41, 128, 185]

    // Header area (name + contact)
    doc.setFontSize(18)
    doc.setFont("helvetica", "bold")
    doc.text(safeText(profileData.name) || "", leftX, 18)
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.text(`Email: ${safeText(profileData.email)}`, leftX, yLeft)
    yLeft += 5
    doc.text(`Phone: ${safeText(profileData.contact)}`, leftX, yLeft)
    yLeft += 5
    doc.text(`Address: ${safeText(profileData.address)}`, leftX, yLeft, { maxWidth: leftWidth })
    yLeft += 8

    // Left column: Personal information & skills
    doc.setFont("helvetica", "bold")
    doc.setFontSize(11)
    doc.text("PERSONAL INFORMATION", leftX, yLeft)
    yLeft += 6
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.text(`Gender: ${safeText(profileData.gender)}`, leftX, yLeft)
    yLeft += 5
    doc.text(`Passport number: ${safeText(profileData.passportNumber)}`, leftX, yLeft)
    yLeft += 5
    doc.text(`Date: ${new Date().toLocaleDateString()}`, leftX, yLeft)
    yLeft += 8

    // Skills (mapped to Personal skills / Europass categories)
    if (profileData.skills && profileData.skills.length > 0) {
      doc.setFont("helvetica", "bold")
      doc.text("PERSONAL SKILLS", leftX, yLeft)
      yLeft += 6
      doc.setFont("helvetica", "normal")
      const skillsText = profileData.skills.join(', ')
      const skillsLines = doc.splitTextToSize(skillsText, leftWidth)
      doc.text(skillsLines, leftX, yLeft)
      yLeft += skillsLines.length * 5 + 6
    }

    // Trainings / Certifications (attachments)
    if (profileData.trainings && profileData.trainings.length > 0) {
      doc.setFont("helvetica", "bold")
      doc.text("CERTIFICATIONS", leftX, yLeft)
      yLeft += 6
      doc.setFont("helvetica", "normal")
      profileData.trainings.forEach((t) => {
        const line = `${t.name}${t.provider ? ' — ' + t.provider : ''}${t.date ? ' (' + t.date + ')' : ''}`
        const lines = doc.splitTextToSize(line, leftWidth)
        doc.text(lines, leftX, yLeft)
        yLeft += lines.length * 5 + 4
      })
    }

    // Right column: Profile summary, experience, education
    doc.setFont("helvetica", "bold")
    doc.setFontSize(12)
    doc.setTextColor(r, g, b)
    doc.text("PROFILE SUMMARY", rightX, yRight)
    doc.setTextColor(0, 0, 0)
    yRight += 6
    const summary = `Experienced professional ${profileData.educationLevel ? `with ${profileData.educationLevel}` : ''}. ${safeText(profileData.experiences?.[0]?.description || '')}`
    const summaryLines = doc.splitTextToSize(summary, 190 - rightX)
    doc.setFont("helvetica", "normal")
    doc.text(summaryLines, rightX, yRight)
    yRight += summaryLines.length * 5 + 6

    // Work experience
    if (profileData.experiences && profileData.experiences.length > 0) {
      doc.setFont("helvetica", "bold")
      doc.setTextColor(r, g, b)
      doc.text("WORK EXPERIENCE", rightX, yRight)
      doc.setTextColor(0, 0, 0)
      yRight += 6

      profileData.experiences.forEach((exp) => {
        const header = `${exp.duration ? exp.duration + ' — ' : ''}${exp.position || ''}${exp.company ? ' at ' + exp.company : ''}`
        const expLines = doc.splitTextToSize(header, 190 - rightX)
        doc.setFont("helvetica", "bold")
        doc.text(expLines, rightX, yRight)
        yRight += expLines.length * 5
        if (exp.description) {
          doc.setFont("helvetica", "normal")
          const descLines = doc.splitTextToSize(exp.description, 190 - rightX)
          doc.text(descLines, rightX, yRight)
          yRight += descLines.length * 5
        }
        yRight += 4
        if (yRight > 260) {
          doc.addPage()
          yRight = 20
        }
      })
    }

    // Education
    if (profileData.educationLevel) {
      doc.setFont("helvetica", "bold")
      doc.setTextColor(r, g, b)
      doc.text("EDUCATION AND TRAINING", rightX, yRight)
      doc.setTextColor(0, 0, 0)
      yRight += 6
      doc.setFont("helvetica", "normal")
      const eduLines = doc.splitTextToSize(profileData.educationLevel, 190 - rightX)
      doc.text(eduLines, rightX, yRight)
      yRight += eduLines.length * 5 + 6
    }

    // Footer
    doc.setFontSize(8)
    doc.setTextColor(120, 120, 120)
    doc.text("Europass-style CV generated by Udaan Nepal", leftX, 285)
    doc.text(new Date().toLocaleDateString(), 150, 285)
  }

  // Template selectors: provide Europass standard + 3 design variants
  if (template === "europass" || template === "europass_standard") {
    renderEuropassLayout({ color: [41, 128, 185], compact: false })
    const fileName = `${profileData.name?.replace(/\s+/g, "_") || "Europass"}_CV.pdf`
    doc.save(fileName)
    return
  }

  if (template === "europass_modern") {
    // modern variant: colored headers
    renderEuropassLayout({ color: [0, 102, 204], compact: false })
    const fileName = `${profileData.name?.replace(/\s+/g, "_") || "EuropassModern"}_CV.pdf`
    doc.save(fileName)
    return
  }

  if (template === "europass_compact") {
    // compact variant: tighter left column
    renderEuropassLayout({ color: [41, 128, 185], compact: true })
    const fileName = `${profileData.name?.replace(/\s+/g, "_") || "EuropassCompact"}_CV.pdf`
    doc.save(fileName)
    return
  }

  if (template === "europass_clean") {
    // clean/minimal variant: black & white, simplified spacing
    renderEuropassLayout({ color: [0, 0, 0], compact: false })
    const fileName = `${profileData.name?.replace(/\s+/g, "_") || "EuropassClean"}_CV.pdf`
    doc.save(fileName)
    return
  }

  // Fallback: call standard Europass layout
  renderEuropassLayout({ color: [41, 128, 185], compact: false })
  doc.save(`${profileData.name?.replace(/\s+/g, "_") || "Europass"}_CV.pdf`)
  return
}
