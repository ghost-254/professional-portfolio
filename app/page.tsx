"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Code,
  Palette,
  TrendingUp,
  Brain,
  Globe,
  ChevronDown,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  Star,
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [typedText, setTypedText] = useState("")
  const fullText = "Product Designer | Digital Marketing | Web Development"

  // Typing animation effect
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 80)
    return () => clearInterval(timer)
  }, [])

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "education", "testimonials", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const skills = {
    "Product & UX Design": {
      icon: <Palette className="w-6 h-6" />,
      items: [
        "Figma",
        "Adobe XD",
        "Canva",
        "MidJourney",
        "Wireframing",
        "Prototyping",
        "User Research",
        "Design Systems",
      ],
    },
    "Web Development": {
      icon: <Code className="w-6 h-6" />,
      items: [
        "React",
        "Next.js",
        "HTML/CSS",
        "Tailwind CSS",
        "JavaScript",
        "Python/Flask",
        "Firebase",
        "MongoDB",
        "Supabase",
      ],
    },
    "Digital Marketing": {
      icon: <TrendingUp className="w-6 h-6" />,
      items: [
        "Email Marketing",
        "Mailchimp",
        "Klaviyo",
        "Google Analytics",
        "Branding Strategies",
        "Social Media Campaigns",
        "SEO",
      ],
    },
    "Project Management": {
      icon: <Briefcase className="w-6 h-6" />,
      items: ["Asana", "Trello", "Jira", "Hubstaff", "WorkStream", "HubSpot", "Salesforce", "Zoho"],
    },
    "AI & Automation": {
      icon: <Brain className="w-6 h-6" />,
      items: [
        "ChatGPT",
        "MidJourney",
        "Bard",
        "DeepSeek",
        "AI Chatbots",
        "Zapier",
        "Make/Integromat",
        "AI Prompt Engineering",
      ],
    },
    Languages: {
      icon: <Globe className="w-6 h-6" />,
      items: ["English (Native)", "Swahili (Fluent)", "German (Basics)"],
    },
  }

  const projects = [
    {
      title: "FacelessProxy Dashboard",
      description:
        "Designed user-facing dashboards and account portals for web security services, improving usability and client experience.",
      link: "#",
      image: "/secure-proxy-services-dashboard.jpg",
      tech: ["Figma", "React", "Dashboard Design"],
    },
    {
      title: "Xcrow Escrow Platform",
      description:
        "Created user flows for escrow transactions, balancing simplicity with compliance and security needs.",
      link: "#",
      image: "/escrow-services-platform.jpg",
      tech: ["UX Design", "Figma", "Web Development"],
    },
    {
      title: "Lux Massage Booking",
      description: "Designed and launched a booking interface with smooth scheduling flows and clean user experience.",
      link: "#",
      image: "/massage-booking-app-interface.jpg",
      tech: ["UI/UX", "Booking System", "Mobile Design"],
    },
    {
      title: "Community Outreach Platform",
      description: "Developed digital marketing strategies and CRM systems for community engagement initiatives.",
      link: "#",
      image: "/community-outreach-platform.jpg",
      tech: ["Digital Marketing", "CRM", "Community Management"],
    },
    {
      title: "Real Estate Website",
      description: "Created responsive layouts and branding guidelines for real estate services platform.",
      link: "#",
      image: "/real-estate-listings-website.jpg",
      tech: ["Web Design", "Branding", "Responsive Design"],
    },
    {
      title: "Business Services Site",
      description: "Designed modern business website with focus on user experience and conversion optimization.",
      link: "#",
      image: "/business-services-website.jpg",
      tech: ["Web Development", "UX Optimization", "Business Strategy"],
    },
  ]

  const experiences = [
    {
      title: "Product Designer & Customer Account Manager",
      company: "FacelessProxy.com - USA Proxy Company",
      period: "2023 - Present",
      description:
        "Designed and optimized user-facing dashboards and account portals, improving usability for web security services. Created wireframes and prototypes in Figma for client-facing web flows.",
      achievements: [
        "Improved user engagement by 40%",
        "Reduced customer support tickets by 30%",
        "Led client onboarding experiences",
      ],
    },
    {
      title: "Web & Experience Designer",
      company: "Xcrow LTD",
      period: "2022 - 2023",
      description:
        "Designed user flows for escrow transactions, developed responsive layouts and branding guidelines that shaped the company's digital identity.",
      achievements: ["Delivered 15+ client projects", "Improved conversion rates by 25%", "Established design system"],
    },
    {
      title: "UX/UI & Technical Success Designer",
      company: "Lux – Massage Booking Platform",
      period: "2022 - 3 Months",
      description:
        "Designed and launched a booking interface with smooth scheduling flows and a clean user experience. Integrated client feedback into UI iterations.",
      achievements: [
        "Reduced booking drop-off rates by 35%",
        "Launched mobile-responsive platform",
        "Improved accessibility compliance",
      ],
    },
    {
      title: "Customer Care & Client Support",
      company: "Nolmoat Limited",
      period: "2021 - 2022",
      description:
        "Acted as the first point of contact for clients through online chat, providing timely assistance and resolving inquiries while maintaining high customer satisfaction.",
      achievements: [
        "Maintained 95% customer satisfaction",
        "Handled 100+ daily inquiries",
        "Streamlined support processes",
      ],
    },
    {
      title: "Industrial Trainee",
      company: "Royal Court Hotel",
      period: "2019 - 2020",
      description:
        "Rotated across departments including Front Office, Food & Beverage, and Housekeeping, gaining hands-on exposure to hospitality operations.",
      achievements: [
        "Commended for quick learning",
        "Improved guest satisfaction scores",
        "Mastered hotel management systems",
      ],
    },
  ]

  const education = [
    {
      title: "BSc in Hotel and Hospitality Management",
      institution: "University of Eldoret",
      period: "2016 - 2022",
      description:
        "Comprehensive study of hospitality operations, customer service excellence, and business management.",
    },
    {
      title: "Software Engineering Certificate",
      institution: "Holberton School - ALX",
      period: "2023",
      description:
        "Intensive program covering full-stack development, algorithms, and software engineering best practices.",
    },
    {
      title: "Foundations of Digital Marketing",
      institution: "Coursera - Google",
      period: "2023",
      description:
        "Google-certified program covering digital marketing fundamentals, analytics, and campaign optimization.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full glass-effect z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg font-serif">N</span>
              </div>
              <span className="font-bold text-xl font-serif text-primary">Neville Otieno</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Skills", "Projects", "Experience", "Education", "Testimonials", "Contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      activeSection === item.toLowerCase() ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item}
                  </button>
                ),
              )}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              {["Home", "About", "Skills", "Projects", "Experience", "Education", "Testimonials", "Contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block w-full text-left py-2 text-sm font-medium text-muted-foreground hover:text-primary"
                  >
                    {item}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 animate-gradient"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(190,18,60,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.1),transparent_50%)]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-fade-in-up">
            <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-secondary p-1 animate-float">
              <div className="w-full h-full rounded-full overflow-hidden bg-white">
                <img
                  src="/professional-headshot-of-neville-otieno--product-d.jpg"
                  alt="Neville Otieno"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance font-serif">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Neville Otieno
              </span>
            </h1>
            <div className="text-xl md:text-2xl text-muted-foreground mb-8 h-8 font-sans">
              {typedText}
              <span className="animate-pulse text-primary">|</span>
            </div>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Versatile professional with 3+ years of experience creating human-centered solutions that bridge technical
              products with exceptional user experiences and business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3"
              >
                Let's Connect
              </Button>
            </div>
          </div>
          <div className="mt-16 animate-bounce">
            <ChevronDown className="w-6 h-6 mx-auto text-primary" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a versatile professional with expertise spanning{" "}
                <strong className="text-primary">Product Design</strong>,
                <strong className="text-secondary"> Digital Marketing</strong>, and{" "}
                <strong className="text-primary">Web Development</strong>. My journey from hospitality management to
                becoming a digital professional has given me a unique perspective on creating exceptional user
                experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                I specialize in designing intuitive user experiences, managing client relationships, and driving
                community engagement for digital platforms. My strong technical foundation combined with proven
                expertise in branding and content strategy makes me uniquely positioned to contribute to the future of
                DeFi and Web3 adoption.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary font-serif">3+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-secondary font-serif">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary font-serif">95%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-right">
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
                <div className="space-y-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg font-serif">Customer-Centric Approach</h3>
                      <p className="text-sm text-muted-foreground">Building solutions that truly serve user needs</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg font-serif">Technical Excellence</h3>
                      <p className="text-sm text-muted-foreground">
                        Combining design thinking with technical expertise
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg font-serif">Growth Mindset</h3>
                      <p className="text-sm text-muted-foreground">
                        Continuously learning and adapting to new challenges
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">Skills & Expertise</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, { icon, items }], index) => (
              <Card
                key={category}
                className="animate-fade-in-up hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-primary bg-primary/10 p-2 rounded-lg">{icon}</div>
                    <CardTitle className="text-lg font-serif">{category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs bg-gradient-to-r from-primary/10 to-secondary/10 text-foreground border-0"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">Featured Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="group hover:shadow-2xl transition-all duration-500 animate-fade-in-up border-0 shadow-lg overflow-hidden hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <ExternalLink className="w-8 h-8 text-white" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors font-serif">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-primary/20 text-primary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">Professional Experience</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-ml-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary rounded-full border-4 border-background shadow-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.title}
                  className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="absolute left-4 md:left-1/2 md:-ml-4 w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full border-4 border-background shadow-lg flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                    <Card className="animate-fade-in-up hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle className="text-lg font-serif text-primary">{exp.title}</CardTitle>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <CardDescription className="font-medium text-secondary text-base">
                            {exp.company}
                          </CardDescription>
                          <Badge variant="outline" className="border-primary text-primary mt-2 sm:mt-0">
                            {exp.period}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                        <div className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-center space-x-2">
                              <Star className="w-4 h-4 text-secondary" />
                              <span className="text-sm text-muted-foreground">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">Education & Certifications</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {education.map((edu, index) => (
              <Card
                key={edu.title}
                className="animate-fade-in-up hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="outline" className="border-primary text-primary">
                      {edu.period}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-serif text-primary leading-tight">{edu.title}</CardTitle>
                  <CardDescription className="text-secondary font-medium text-base">{edu.institution}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">What People Say</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="animate-fade-in-left hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-6 leading-relaxed">
                  "Neville consistently delivers exceptional results in customer success and product design. His ability
                  to understand client needs and translate them into effective solutions is remarkable. A true
                  professional."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold font-serif">GS</span>
                  </div>
                  <div>
                    <p className="font-semibold font-serif text-primary">George Sona</p>
                    <p className="text-sm text-muted-foreground">HR Manager, FacelessProxy</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in-right hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-6 leading-relaxed">
                  "Working with Neville on our web design projects has been a pleasure. His technical skills combined
                  with his design sensibility create outstanding user experiences that drive real business results."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold font-serif">RI</span>
                  </div>
                  <div>
                    <p className="font-semibold font-serif text-primary">Reuben Ignatius</p>
                    <p className="text-sm text-muted-foreground">Managing Director, Xcrow Ltd</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary">Let's Work Together</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-fade-in-left">
              <h3 className="text-2xl font-bold mb-6 font-serif text-primary">Get In Touch</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                Ready to bring your next project to life? I'd love to hear about your ideas and discuss how we can work
                together to create something amazing. Whether it's product design, web development, or digital marketing
                strategy, let's connect and make it happen.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Email</p>
                    <span className="text-muted-foreground">nevilleotieno6@gmail.com</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Phone</p>
                    <span className="text-muted-foreground">+254-707-529691</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Location</p>
                    <span className="text-muted-foreground">145 GPO., Nairobi City</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:bg-primary hover:text-white bg-white border-primary text-primary"
                >
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:bg-primary hover:text-white bg-white border-primary text-primary"
                >
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </Button>
              </div>
            </div>

            <div className="animate-fade-in-right">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="font-serif text-primary text-xl">Send a Message</CardTitle>
                  <CardDescription className="text-base">I'll get back to you within 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Input placeholder="First Name" className="border-primary/20 focus:border-primary" />
                      </div>
                      <div>
                        <Input placeholder="Last Name" className="border-primary/20 focus:border-primary" />
                      </div>
                    </div>
                    <Input
                      placeholder="Email Address"
                      type="email"
                      className="border-primary/20 focus:border-primary"
                    />
                    <Input placeholder="Subject" className="border-primary/20 focus:border-primary" />
                    <Textarea placeholder="Your Message" rows={5} className="border-primary/20 focus:border-primary" />
                    <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-3">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl font-serif">N</span>
              </div>
              <h3 className="text-2xl font-bold font-serif">Neville Otieno</h3>
            </div>
            <p className="text-white/80 mb-6 text-lg">Product Designer | Digital Marketing | Web Development</p>

            <div className="flex justify-center space-x-6 mb-8">
              <Button size="sm" variant="ghost" className="text-white hover:text-primary hover:bg-white/10">
                <Mail className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:text-primary hover:bg-white/10">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:text-primary hover:bg-white/10">
                <Github className="w-5 h-5" />
              </Button>
            </div>

            <div className="border-t border-white/20 pt-8">
              <p className="text-white/60 text-sm">
                © 2024 Neville Otieno. All rights reserved. | Designed with passion and precision.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
