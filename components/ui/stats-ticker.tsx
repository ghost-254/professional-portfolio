"use client"

import { useState, useEffect } from "react"

export default function StatsTicker() {
  const [stats, setStats] = useState({
    raised: 0,
    members: 0,
    upcomingProjects: 0,
    completedProjects: 0,
    totalProjects: 0,
  })

  useEffect(() => {
    const targets = {
      raised: 0,
      members: 0,
      upcomingProjects: 7, // 6 potential + 1 active (website)
      completedProjects: 0, // No completed projects yet
      totalProjects: 7,
    }

    const duration = 2000
    const steps = 60
    const interval = duration / steps

    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setStats({
        raised: Math.floor(targets.raised * progress),
        members: Math.floor(targets.members * progress),
        upcomingProjects: Math.floor(targets.upcomingProjects * progress),
        completedProjects: Math.floor(targets.completedProjects * progress),
        totalProjects: Math.floor(targets.totalProjects * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setStats(targets)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-secondary text-white py-3 sticky top-16 z-40 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">Total Raised:</span>
            <span className="text-xl font-bold">Ksh {stats.raised.toLocaleString()}</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">Members:</span>
            <span className="text-xl font-bold">{stats.members}</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">Upcoming Projects:</span>
            <span className="text-xl font-bold">{stats.upcomingProjects}</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">Completed Projects:</span>
            <span className="text-xl font-bold">{stats.completedProjects}</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">Total Projects:</span>
            <span className="text-xl font-bold">{stats.totalProjects}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
