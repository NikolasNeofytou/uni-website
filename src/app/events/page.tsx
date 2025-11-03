'use client'

import React, { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import EventCalendar from '@/components/events/EventCalendar'
import EventList from '@/components/events/EventList'
import EventFilters from '@/components/events/EventFilters'
import { Calendar, List, Download, Search } from 'lucide-react'

export default function EventsPage() {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              University Events
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Discover exciting events, lectures, workshops, and activities happening 
              across our campus community.
            </p>
          </div>
        </div>
      </section>

      {/* Controls and Filters */}
      <section className="py-8 bg-neutral-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-4">
              <div className="flex bg-white rounded-lg p-1 border border-gray-200">
                <button
                  onClick={() => setViewMode('calendar')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                    viewMode === 'calendar'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Calendar className="h-4 w-4" />
                  <span>Calendar</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                    viewMode === 'list'
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <List className="h-4 w-4" />
                  <span>List</span>
                </button>
              </div>

              {/* Download Academic Calendar */}
              <button className="flex items-center space-x-2 px-4 py-3 bg-accent-500 text-primary-900 font-semibold rounded-lg hover:bg-accent-400 transition-colors">
                <Download className="h-4 w-4" />
                <span>Academic Calendar</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <EventFilters
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {viewMode === 'calendar' ? (
            <EventCalendar
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
            />
          ) : (
            <EventList
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
            />
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
