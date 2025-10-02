import StatsTicker from "@/components/ui/stats-ticker"
import FeedbackButton from "@/components/ui/feedback-button"
import ProjectSlider from "@/components/ui/project-slider"
import Link from "next/link"

export default function HomePage() {
  const activeProjects = [
    {
      id: "website",
      title: "GUF Website Development",
      description:
        "Building the official GenZ United Foundation platform to enable transparent governance, community voting, and project tracking. This digital infrastructure will serve as the foundation for all our democratic processes.",
      image: "/diverse-kenyan-youth-group-working-together-on-com.jpg",
      status: "In Progress",
      beneficiaries: 50000,
      progress: 45,
    },
  ]

  const featuredProposals = [
    {
      id: "hospital",
      title: "The GenZ Hospital",
      description:
        "Establish a 50-bed community hospital providing affordable healthcare to underserved communities. The facility will include maternity ward, emergency services, and outpatient clinics with subsidized rates for low-income families. Location to be determined after community consultations.",
      image: "/modern-hospital-kenya.jpg",
      votes: 2847,
      daysLeft: 12,
    },
    {
      id: "borehole",
      title: "Turkana Water Borehole Project",
      description:
        "Bring clean water to 5,000+ residents in Turkana County. This project will drill a 150-meter borehole and install solar-powered pumps to provide sustainable water access to remote communities.",
      image: "/water-borehole-in-turkana-kenya.jpg",
      votes: 1247,
      daysLeft: 5,
    },
    {
      id: "tech-hub",
      title: "Nairobi Youth Tech Hub",
      description:
        "Create a technology and innovation center in Nairobi providing free coding bootcamps, digital skills training, and entrepreneurship mentorship to 500+ young Kenyans annually.",
      image: "/youth-coding-bootcamp-kenya.jpg",
      votes: 1856,
      daysLeft: 8,
    },
    {
      id: "school-library",
      title: "Rural School Library Initiative",
      description:
        "Build and stock libraries in 10 rural primary schools across Kenya, providing access to 5,000+ books and learning materials for students in underserved areas.",
      image: "/school-library-kenya.jpg",
      votes: 1432,
      daysLeft: 15,
    },
    {
      id: "women-empowerment",
      title: "Women Entrepreneurs Fund",
      description:
        "Establish a micro-loan program providing seed capital and business training to 200 women entrepreneurs in informal settlements, fostering economic independence and community development.",
      image: "/women-entrepreneurs-kenya.jpg",
      votes: 1678,
      daysLeft: 10,
    },
    {
      id: "sanitation",
      title: "Community Sanitation Project",
      description:
        "Install modern sanitation facilities in 5 informal settlements, improving hygiene and health outcomes for 10,000+ residents through proper waste management and clean toilets.",
      image: "/sanitation-project-kenya.jpg",
      votes: 1123,
      daysLeft: 18,
    },
  ]

  return (
    <>
      <StatsTicker />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary/80">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[url('/kenyan-youth-community-working-together.jpg')] bg-cover bg-center"></div>
          </div>
          {/* Kenyan Flag Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="h-1/3 bg-[#000000]"></div>
            <div className="h-1/3 bg-[#FF0000]"></div>
            <div className="h-1/3 bg-[#008000]"></div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            The GenZ United Foundation: By the Youth, For the Nation
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Building a transparent, democratic Kenya through community-led projects in health, education, water, and
            empowerment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/join"
              className="bg-secondary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-secondary/90 transition-all shadow-lg"
            >
              Join the Movement
            </Link>
            <Link
              href="/governance"
              className="bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/90 transition-all shadow-lg"
            >
              View Proposals
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-4">Our Four Pillars</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Building a better Kenya through focused action in four critical areas that matter most to our communities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 1 - Health */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all border-t-4 border-secondary">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Afya Yetu</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                Healthcare for All - Building clinics, mobile health units, and ensuring every Kenyan has access to
                quality medical care.
              </p>
            </div>

            {/* Pillar 2 - Education */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all border-t-4 border-secondary">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Elimu Yetu</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                Education for All - Scholarships, school infrastructure, libraries, and tech training to empower the
                next generation.
              </p>
            </div>

            {/* Pillar 3 - Water */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all border-t-4 border-secondary">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Maji na Usafi</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                Water & Sanitation - Drilling boreholes, building sanitation facilities, and ensuring clean water for
                all communities.
              </p>
            </div>

            {/* Pillar 4 - Empowerment */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all border-t-4 border-secondary">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 text-center">Uwezo Wetu</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                Youth Empowerment - Job creation, entrepreneurship support, skills training, and economic opportunities
                for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Projects Slider */}
            <ProjectSlider title="Active Projects" projects={activeProjects} type="active" />

            {/* Featured Proposals Slider */}
            <ProjectSlider title="Featured Proposals" projects={featuredProposals} type="proposal" />
          </div>
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Voice Matters</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of Kenyans shaping the future of our communities through democratic participation.
          </p>
          <Link
            href="/governance"
            className="inline-block bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/90 transition-all shadow-lg"
          >
            View All Proposals
          </Link>
        </div>
      </section>

      <FeedbackButton />
    </>
  )
}
