"use client"

import { useState, useEffect } from "react"
import FeedbackButton from "@/components/ui/feedback-button"
import Link from "next/link"

interface Proposal {
  id: number
  title: string
  description: string
  pillar: string
  author: string
  upvotes: number
  downvotes: number
  comments: number
  date: string
}

export default function GovernancePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showProposalForm, setShowProposalForm] = useState(false)
  const [votedProposals, setVotedProposals] = useState<Set<number>>(new Set())

  const [proposals, setProposals] = useState<Proposal[]>([
    {
      id: 1,
      title: "New Borehole in Turkana County",
      description:
        "Drill a 150-meter borehole with solar-powered pumps to provide clean water to 5,000+ residents in Turkana.",
      pillar: "Water & Sanitation",
      author: "Jane Mwangi",
      upvotes: 1247,
      downvotes: 23,
      comments: 45,
      date: "2025-06-10",
    },
    {
      id: 2,
      title: "Mobile Medical Camp in Marsabit",
      description:
        "Organize a 3-day mobile medical camp providing free health screenings, vaccinations, and basic treatments.",
      pillar: "Health",
      author: "David Omondi",
      upvotes: 892,
      downvotes: 15,
      comments: 32,
      date: "2025-06-08",
    },
    {
      id: 3,
      title: "Coding Bootcamp for Youth in Kibera",
      description:
        "6-week intensive coding bootcamp teaching web development to 50 youth from Kibera informal settlement.",
      pillar: "Empowerment",
      author: "Sarah Wanjiru",
      upvotes: 756,
      downvotes: 18,
      comments: 28,
      date: "2025-06-05",
    },
  ])

  useEffect(() => {
    // Check localStorage for login status
    const loginStatus = localStorage.getItem("guf_logged_in")
    setIsLoggedIn(loginStatus === "true")

    // Load voted proposals
    const voted = localStorage.getItem("guf_voted_proposals")
    if (voted) {
      setVotedProposals(new Set(JSON.parse(voted)))
    }
  }, [])

  const handleLogin = () => {
    localStorage.setItem("guf_logged_in", "true")
    setIsLoggedIn(true)
    setShowLoginModal(false)
  }

  const handleVote = (proposalId: number, type: "up" | "down") => {
    if (!isLoggedIn) {
      setShowLoginModal(true)
      return
    }

    if (votedProposals.has(proposalId)) {
      return
    }

    setProposals((prev) =>
      prev.map((p) => {
        if (p.id === proposalId) {
          return {
            ...p,
            upvotes: type === "up" ? p.upvotes + 1 : p.upvotes,
            downvotes: type === "down" ? p.downvotes + 1 : p.downvotes,
          }
        }
        return p
      }),
    )

    const newVoted = new Set(votedProposals)
    newVoted.add(proposalId)
    setVotedProposals(newVoted)
    localStorage.setItem("guf_voted_proposals", JSON.stringify(Array.from(newVoted)))
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Governance Portal</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Your voice, your vote, your Kenya. Participate in democratic decision-making.
          </p>
        </div>
      </section>

      {/* User Profile Teaser */}
      {isLoggedIn && (
        <section className="bg-muted py-6">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    JD
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">John Doe</h3>
                    <p className="text-sm text-muted-foreground">Member since Jan 2025</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">12</div>
                    <div className="text-sm text-muted-foreground">Votes Cast</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">Ksh 240</div>
                    <div className="text-sm text-muted-foreground">Donated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">3</div>
                    <div className="text-sm text-muted-foreground">Proposals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Elections Module */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Board Elections</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Vote for the leaders who will guide GenZ United Foundation into the future.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-secondary text-white rounded-lg shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">First Board Elections - October 10, 2025</h3>
            <p className="text-lg mb-6 leading-relaxed">
              Be part of history! Cast your vote for board members across 11 positions.
            </p>
            <Link
              href="/board"
              className="inline-block bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/90 transition-all shadow-lg animate-pulse-glow"
            >
              View Candidates & Vote
            </Link>
          </div>
        </div>
      </section>

      {/* Proposals Module */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">Community Proposals</h2>
              <p className="text-lg text-muted-foreground">Vote on projects that matter to you</p>
            </div>
            <button
              onClick={() => {
                if (!isLoggedIn) {
                  setShowLoginModal(true)
                } else {
                  setShowProposalForm(true)
                }
              }}
              className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
            >
              Submit Proposal
            </button>
          </div>

          <div className="space-y-6 max-w-5xl mx-auto">
            {proposals.map((proposal) => (
              <div key={proposal.id} className="bg-white rounded-lg shadow-md border border-border overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-primary">{proposal.title}</h3>
                        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-secondary/10 text-secondary">
                          {proposal.pillar}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-3">{proposal.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>By {proposal.author}</span>
                        <span>•</span>
                        <span>{proposal.date}</span>
                        <span>•</span>
                        <span>{proposal.comments} comments</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleVote(proposal.id, "up")}
                        disabled={votedProposals.has(proposal.id)}
                        className="flex items-center gap-1 px-4 py-2 border border-border rounded-lg hover:bg-secondary/10 hover:border-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="font-semibold">{proposal.upvotes}</span>
                      </button>
                      <button
                        onClick={() => handleVote(proposal.id, "down")}
                        disabled={votedProposals.has(proposal.id)}
                        className="flex items-center gap-1 px-4 py-2 border border-border rounded-lg hover:bg-accent/10 hover:border-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="font-semibold">{proposal.downvotes}</span>
                      </button>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                      <svg
                        className="w-5 h-5 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                      <span className="font-semibold">Comment</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Login Required</h2>
              <button onClick={() => setShowLoginModal(false)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-muted-foreground mb-6">
              Please log in to vote on proposals and participate in governance.
            </p>
            <div className="space-y-4">
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <input
                type="text"
                placeholder="OTP Code"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                onClick={handleLogin}
                className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                Login with OTP
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proposal Form Modal */}
      {showProposalForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 my-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Submit a Proposal</h2>
              <button onClick={() => setShowProposalForm(false)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  placeholder="Brief, descriptive title"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pillar</label>
                <select className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                  <option>Select a pillar</option>
                  <option>Health (Afya Yetu)</option>
                  <option>Education (Elimu Yetu)</option>
                  <option>Water & Sanitation</option>
                  <option>Empowerment & Innovation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  rows={6}
                  placeholder="Detailed description of your proposal..."
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                Submit Proposal
              </button>
            </form>
          </div>
        </div>
      )}

      <FeedbackButton />
    </>
  )
}
