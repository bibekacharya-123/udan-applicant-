export interface ApplicationStep {
  id: string
  label: string
}

export const APPLICATION_STEPS: ApplicationStep[] = [
  { id: "cv", label: "CV / Document Review" },
  { id: "interview", label: "Interview" },
  { id: "passport_submitted", label: "Passport Submitted" },
  { id: "police_report", label: "Police Report" },
  { id: "work_permit", label: "Work Permit" },
  { id: "visa", label: "Visa" },
  { id: "labour_permit", label: "Labour Permit" },
  { id: "medical", label: "Medical Examination" },
  { id: "air_ticket", label: "Air Ticket" },
  { id: "deployment", label: "Candidate Deployed" },
]

export default APPLICATION_STEPS
