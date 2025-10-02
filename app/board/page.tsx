"use client"

import { useState, useEffect } from "react"
import FeedbackButton from "@/components/ui/feedback-button"

interface Candidate {
  id: number
  name: string
  bio: string
  position: string
  votes: number
  image: string
}

export default function BoardPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPosition, setSelectedPosition] = useState("all")
  const [votedCandidates, setVotedCandidates] = useState<Set<number>>(new Set())
  const [totalVotes, setTotalVotes] = useState(8542)
  const [showNominateForm, setShowNominateForm] = useState(false)

  const positions = [
    "Chairperson",
    "Vice Chairperson",
    "Secretary",
    "Deputy Secretary",
    "Treasurer",
    "Deputy Treasurer",
    "Projects Committee Chair",
    "Outreach Chair",
    "Legal Chair",
    "At-Large Member",
  ]

  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: 1,
      name: "Jane Mwangi",
      bio: "Community organizer with 5 years experience in youth empowerment. Led 3 successful water projects in Turkana.",
      position: "Chairperson",
      votes: 1247,
      image: "/kenyan-professional-woman-portrait.jpg",
    },
    {
      id: 2,
      name: "David Omondi",
      bio: "Healthcare professional passionate about accessible medical services. Founded mobile clinic initiative.",
      position: "Chairperson",
      votes: 892,
      image: "/kenyan-professional-man-portrait.jpg",
    },
    {
      id: 3,
      name: "Sarah Wanjiru",
      bio: "Tech entrepreneur and coding bootcamp founder. Trained 200+ youth in software development.",
      position: "Vice Chairperson",
      votes: 756,
      image: "/kenyan-professional-woman-portrait-2.jpg",
    },
    {
      id: 4,
      name: "Michael Kamau",
      bio: "Financial analyst with expertise in non-profit management. CPA with 7 years experience.",
      position: "Treasurer",
      votes: 634,
      image: "/kenyan-professional-man-portrait-2.jpg",
    },
    {
      id: 5,
      name: "Grace Akinyi",
      bio: "Education advocate who established 5 community libraries. Former teacher with passion for literacy.",
      position: "Projects Committee Chair",
      votes: 521,
      image: "/kenyan-professional-woman-portrait-3.jpg",
    },
    {
      id: 6,
      name: "Peter Njoroge",
      bio: "Legal expert specializing in NGO compliance. Volunteer lawyer for community organizations.",
      position: "Legal Chair",
      votes: 489,
      image: "/kenyan-professional-man-portrait-3.jpg",
    },
  ])

  useEffect(() => {
    const voted = localStorage.getItem("guf_voted_board")
    if (voted) {
      setVotedCandidates(new Set(JSON.parse(voted)))
    }
  }, [])

  const handleVote = (candidateId: number) => {
    if (votedCandidates.has(candidateId)) return

    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          return { ...c, votes: c.votes + 1 }
        }
        return c
      }),
    )

    setTotalVotes((prev) => prev + 1)

    const newVoted = new Set(votedCandidates)
    newVoted.add(candidateId)
    setVotedCandidates(newVoted)
    localStorage.setItem("guf_voted_board", JSON.stringify(Array.from(newVoted)))
  }

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPosition = selectedPosition === "all" || candidate.position === selectedPosition
    return matchesSearch && matchesPosition
  })

  const groupedCandidates = positions.reduce(
    (acc, position) => {
      acc[position] = filteredCandidates.filter((c) => c.position === position)
      return acc
    },
    {} as Record<string, Candidate[]>,
  )

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Your GUF Board</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-6">
            Vote for the leaders who will guide our foundation. Every vote counts!
          </p>
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold">{totalVotes.toLocaleString()}</div>
              <div className="text-white/80">Total Votes Cast</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">{candidates.length}</div>
              <div className="text-white/80">Candidates</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">{positions.length}</div>
              <div className="text-white/80">Positions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-muted sticky top-16 z-40 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <svg
                className="w-5 h-5 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <select
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              <option value="all">All Positions</option>
              {positions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowNominateForm(true)}
              className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors whitespace-nowrap"
            >
              Nominate Candidate
            </button>
          </div>
        </div>
      </section>

      {/* Candidates by Position */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {positions.map((position) => {
            const positionCandidates = groupedCandidates[position]
            if (positionCandidates.length === 0) return null

            return (
              <div key={position} className="mb-16">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">{position}</h2>
                <p className="text-muted-foreground mb-6">
                  {positionCandidates.length} candidate{positionCandidates.length !== 1 ? "s" : ""}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {positionCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="bg-card rounded-lg shadow-md border border-border overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <img
                        src={candidate.image || "/placeholder.svg"}
                        alt={candidate.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-primary mb-2">{candidate.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{candidate.bio}</p>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                            </svg>
                            <span className="font-semibold text-primary">{candidate.votes.toLocaleString()} votes</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleVote(candidate.id)}
                          disabled={votedCandidates.has(candidate.id)}
                          className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
                        >
                          {votedCandidates.has(candidate.id) ? "Voted" : "Vote"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Nominate Form Modal */}
      {showNominateForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 my-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Nominate a Candidate</h2>
              <button onClick={() => setShowNominateForm(false)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Candidate's full name"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="candidate@example.com"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                <select className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                  <option>Select a position</option>
                  {positions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea
                  rows={4}
                  placeholder="Brief biography and qualifications..."
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                Submit Nomination
              </button>
            </form>
          </div>
        </div>
      )}

      <FeedbackButton />
    </>
  )
}
