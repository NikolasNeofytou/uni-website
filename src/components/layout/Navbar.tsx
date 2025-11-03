'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Search, Calendar, BookOpen, MapPin, Users, Home, Keyboard, HelpCircle } from 'lucide-react'
import { useKeyboardShortcuts } from '@/components/providers/KeyboardShortcutsProvider'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { showHelp, enabled } = useKeyboardShortcuts()

  const navigationItems = [
    { name: 'Home', href: '/', icon: Home, shortcut: 'H' },
    { name: 'Academics', href: '/academics', icon: BookOpen, shortcut: 'A' },
    { name: 'Events', href: '/events', icon: Calendar, shortcut: 'E' },
    { name: 'Facilities', href: '/facilities', icon: MapPin, shortcut: 'F' },
    { name: 'Student Portal', href: '/student-portal', icon: Users, shortcut: 'S' },
    { name: 'Room Finder', href: '/room-finder', icon: Search, shortcut: 'R' },
  ]

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center group">
              <div className="relative h-10 w-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center overflow-hidden border border-emerald-500/30">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative text-white font-bold text-lg font-serif">ECE</span>
              </div>
              <div className="ml-3 hidden sm:block">
                <span className="text-xl font-bold text-slate-100">
                  ECE <span className="text-emerald-400 font-serif">NTUA</span>
                </span>
                <div className="text-xs text-slate-400 font-medium tracking-wide">
                  Electrical & Computer Engineering
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="nav-link group flex items-center space-x-2 text-slate-300 hover:text-emerald-400 text-sm font-medium relative transition-colors duration-200"
                  title={enabled ? `${item.name} - Press Alt+${item.shortcut}` : item.name}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                  {enabled && (
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                      Alt+{item.shortcut}
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full border-4 border-transparent border-b-slate-900"></div>
                    </div>
                  )}
                </Link>
              )
            })}
          </div>

          {/* Search, Keyboard Shortcuts Help, and Mobile menu button */}
          <div className="flex items-center space-x-2">
            <button className="hidden md:block p-2.5 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-500/30">
              <Search className="h-5 w-5" />
            </button>
            
            {/* Keyboard Shortcuts Help Button */}
            <button
              onClick={showHelp}
              className="hidden md:block p-2.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200 border border-transparent hover:border-emerald-500/30 group relative"
              title="Keyboard shortcuts (Alt+H, Alt+A, etc.)"
              aria-label="Show keyboard shortcuts help"
            >
              <Keyboard className="h-5 w-5" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900/95 backdrop-blur-md border-t border-slate-700/50">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center justify-between text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </div>
                {enabled && (
                  <kbd className="text-xs bg-slate-800 text-white px-2 py-1 rounded font-mono">
                    Alt+{item.shortcut}
                  </kbd>
                )}
              </Link>
            )
          })}
          <div className="pt-2 border-t border-slate-700/50 space-y-1">
            <button className="flex items-center space-x-3 w-full text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200">
              <Search className="h-5 w-5" />
              <span>Search</span>
            </button>
            <button 
              onClick={() => {
                showHelp()
                setIsOpen(false)
              }}
              className="flex items-center space-x-3 w-full text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
            >
              <HelpCircle className="h-5 w-5" />
              <span>Keyboard Shortcuts</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
