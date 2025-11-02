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

  return (
    <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05' fill-rule='nonzero'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Find Your Way
            <span className="block text-primary-200">Around Campus</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Navigate ECE NTUA with ease. Search for classrooms, labs, offices, and facilities 
            with interactive maps and turn-by-turn directions.
          </p>

          {/* Quick Search */}
          <form onSubmit={handleQuickSearch} className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by room number, professor name, or building..."
                className="w-full pl-12 pr-4 py-4 text-lg rounded-2xl border-0 text-gray-900 placeholder-gray-500 shadow-xl focus:ring-4 focus:ring-primary-300 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-xl font-medium transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Access Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-3">
                <MapPin className="h-8 w-8 mx-auto text-primary-200" />
              </div>
              <div className="text-2xl font-bold text-white">4</div>
              <div className="text-sm text-primary-200">Buildings</div>
            </div>
            
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-3">
                <Navigation className="h-8 w-8 mx-auto text-primary-200" />
              </div>
              <div className="text-2xl font-bold text-white">150+</div>
              <div className="text-sm text-primary-200">Rooms</div>
            </div>
            
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-3">
                <Clock className="h-8 w-8 mx-auto text-primary-200" />
              </div>
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm text-primary-200">Access</div>
            </div>
            
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-3">
                <Search className="h-8 w-8 mx-auto text-primary-200" />
              </div>
              <div className="text-2xl font-bold text-white">Real-time</div>
              <div className="text-sm text-primary-200">Updates</div>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/room-finder/buildings"
            className="bg-white text-primary-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
          >
            <MapPin className="h-5 w-5" />
            <span>Browse Buildings</span>
          </Link>
          
          <Link
            href="/room-finder/map"
            className="bg-primary-500 bg-opacity-50 text-white border border-white border-opacity-30 px-6 py-3 rounded-xl font-medium hover:bg-opacity-70 transition-colors inline-flex items-center space-x-2"
          >
            <Navigation className="h-5 w-5" />
            <span>Interactive Map</span>
          </Link>
          
          <Link
            href="/room-finder/popular"
            className="bg-primary-500 bg-opacity-50 text-white border border-white border-opacity-30 px-6 py-3 rounded-xl font-medium hover:bg-opacity-70 transition-colors inline-flex items-center space-x-2"
          >
            <Clock className="h-5 w-5" />
            <span>Popular Destinations</span>
          </Link>
        </div>
      </div>
    </section>
  )
}