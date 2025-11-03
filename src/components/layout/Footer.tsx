import React from 'react'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Admissions', href: '/admissions' },
    { name: 'Academic Calendar', href: '/calendar' },
    { name: 'Library', href: '/library' },
    { name: 'Financial Aid', href: '/financial-aid' },
    { name: 'Campus Map', href: '/map' },
    { name: 'Directory', href: '/directory' },
  ]

  const academicLinks = [
    { name: 'Undergraduate Programs', href: '/academics/undergraduate' },
    { name: 'Graduate Programs', href: '/academics/graduate' },
    { name: 'Online Courses', href: '/academics/online' },
    { name: 'Research Centers', href: '/research' },
    { name: 'Faculty Directory', href: '/faculty' },
    { name: 'Academic Resources', href: '/resources' },
  ]

  const studentLinks = [
    { name: 'Student Portal', href: '/student-hub' },
    { name: 'Registration', href: '/registration' },
    { name: 'Grades', href: '/grades' },
    { name: 'Housing', href: '/housing' },
    { name: 'Dining Services', href: '/dining' },
    { name: 'Student Support', href: '/support' },
  ]

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* University Info */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">U</span>
              </div>
              <span className="ml-3 text-xl font-bold">University</span>
            </div>
            <p className="text-neutral-300 mb-4">
              Excellence in education, research, and innovation. Preparing students for tomorrow's challenges.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-neutral-300">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">123 University Ave, City, State 12345</span>
              </div>
              <div className="flex items-center text-neutral-300">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-neutral-300">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">info@university.edu</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Academics</h3>
            <ul className="space-y-2">
              {academicLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Student Services</h3>
            <ul className="space-y-2">
              {studentLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="border-t border-neutral-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <ExternalLink className="h-6 w-6" />
              </a>
            </div>
            <div className="text-neutral-400 text-sm">
              © {currentYear} University. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
