"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import ConstructionBanner from "@/components/ui/construction-banner"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/pillars", label: "Pillars" },
    { href: "/transparency", label: "Transparency" },
    { href: "/governance", label: "Governance" },
    { href: "/board", label: "Board" },
    { href: "/impact", label: "Impact" },
    { href: "/join", label: "Join" },
  ]

  return (
    <>
      <ConstructionBanner />

      <header className="sticky top-0 z-50 bg-[#F5F5DC] shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/genzlogo-transparent.jpg"
                alt="The GenZ United Foundation Logo"
                className="h-14 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-secondary ${
                    pathname === link.href ? "text-secondary" : "text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* VOTE Button */}
            <div className="flex items-center gap-4">
              <Link
                href="/board"
                className="bg-accent text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-accent/90 transition-all animate-pulse-glow"
              >
                VOTE FOR BOARD MEMBERS
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-primary p-2"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12M6 12h12"
                    />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-[#F5F5DC] border-t border-primary/10">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-sm font-medium py-2 transition-colors ${
                    pathname === link.href ? "text-secondary" : "text-primary hover:text-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
