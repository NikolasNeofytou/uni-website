'use client'

import React, { useState } from 'react'
import { Search, MapPin, Navigation, Clock } from 'lucide-react'
import Link from 'next/link'

export default function RoomFinderHero() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/room-finder/search?q=${encodeURIComponent(searchQuery)}`
    }
  }

  const stats = [
    {
      icon: MapPin,
      value: '4',
      label: 'Buildings',
      description: 'Campus buildings available'
    },
    {
      icon: Navigation,
      value: '150+',
      label: 'Rooms',
      description: 'Rooms and facilities'
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Access',
      description: 'Always available information'
    },
    {
      icon: Search,
      value: 'Real-time',
      label: 'Updates',
      description: 'Live information updates'
    }
  ]

  return (
    <section 
      className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-20" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05' fill-rule='nonzero'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="text-center mb-8 sm:mb-12">
          {/* Main Heading */}
          <h1 
            id="hero-heading"
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
          >
            Find Your Way
            <span className="block text-primary-200 mt-1 sm:mt-2">Around Campus</span>
          </h1>
          
          <p className="text-lg xs:text-xl sm:text-2xl text-primary-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4 leading-relaxed">
            Navigate ECE NTUA with ease. Search for classrooms, labs, offices, and facilities 
            with interactive maps and turn-by-turn directions.
          </p>

          {/* Quick Search */}
          <form 
            onSubmit={handleQuickSearch} 
            className="max-w-2xl mx-auto mb-8 sm:mb-12 px-4"
            role="search"
            aria-label="Quick room search"
          >
            <div className="relative">
              <label htmlFor="hero-search" className="sr-only">
                Search for rooms, professors, or buildings
              </label>
              <Search 
                className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 sm:h-6 sm:w-6 pointer-events-none" 
                aria-hidden="true"
              />
              <input
                id="hero-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by room number, professor name, or building..."
                className="w-full pl-10 sm:pl-12 pr-20 sm:pr-24 py-3 sm:py-4 text-base sm:text-lg rounded-xl sm:rounded-2xl border-0 text-gray-900 placeholder-gray-500 shadow-xl focus-ring transition-all duration-200"
                autoComplete="off"
              />
              <button
                type="submit"
                className="absolute right-1 sm:right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 hover:bg-primary-700 focus:bg-primary-700 text-white px-3 sm:px-6 py-2 rounded-lg sm:rounded-xl font-medium transition-all duration-200 focus-ring text-sm sm:text-base touch-target"
                aria-describedby="search-help"
              >
                <span className="hidden xs:inline">Search</span>
                <Search className="h-4 w-4 xs:hidden" aria-hidden="true" />
              </button>
            </div>
            <div id="search-help" className="sr-only">
              Press Enter or click Search to find rooms and facilities
            </div>
          </form>

          {/* Quick Access Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 max-w-4xl mx-auto mb-8 sm:mb-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group"
                role="group"
                aria-label={`${stat.value} ${stat.label}`}
              >
                <div className="bg-white bg-opacity-20 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 mb-2 sm:mb-3 group-hover:bg-opacity-30 transition-all duration-200">
                  <stat.icon 
                    className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 mx-auto text-primary-200" 
                    aria-hidden="true"
                  />
                </div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs sm:text-sm text-primary-200">{stat.label}</div>
                <div className="sr-only">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Buttons */}
        <nav aria-label="Quick navigation">
          <div className="flex flex-col xs:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
            <Link
              href="/room-finder/buildings"
              className="bg-white text-primary-600 px-4 sm:px-6 py-3 rounded-xl font-medium hover:bg-gray-100 focus:bg-gray-100 transition-all duration-200 inline-flex items-center justify-center space-x-2 focus-ring touch-target group"
              aria-describedby="browse-buildings-desc"
            >
              <MapPin className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span>Browse Buildings</span>
            </Link>
            <div id="browse-buildings-desc" className="sr-only">
              View all campus buildings and their facilities
            </div>
            
            <Link
              href="/room-finder/map"
              className="bg-primary-500 bg-opacity-50 text-white border border-white border-opacity-30 px-4 sm:px-6 py-3 rounded-xl font-medium hover:bg-opacity-70 focus:bg-opacity-70 transition-all duration-200 inline-flex items-center justify-center space-x-2 focus-ring touch-target group"
              aria-describedby="interactive-map-desc"
            >
              <Navigation className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span>Interactive Map</span>
            </Link>
            <div id="interactive-map-desc" className="sr-only">
              View campus map with room locations and directions
            </div>
            
            <Link
              href="/room-finder/popular"
              className="bg-primary-500 bg-opacity-50 text-white border border-white border-opacity-30 px-4 sm:px-6 py-3 rounded-xl font-medium hover:bg-opacity-70 focus:bg-opacity-70 transition-all duration-200 inline-flex items-center justify-center space-x-2 focus-ring touch-target group"
              aria-describedby="popular-destinations-desc"
            >
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span className="hidden xs:inline">Popular Destinations</span>
              <span className="xs:hidden">Popular</span>
            </Link>
            <div id="popular-destinations-desc" className="sr-only">
              View most frequently searched rooms and facilities
            </div>
          </div>
        </nav>
      </div>
    </section>
  )
}
