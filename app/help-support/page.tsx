"use client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/dashboard/sidebar"
import { 
  Bell, 
  LogOut, 
  Menu, 
  HelpCircle, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  FileText, 
  Video, 
  Users,
  ExternalLink,
  Search,
  AlertCircle,
  CheckCircle,
  Book,
  Download
} from "lucide-react"
import { useState } from "react"

export default function HelpSupportPage() {
  const [activeNavItem, setActiveNavItem] = useState("help")
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    priority: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    setIsMobileSidebarOpen(false)
    
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "jobs") {
      window.location.href = "/jobs"
    } else if (item === "saved-jobs") {
      window.location.href = "/saved-jobs"
    } else if (item === "job-alerts") {
      window.location.href = "/job-alerts"
    } else if (item === "applications") {
      window.location.href = "/applications"
    } else if (item === "agencies") {
      window.location.href = "/agencies"
    } else if (item === "profile") {
      window.location.href = "/dashboard"
    } else if (item === "settings") {
      window.location.href = "/settings"
    } else if (item === "logout") {
      localStorage.clear()
      window.location.href = "/"
    }
  }

  const faqItems = [
    {
      id: "getting-started",
      question: "How do I get started with finding overseas employment?",
      answer: "Start by creating a complete profile with your personal information, education, skills, and work experience. Upload your passport and relevant certificates. Then browse available jobs that match your qualifications and apply through registered agencies."
    },
    {
      id: "profile-completion",
      question: "What documents do I need to complete my profile?",
      answer: "You'll need: Valid passport with at least 6 months validity, educational certificates, work experience letters, skill certificates/training documents, passport-sized photos, and medical certificates (if applicable)."
    },
    {
      id: "job-application",
      question: "How do I apply for jobs through the platform?",
      answer: "Browse jobs by country or category, click on jobs that interest you, review the requirements carefully, and click 'Apply Now'. Your application will be sent to the recruiting agency who will contact you directly if you're selected."
    },
    {
      id: "agency-verification",
      question: "How do I know if an agency is legitimate?",
      answer: "Look for the 'Verified' badge on agency profiles. Verified agencies have been checked by our team and are licensed by the Nepal Department of Foreign Employment. Always verify agency licenses independently."
    },
    {
      id: "visa-process",
      question: "What is the visa and documentation process?",
      answer: "The agency will guide you through the visa process once you're selected. This typically includes medical tests, police clearance, embassy interviews, and visa applications. Processing time varies by country (2-8 weeks)."
    },
    {
      id: "salary-benefits",
      question: "How are salaries and benefits determined?",
      answer: "Salaries are set by employers and vary by country, job type, and experience level. Benefits typically include accommodation, food, transportation, and insurance. Always clarify these details before signing contracts."
    },
    {
      id: "safety-rights",
      question: "What are my rights and protections while working abroad?",
      answer: "You have rights to fair wages, safe working conditions, proper accommodation, and respect for your dignity. Contact the Nepal Embassy in your destination country if you face any issues. Keep emergency contact numbers handy."
    },
    {
      id: "contract-terms",
      question: "What should I look for in employment contracts?",
      answer: "Review salary amount, working hours, overtime rates, accommodation details, food arrangements, leave policies, contract duration, and termination conditions. Never sign contracts you don't understand."
    },
    {
      id: "money-transfer",
      question: "How can I send money back to Nepal safely?",
      answer: "Use licensed money transfer services like banks, Western Union, or IME. Avoid informal channels. Set up bank accounts that allow international transfers and inform your family about legitimate transfer methods."
    },
    {
      id: "emergency-support",
      question: "What should I do in case of emergencies abroad?",
      answer: "Contact the Nepal Embassy/Consulate immediately. Keep their contact numbers saved. For medical emergencies, contact local emergency services. Report workplace issues to local authorities and the embassy."
    }
  ]

  const contactMethods = [
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Call Us",
      description: "24/7 Support Hotline",
      contact: "+977-1-4444-444",
      subtext: "Free from Nepal"
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "WhatsApp",
      description: "Chat with our team",
      contact: "+977-9841234567",
      subtext: "Available 9 AM - 6 PM"
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email Support",
      description: "Send us your questions",
      contact: "support@udaannepal.com",
      subtext: "Response within 24 hours"
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Visit Office",
      description: "Meet us in person",
      contact: "Putalisadak, Kathmandu",
      subtext: "Mon-Fri: 9 AM - 5 PM"
    }
  ]

  const resources = [
    {
      icon: <Book className="h-6 w-6" />,
      title: "Pre-Departure Guide",
      description: "Complete guide for first-time overseas workers",
      type: "PDF Guide",
      size: "2.3 MB"
    },
    {
      icon: <Video className="h-6 w-6" />,
      title: "Safety Training Videos",
      description: "Essential safety tips for overseas workers",
      type: "Video Series",
      size: "45 minutes"
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Contract Templates",
      description: "Sample employment contracts to understand terms",
      type: "Document",
      size: "850 KB"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Worker Rights Handbook",
      description: "Know your rights and protections abroad",
      type: "Digital Book",
      size: "1.8 MB"
    }
  ]

  const emergencyContacts = [
    {
      country: "UAE",
      embassy: "Nepal Embassy, Abu Dhabi",
      phone: "+971-2-4440044",
      emergency: "+971-50-123-4567"
    },
    {
      country: "Qatar",
      embassy: "Nepal Embassy, Doha",
      phone: "+974-4483-7999",
      emergency: "+974-5555-1234"
    },
    {
      country: "Saudi Arabia",
      embassy: "Nepal Embassy, Riyadh",
      phone: "+966-11-454-1176",
      emergency: "+966-50-789-0123"
    },
    {
      country: "South Korea",
      embassy: "Nepal Embassy, Seoul",
      phone: "+82-2-794-1792",
      emergency: "+82-10-1234-5678"
    }
  ]

  const handleFormChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Reset form
    setContactForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      priority: "",
      message: ""
    })
    setIsSubmitting(false)
    
    // Show success message (you can implement toast notification here)
    alert("Your message has been sent successfully! We'll get back to you soon.")
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-white">
            <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-4 md:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsMobileSidebarOpen(true)}>
                  <Menu className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-primary">Help & Support</h1>
                  <p className="text-xs md:text-sm text-gray-600 hidden sm:block">
                    Get help with your overseas employment journey
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-4">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <Bell className="h-5 w-5" />
                </Button>
                <Avatar className="h-8 w-8 md:h-10 md:w-10">
                  <AvatarImage src="/diverse-user-avatars.png" />
                  <AvatarFallback>UN</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" onClick={() => handleNavigation("logout")} className="hidden sm:flex">
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
            {/* Contact Form Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Send us a Message
                </CardTitle>
                <CardDescription>
                  Have a specific question or need personalized help? Send us a message and our team will respond within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitForm} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={contactForm.name}
                        onChange={(e) => handleFormChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={contactForm.email}
                        onChange={(e) => handleFormChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="Enter your phone number"
                        value={contactForm.phone}
                        onChange={(e) => handleFormChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority Level</Label>
                      <Select value={contactForm.priority} onValueChange={(value) => handleFormChange("priority", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - General Inquiry</SelectItem>
                          <SelectItem value="medium">Medium - Account Issue</SelectItem>
                          <SelectItem value="high">High - Job Application</SelectItem>
                          <SelectItem value="urgent">Urgent - Emergency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="Brief description of your inquiry"
                      value={contactForm.subject}
                      onChange={(e) => handleFormChange("subject", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Please provide detailed information about your question or issue..."
                      className="min-h-[120px]"
                      value={contactForm.message}
                      onChange={(e) => handleFormChange("message", e.target.value)}
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <p className="text-sm text-gray-600">
                      * Required fields. We typically respond within 24 hours.
                    </p>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="min-w-[120px]"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Mail className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Main Help Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* FAQ Section */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <HelpCircle className="h-5 w-5" />
                      Frequently Asked Questions
                    </CardTitle>
                    <CardDescription>
                      Find answers to common questions about overseas employment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {faqItems.map((item) => (
                        <AccordionItem key={item.id} value={item.id}>
                          <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                          <AccordionContent className="text-gray-600">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      Contact Us
                    </CardTitle>
                    <CardDescription>
                      Multiple ways to reach our support team
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {contactMethods.map((method, index) => (
                      <div key={index} className="flex gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        <div className="text-primary mt-1">{method.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{method.title}</h4>
                          <p className="text-xs text-gray-600 mb-1">{method.description}</p>
                          <p className="font-medium text-sm">{method.contact}</p>
                          <p className="text-xs text-gray-500">{method.subtext}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Office Hours */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Support Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Phone Support:</span>
                      <span className="font-medium">24/7</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Chat Support:</span>
                      <span className="font-medium">6 AM - 10 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email Support:</span>
                      <span className="font-medium">24 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Office Visits:</span>
                      <span className="font-medium">9 AM - 5 PM</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Resources Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Helpful Resources
                </CardTitle>
                <CardDescription>
                  Download guides, watch tutorials, and access important documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {resources.map((resource, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="text-primary">{resource.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">{resource.title}</h4>
                          <p className="text-xs text-gray-600 mb-2">{resource.description}</p>
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="text-xs">{resource.type}</Badge>
                            <span className="text-xs text-gray-500">{resource.size}</span>
                          </div>
                          <Button size="sm" variant="outline" className="w-full mt-2">
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="h-5 w-5" />
                  Emergency Contacts Abroad
                </CardTitle>
                <CardDescription className="text-red-600">
                  Important embassy contacts for Nepali workers abroad
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border">
                      <h4 className="font-semibold text-lg mb-2">{contact.country}</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-gray-600">Embassy:</span>
                          <p className="font-medium">{contact.embassy}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Phone:</span>
                          <p className="font-medium">{contact.phone}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Emergency:</span>
                          <p className="font-medium text-red-600">{contact.emergency}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
