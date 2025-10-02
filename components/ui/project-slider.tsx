"use client"

import { useState } from "react"
import Link from "next/link"

interface Project {
  id: string
  title: string
  description: string
  image: string
  status?: string
  votes?: number
  daysLeft?: number
  beneficiaries?: number
  progress?: number
}

interface ProjectSliderProps {
  title: string
  projects: Project[]
  type: "active" | "proposal"
}

export default function ProjectSlider({ title, projects, type }: ProjectSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const currentProject = projects[currentIndex]

  return (
    <div className="bg-card rounded-lg shadow-lg overflow-hidden border border-border">
      <div className="bg-primary text-white px-6 py-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        {projects.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-sm">
              {currentIndex + 1} / {projects.length}
            </span>
            <button onClick={nextSlide} className="p-1 hover:bg-white/10 rounded transition-colors" aria-label="Next">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/3">
            <img
              src={currentProject.image || "/placeholder.svg"}
              alt={currentProject.title}
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          <div className="md:w-2/3">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-2xl font-bold text-primary">{currentProject.title}</h3>
              {currentProject.status && (
                <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
                  {currentProject.status}
                </span>
              )}
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">{currentProject.description}</p>

            {type === "proposal" && (
              <>
                <div className="flex items-center gap-4 mb-4">
                  {currentProject.votes !== undefined && (
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                      <span className="text-sm font-medium">{currentProject.votes} votes</span>
                    </div>
                  )}
                  {currentProject.daysLeft !== undefined && (
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-sm font-medium">{currentProject.daysLeft} days left</span>
                    </div>
                  )}
                </div>
                <Link
                  href="/governance"
                  className="inline-block bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
                >
                  Vote on This Proposal
                </Link>
              </>
            )}

            {type === "active" && (
              <>
                {currentProject.beneficiaries !== undefined && (
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                    <span className="text-sm font-medium">
                      {currentProject.beneficiaries.toLocaleString()} beneficiaries
                    </span>
                  </div>
                )}
                {currentProject.progress !== undefined && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Progress</span>
                      <span className="text-sm font-bold text-secondary">{currentProject.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-secondary h-2 rounded-full transition-all"
                        style={{ width: `${currentProject.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                <Link
                  href="/impact"
                  className="inline-block bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
                >
                  View Project Details
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
