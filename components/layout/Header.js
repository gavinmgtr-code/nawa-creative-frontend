'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Team', href: '/team' },
    { name: 'Partners', href: '/partners' },
  ]

  return (
    <header className="fixed w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-sage-green rounded-full"></div>
            <span className="text-xl font-playfair font-bold text-charcoal-green-black">
              Mandala Nawa Creative
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-charcoal-green-black hover:text-sage-green transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/booking"
              className="bg-sage-green text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-300"
            >
              Booking Event
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-charcoal-green-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-charcoal-green-black hover:text-sage-green transition-colors duration-300 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/booking"
                className="bg-sage-green text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-300 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Booking Event
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}