"use client"
import FeedbackButton from "@/components/ui/feedback-button"

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About GenZ United Foundation</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            GenZ-led, Kenyan-owned. Building a transparent, democratic future for our nation.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Born from the passion and determination of Kenyan Gen Z, the GenZ United Foundation emerged as a
                  response to the need for transparent, youth-led community development. We believe that every Kenyan,
                  regardless of age or background, deserves a voice in shaping our nation's future.
                </p>
                <p>
                  Our journey began with a simple idea: what if every Kenyan could contribute just 2 bob (Ksh 2) to
                  create meaningful change? This grassroots approach has grown into a movement that has raised over Ksh
                  1.2 million and impacted thousands of lives across Kenya.
                </p>
                <p>
                  We operate on principles of radical transparency, community ownership, and democratic leadership.
                  Every shilling is accounted for, every decision is voted on, and every project is chosen by the
                  community it serves.
                </p>
                <p>
                  Today, we're not just a foundation—we're a movement of over 20,000 Kenyans united in the belief that
                  together, we can build the Kenya we want to see. From health clinics to schools, from boreholes to
                  innovation hubs, we're turning dreams into reality, one community project at a time.
                </p>
              </div>
            </div>
            <div>
              <img
                src="/diverse-kenyan-youth-group-working-together-on-com.jpg"
                alt="GenZ United Foundation team"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">Mission & Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission Card */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Empower Kenyan youth to lead community development initiatives</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Ensure radical transparency in all financial and operational matters</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Foster democratic participation in project selection and governance</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Create sustainable impact in health, education, water, and empowerment</span>
                </li>
              </ul>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A Kenya where every community has access to quality healthcare, education, clean water, and economic
                opportunities—built by Kenyans, for Kenyans.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We envision a future where youth leadership is not just welcomed but celebrated, where transparency is
                the norm, and where every citizen has the power to shape their community's destiny through democratic
                participation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusivity Statement */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg shadow-lg p-8 md:p-12">
              <div className="flex items-start gap-4 mb-6">
                <svg className="w-12 h-12 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">GenZ-Led, Kenyan-Owned</h2>
                  <p className="text-lg leading-relaxed mb-4">
                    While we are proudly led by Gen Z, we welcome all generations, corporations, and government partners
                    who share our vision of a transparent, democratic Kenya.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Every Kenyan's voice matters. Every Kenyan's vote counts. Together, we are building the future we
                    want to see.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeedbackButton />
    </>
  )
}
