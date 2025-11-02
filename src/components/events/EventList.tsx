'use client'

import React, { useState } from 'react'
import { Clock, MapPin, Users, Calendar as CalendarIcon, ArrowRight, Filter } from 'lucide-react'

interface Event {
  id: number
  title: string
  date: Date
  time: string
  location: string
  category: string
  description: string
  attendees: number
  maxAttendees?: number
  organizer: string
  tags: string[]
}

interface EventListProps {
  selectedCategory: string
  searchQuery: string
}

const EventList: React.FC<EventListProps> = ({
  selectedCategory,
  searchQuery,
}) => {
  const [sortBy, setSortBy] = useState<'date' | 'popularity'>('date')
  const [showPastEvents, setShowPastEvents] = useState(false)

  // Sample events data
  const events: Event[] = [
    {
      id: 1,
      title: 'Fall Career Fair',
      date: new Date(2025, 10, 15),
      time: '10:00 AM - 4:00 PM',
      location: 'Student Union Building',
      category: 'career',
      description: 'Connect with top employers and explore career opportunities across various industries. Over 100 companies will be present, including tech giants, startups, and established corporations.',
      attendees: 245,
      maxAttendees: 500,
      organizer: 'Career Services',
      tags: ['networking', 'jobs', 'internships'],
    },
    {
      id: 2,
      title: 'Research Symposium',
      date: new Date(2025, 10, 20),
      time: '9:00 AM - 5:00 PM',
      location: 'Science Complex',
      category: 'academic',
      description: 'Annual showcase of student and faculty research projects and discoveries. Featuring presentations from all departments and poster sessions.',
      attendees: 156,
      maxAttendees: 200,
      organizer: 'Research Office',
      tags: ['research', 'presentation', 'academics'],
    },
    {
      id: 3,
      title: 'International Cultural Night',
      date: new Date(2025, 10, 25),
      time: '6:00 PM - 10:00 PM',
      location: 'Arts Center',
      category: 'cultural',
      description: 'Celebrate diversity with performances, food, and cultural exhibitions from over 30 countries represented in our student body.',
      attendees: 89,
      maxAttendees: 300,
      organizer: 'International Student Association',
      tags: ['culture', 'diversity', 'food'],
    },
    {
      id: 4,
      title: 'AI Workshop Series - Introduction to Machine Learning',
      date: new Date(2025, 11, 5),
      time: '2:00 PM - 5:00 PM',
      location: 'Computer Lab 101',
      category: 'workshop',
      description: 'Hands-on workshop covering machine learning fundamentals. Participants will work with real datasets and build their first ML models.',
      attendees: 34,
      maxAttendees: 50,
      organizer: 'Computer Science Department',
      tags: ['AI', 'machine learning', 'programming'],
    },
    {
      id: 5,
      title: 'Winter Commencement Ceremony',
      date: new Date(2025, 11, 15),
      time: '2:00 PM - 4:00 PM',
      location: 'Main Auditorium',
      category: 'ceremony',
      description: 'Celebrate the achievements of our graduating class. Join us as we honor their academic accomplishments and welcome them into our alumni network.',
      attendees: 423,
      maxAttendees: 1000,
      organizer: 'Registrar\'s Office',
      tags: ['graduation', 'ceremony', 'celebration'],
    },
    {
      id: 6,
      title: 'Startup Pitch Competition',
      date: new Date(2025, 11, 8),
      time: '1:00 PM - 6:00 PM',
      location: 'Business School Auditorium',
      category: 'career',
      description: 'Student entrepreneurs present their business ideas to a panel of investors and industry experts. Winners receive funding and mentorship opportunities.',
      attendees: 78,
      maxAttendees: 150,
      organizer: 'Entrepreneurship Center',
      tags: ['startup', 'entrepreneurship', 'competition'],
    },
  ]

  // Filter and sort events
  const filteredEvents = events
    .filter((event) => {
      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory
      const matchesSearch = 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const isPastEvent = event.date < new Date()
      const showEvent = showPastEvents || !isPastEvent
      
      return matchesCategory && matchesSearch && showEvent
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return a.date.getTime() - b.date.getTime()
      } else {
        return b.attendees - a.attendees
      }
    })

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      academic: 'bg-blue-500',
      career: 'bg-green-500',
      cultural: 'bg-purple-500',
      sports: 'bg-red-500',
      social: 'bg-pink-500',
      workshop: 'bg-orange-500',
      ceremony: 'bg-indigo-500',
    }
    return colors[category as keyof typeof colors] || 'bg-gray-500'
  }

  const getProgressPercentage = (attendees: number, maxAttendees?: number) => {
    if (!maxAttendees) return 0
    return Math.min((attendees / maxAttendees) * 100, 100)
  }

  return (
    <div className="space-y-6">
      {/* Sort and Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'popularity')}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="date">Date</option>
              <option value="popularity">Popularity</option>
            </select>
          </div>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showPastEvents}
              onChange={(e) => setShowPastEvents(e.target.checked)}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Show past events</span>
          </label>
        </div>

        <div className="text-sm text-gray-600">
          Showing {filteredEvents.length} events
        </div>
      </div>

      {/* Events List */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-12">
          <CalendarIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
          <p className="text-gray-600">
            Try adjusting your filters or search query to find more events.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-white rounded-xl shadow-lg border border-gray-200 hover:border-gray-300 transition-all duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  {/* Date Badge */}
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-lg flex flex-col items-center justify-center text-white font-semibold ${getCategoryColor(event.category)}`}>
                      <div className="text-xs uppercase">
                        {event.date.toLocaleDateString('en-US', { month: 'short' })}
                      </div>
                      <div className="text-lg leading-none">
                        {event.date.getDate()}
                      </div>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                          {event.title}
                        </h3>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        <p className="text-gray-700 leading-relaxed mb-4">
                          {event.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {event.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            Organized by <span className="font-medium">{event.organizer}</span>
                          </div>
                          
                          <button className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors">
                            View Details
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Attendance Info */}
                  <div className="flex-shrink-0 text-right">
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Users className="h-4 w-4 mr-1" />
                      <span>{event.attendees} attending</span>
                    </div>
                    
                    {event.maxAttendees && (
                      <div className="w-24">
                        <div className="text-xs text-gray-500 mb-1">
                          {event.maxAttendees - event.attendees} spots left
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${getCategoryColor(event.category)}`}
                            style={{ width: `${getProgressPercentage(event.attendees, event.maxAttendees)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EventList