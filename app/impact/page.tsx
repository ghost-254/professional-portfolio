"use client"

import { useState } from "react"
import FeedbackButton from "@/components/ui/feedback-button"

interface Project {
  id: number
  title: string
  pillar: string
  location: string
  beneficiaries: number
  status: "completed" | "ongoing" | "planned"
  description: string
  image: string
  impact: string
  date: string
}

export default function ImpactPage() {
  const [selectedPillar, setSelectedPillar] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const projects: Project[] = [
    {
      id: 1,
      title: "Turkana Water Borehole Project",
      pillar: "Maji na Usafi",
      location: "Turkana County",
      beneficiaries: 5000,
      status: "completed",
      description: "Drilled 3 boreholes providing clean water access to remote communities.",
      image: "/water-borehole-in-turkana-kenya.jpg",
      impact: "Reduced waterborne diseases by 67% in the area",
      date: "March 2024",
    },
    {
      id: 2,
      title: "Mobile Health Clinic Initiative",
      pillar: "Afya Yetu",
      location: "Nairobi, Kibera",
      beneficiaries: 3200,
      status: "ongoing",
      description: "Monthly mobile clinics providing free healthcare services and medication.",
      image: "/mobile-health-clinic-kenya.jpg",
      impact: "Served 3,200+ patients with preventive care",
      date: "Ongoing since Jan 2024",
    },
    {
      id: 3,
      title: "Digital Literacy Program",
      pillar: "Elimu Yetu",
      location: "Kisumu County",
      beneficiaries: 450,
      status: "completed",
      description: "6-month coding bootcamp training youth in web development and digital skills.",
      image: "/youth-coding-bootcamp-kenya.jpg",
      impact: "85% of graduates secured employment or freelance work",
      date: "December 2023",
    },
    {
      id: 4,
      title: "Women's Cooperative Fund",
      pillar: "Uwezo Wetu",
      location: "Mombasa County",
      beneficiaries: 120,
      status: "ongoing",
      description: "Microfinance loans and business training for women entrepreneurs.",
      image: "/women-entrepreneurs-kenya.jpg",
      impact: "Created 45 new small businesses",
      date: "Ongoing since Feb 2024",
    },
    {
      id: 5,
      title: "School Library Construction",
      pillar: "Elimu Yetu",
      location: "Nakuru County",
      beneficiaries: 800,
      status: "completed",
      description: "Built and stocked 2 community libraries with 5,000+ books.",
      image: "/school-library-kenya.jpg",
      impact: "Increased student reading scores by 42%",
      date: "November 2023",
    },
    {
      id: 6,
      title: "Sanitation Infrastructure",
      pillar: "Maji na Usafi",
      location: "Garissa County",
      beneficiaries: 2500,
      status: "planned",
      description: "Construction of public toilets and handwashing stations in 5 schools.",
      image: "/sanitation-project-kenya.jpg",
      impact: "Expected to improve hygiene for 2,500 students",
      date: "Planned for Q2 2025",
    },
  ]

  const filteredProjects = projects.filter((project) => {
    const matchesPillar = selectedPillar === "all" || project.pillar === selectedPillar
    const matchesStatus = selectedStatus === "all" || project.status === selectedStatus
    return matchesPillar && matchesStatus
  })

  const totalBeneficiaries = projects.reduce((sum, p) => sum + p.beneficiaries, 0)
  const completedProjects = projects.filter((p) => p.status === "completed").length
  const ongoingProjects = projects.filter((p) => p.status === "ongoing").length

  const statusColors = {
    completed: "bg-green-100 text-green-800",
    ongoing: "bg-blue-100 text-blue-800",
    planned: "bg-yellow-100 text-yellow-800",
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Impact</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Real projects. Real change. See how GUF is transforming communities across Kenya.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">{projects.length}</div>
              <div className="text-muted-foreground">Total Projects</div>
            </div>
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-secondary mb-2">{totalBeneficiaries.toLocaleString()}</div>
              <div className="text-muted-foreground">Lives Impacted</div>
            </div>
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-green-600 mb-2">{completedProjects}</div>
              <div className="text-muted-foreground">Completed</div>
            </div>
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">{ongoingProjects}</div>
              <div className="text-muted-foreground">Ongoing</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
            <select
              value={selectedPillar}
              onChange={(e) => setSelectedPillar(e.target.value)}
              className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              <option value="all">All Pillars</option>
              <option value="Afya Yetu">Afya Yetu (Health)</option>
              <option value="Elimu Yetu">Elimu Yetu (Education)</option>
              <option value="Maji na Usafi">Maji na Usafi (Water & Sanitation)</option>
              <option value="Uwezo Wetu">Uwezo Wetu (Empowerment)</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
              <option value="planned">Planned</option>
            </select>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-card rounded-lg shadow-md border border-border overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[project.status]}`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                    <span className="text-xs text-muted-foreground">{project.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                  <p className="text-sm text-secondary font-semibold mb-2">{project.pillar}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-muted-foreground">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                      <span className="text-muted-foreground">
                        {project.beneficiaries.toLocaleString()} beneficiaries
                      </span>
                    </div>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-sm font-semibold text-primary mb-1">Impact:</p>
                    <p className="text-sm text-muted-foreground">{project.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-4">Project Locations</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Our projects span across Kenya, reaching communities in need from Turkana to Mombasa.
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-primary mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-lg font-semibold text-primary">Interactive Map</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Click on markers to explore project details by location
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeedbackButton />
    </>
  )
}
