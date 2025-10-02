"use client"

import type React from "react"

import { useState } from "react"
import FeedbackButton from "@/components/ui/feedback-button"

export default function JoinPage() {
  const [activeTab, setActiveTab] = useState<"donate" | "volunteer" | "member">("donate")
  const [donationAmount, setDonationAmount] = useState("")
  const [customAmount, setCustomAmount] = useState("")
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time")

  const presetAmounts = [500, 1000, 2500, 5000, 10000]

  const handleDonation = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = donationAmount === "custom" ? customAmount : donationAmount
    alert(`Thank you for your ${donationType} donation of KES ${amount}! Redirecting to payment...`)
  }

  const handleVolunteer = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your interest! We'll contact you soon with volunteer opportunities.")
  }

  const handleMembership = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Welcome to GUF! Your membership application has been submitted.")
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Join the Movement</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Be part of the change. Support our mission through donations, volunteering, or membership.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 bg-white border-b border-border sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => setActiveTab("donate")}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === "donate" ? "bg-secondary text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Donate
            </button>
            <button
              onClick={() => setActiveTab("volunteer")}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === "volunteer"
                  ? "bg-secondary text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Volunteer
            </button>
            <button
              onClick={() => setActiveTab("member")}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === "member" ? "bg-secondary text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Become a Member
            </button>
          </div>
        </div>
      </section>

      {/* Donate Tab */}
      {activeTab === "donate" && (
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 text-center">Make a Donation</h2>
                <p className="text-center text-muted-foreground mb-8 leading-relaxed">
                  Your contribution directly funds projects that transform lives across Kenya.
                </p>

                <form onSubmit={handleDonation} className="space-y-6">
                  {/* Donation Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Donation Type</label>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setDonationType("one-time")}
                        className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                          donationType === "one-time"
                            ? "bg-secondary text-white"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        One-Time
                      </button>
                      <button
                        type="button"
                        onClick={() => setDonationType("monthly")}
                        className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                          donationType === "monthly"
                            ? "bg-secondary text-white"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Select Amount (KES)</label>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {presetAmounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => {
                            setDonationAmount(amount.toString())
                            setCustomAmount("")
                          }}
                          className={`py-3 rounded-lg font-semibold transition-colors ${
                            donationAmount === amount.toString()
                              ? "bg-secondary text-white"
                              : "bg-muted text-muted-foreground hover:bg-muted/80"
                          }`}
                        >
                          {amount.toLocaleString()}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDonationAmount("custom")}
                      className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                        donationAmount === "custom"
                          ? "bg-secondary text-white"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      Custom Amount
                    </button>
                    {donationAmount === "custom" && (
                      <input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="w-full mt-3 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                        required
                      />
                    )}
                  </div>

                  {/* Donor Information */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+254 700 000 000"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>

                  {/* Pillar Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Support a Specific Pillar (Optional)
                    </label>
                    <select className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                      <option value="">General Fund</option>
                      <option value="health">Afya Yetu (Health)</option>
                      <option value="education">Elimu Yetu (Education)</option>
                      <option value="water">Maji na Usafi (Water & Sanitation)</option>
                      <option value="empowerment">Uwezo Wetu (Empowerment)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={!donationAmount || (donationAmount === "custom" && !customAmount)}
                    className="w-full bg-secondary text-white py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                  >
                    Proceed to Payment
                  </button>
                </form>

                {/* Payment Methods */}
                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-center text-muted-foreground mb-4">We accept:</p>
                  <div className="flex justify-center gap-6 flex-wrap">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl font-bold text-green-600">M</span>
                      </div>
                      <p className="text-xs text-muted-foreground">M-Pesa</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl font-bold text-blue-600">💳</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Card</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl font-bold text-purple-600">🏦</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Bank Transfer</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Impact Info */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">KES 500</div>
                  <p className="text-sm text-muted-foreground">Provides clean water for 1 family for a month</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">KES 2,500</div>
                  <p className="text-sm text-muted-foreground">Funds a health checkup for 10 children</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">KES 10,000</div>
                  <p className="text-sm text-muted-foreground">Sponsors a student's education for a term</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Volunteer Tab */}
      {activeTab === "volunteer" && (
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 text-center">Volunteer With Us</h2>
                <p className="text-center text-muted-foreground mb-8 leading-relaxed">
                  Share your skills and time to make a direct impact in communities across Kenya.
                </p>

                <form onSubmit={handleVolunteer} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+254 700 000 000"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      placeholder="Your city/county"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Areas of Interest</label>
                    <div className="space-y-2">
                      {["Health", "Education", "Water & Sanitation", "Empowerment", "Technology", "Fundraising"].map(
                        (area) => (
                          <label key={area} className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 text-secondary rounded" />
                            <span className="text-sm text-gray-700">{area}</span>
                          </label>
                        ),
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Skills & Experience</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your skills, experience, and why you want to volunteer..."
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
                    <select className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary">
                      <option>Weekends only</option>
                      <option>Weekdays only</option>
                      <option>Flexible schedule</option>
                      <option>One-time events</option>
                      <option>Long-term commitment</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-secondary text-white py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors text-lg"
                  >
                    Submit Application
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Member Tab */}
      {activeTab === "member" && (
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 text-center">Become a Member</h2>
                <p className="text-center text-muted-foreground mb-8 leading-relaxed">
                  Join our community of changemakers and get voting rights, exclusive updates, and more.
                </p>

                {/* Membership Benefits */}
                <div className="bg-muted p-6 rounded-lg mb-8">
                  <h3 className="font-bold text-primary mb-4">Membership Benefits:</h3>
                  <ul className="space-y-2">
                    {[
                      "Voting rights in board elections and proposals",
                      "Exclusive access to member-only events",
                      "Monthly impact reports and updates",
                      "Priority volunteer opportunities",
                      "GUF member certificate and ID",
                      "Networking with like-minded changemakers",
                    ].map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg
                          className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form onSubmit={handleMembership} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+254 700 000 000"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">County</label>
                    <input
                      type="text"
                      placeholder="Your county"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                    <input
                      type="text"
                      placeholder="Your occupation"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Why do you want to join GUF?</label>
                    <textarea
                      rows={4}
                      placeholder="Share your motivation and what you hope to contribute..."
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                      required
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <input type="checkbox" className="w-4 h-4 text-secondary rounded mt-1" required />
                    <label className="text-sm text-gray-700">
                      I agree to the GUF Code of Conduct and commit to upholding the foundation's values
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-secondary text-white py-4 rounded-lg font-semibold hover:bg-secondary/90 transition-colors text-lg"
                  >
                    Submit Membership Application
                  </button>
                </form>

                <p className="text-xs text-center text-muted-foreground mt-6">
                  Annual membership fee: KES 1,000 (waived for students with valid ID)
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <FeedbackButton />
    </>
  )
}
