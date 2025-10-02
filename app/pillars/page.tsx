import Link from "next/link"
import FeedbackButton from "@/components/ui/feedback-button"

export default function PillarsPage() {
  const pillars = [
    {
      id: "afya-yetu",
      title: "Afya Yetu – Our Health",
      subtitle: "Building healthier communities across Kenya",
      icon: (
        <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      upcoming: ["Gen Z Community Hospital (Phase 1: Land Acquisition - Ksh 50M)"],
      potentials: [
        "Mobile medical camps in rural areas",
        "Mental health awareness programs",
        "Maternal health clinics",
      ],
    },
    {
      id: "elimu-yetu",
      title: "Elimu Yetu – Our Education",
      subtitle: "Empowering minds, building futures",
      icon: (
        <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
      upcoming: [],
      potentials: [
        "School construction in underserved areas",
        "Scholarship programs for bright students",
        "Digital learning centers",
        "Teacher training workshops",
      ],
    },
    {
      id: "maji-na-usafi",
      title: "Maji na Usafi – Water & Sanitation",
      subtitle: "Clean water, healthy communities",
      icon: (
        <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
          />
        </svg>
      ),
      upcoming: [],
      potentials: [
        "Borehole drilling in arid regions",
        "Rainwater harvesting systems",
        "Sanitation facilities in schools",
        "Water purification projects",
      ],
    },
    {
      id: "uwezo-wetu",
      title: "Uwezo Wetu – Empowerment & Innovation",
      subtitle: "Unlocking potential, driving progress",
      icon: (
        <svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      upcoming: [],
      potentials: [
        "Coding bootcamps for youth",
        "Entrepreneurship training programs",
        "Innovation hubs and maker spaces",
        "Skills development workshops",
      ],
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Four Pillars</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Building a better Kenya through focused action in health, education, water, and empowerment.
          </p>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="bg-card rounded-lg shadow-lg overflow-hidden border border-border">
                <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{pillar.title}</h2>
                      <p className="text-white/90 text-sm">{pillar.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Upcoming Projects */}
                  {pillar.upcoming.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Upcoming Projects
                      </h3>
                      <ul className="space-y-2">
                        {pillar.upcoming.map((project, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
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
                            <span>{project}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Potential Projects */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
                      <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path
                          fillRule="evenodd"
                          d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Potential Projects
                    </h3>
                    <ul className="space-y-2">
                      {pillar.potentials.map((project, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-muted-foreground">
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
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href="/governance"
                    className="block w-full bg-secondary text-white text-center py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
                  >
                    Propose an Idea
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a Project Idea?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Your voice matters! Submit your project proposal and let the community vote on what matters most.
          </p>
          <Link
            href="/governance"
            className="inline-block bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/90 transition-all shadow-lg"
          >
            Submit a Proposal
          </Link>
        </div>
      </section>

      <FeedbackButton />
    </>
  )
}
