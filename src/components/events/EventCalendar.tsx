'use client'

import React, { useState } from 'react'
import Calendar from 'react-calendar'
import { Clock, MapPin, Users, ArrowRight } from 'lucide-react'
// import 'react-calendar/dist/Calendar.css'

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
}

interface EventCalendarProps {
  selectedCategory: string
  searchQuery: string
}

const EventCalendar: React.FC<EventCalendarProps> = ({
  selectedCategory,
  searchQuery,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

  // Sample events data
  const events: Event[] = [
    {
      id: 1,
      title: 'Fall Career Fair',
      date: new Date(2025, 10, 15), // November 15, 2025
      time: '10:00 AM - 4:00 PM',
      location: 'Student Union Building',
      category: 'career',
      description: 'Connect with top employers and explore career opportunities across various industries.',
      attendees: 245,
      maxAttendees: 500,
    },
    {
      id: 2,
      title: 'Research Symposium',
      date: new Date(2025, 10, 20), // November 20, 2025
      time: '9:00 AM - 5:00 PM',
      location: 'Science Complex',
      category: 'academic',
      description: 'Annual showcase of student and faculty research projects and discoveries.',
      attendees: 156,
      maxAttendees: 200,
    },
    {
      id: 3,
      title: 'International Cultural Night',
      date: new Date(2025, 10, 25), // November 25, 2025
      time: '6:00 PM - 10:00 PM',
      location: 'Arts Center',
      category: 'cultural',
      description: 'Celebrate diversity with performances, food, and cultural exhibitions.',
      attendees: 89,
      maxAttendees: 300,
    },
    {
      id: 4,
      title: 'AI Workshop Series',
      date: new Date(2025, 11, 5), // December 5, 2025
      time: '2:00 PM - 5:00 PM',
      location: 'Computer Lab 101',
      category: 'workshop',
      description: 'Hands-on workshop covering machine learning fundamentals.',
      attendees: 34,
      maxAttendees: 50,
    },
    {
      id: 5,
      title: 'Winter Commencement',
      date: new Date(2025, 11, 15), // December 15, 2025
      time: '2:00 PM - 4:00 PM',
      location: 'Main Auditorium',
      category: 'ceremony',
      description: 'Celebrate the achievements of our graduating class.',
      attendees: 423,
      maxAttendees: 1000,
    },
  ]

  // Filter events based on category and search query
  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Get events for the selected date
  const eventsForDate = filteredEvents.filter((event) => {
    const eventDate = event.date
    const selected = selectedDate
    return (
      eventDate.getDate() === selected.getDate() &&
      eventDate.getMonth() === selected.getMonth() &&
      eventDate.getFullYear() === selected.getFullYear()
    )
  })

  // Custom tile content to show event indicators
  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view !== 'month') return null

    const dayEvents = filteredEvents.filter((event) => {
      const eventDate = event.date
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      )
    })

    if (dayEvents.length === 0) return null

    return (
      <div className="flex justify-center mt-1">
        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
      </div>
    )
  }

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Calendar */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Event Calendar</h2>
          <div className="calendar-container">
            <Calendar
              onChange={(value) => {
                if (value instanceof Date) {
                  setSelectedDate(value)
                }
              }}
              value={selectedDate}
              tileContent={tileContent}
              className="mx-auto"
            />
          </div>
        </div>
      </div>

      {/* Event Details for Selected Date */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Events for {formatDate(selectedDate)}
          </h3>

          {eventsForDate.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">📅</div>
              <p className="text-gray-600">No events scheduled for this date</p>
            </div>
          ) : (
            <div className="space-y-4">
              {eventsForDate.map((event) => (
                <div
                  key={event.id}
                  className="group border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-3 h-3 rounded-full ${getCategoryColor(event.category)} mt-2`} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {event.title}
                      </h4>
                      
                      <div className="mt-2 space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          <span>
                            {event.attendees}
                            {event.maxAttendees && ` / ${event.maxAttendees}`} attendees
                          </span>
                        </div>
                      </div>

                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                        {event.description}
                      </p>

                      <button className="mt-3 inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700">
                        View Details
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="mt-6 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
          <h4 className="font-semibold mb-4">This Month</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Total Events:</span>
              <span className="font-semibold">{filteredEvents.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Academic Events:</span>
              <span className="font-semibold">
                {filteredEvents.filter(e => e.category === 'academic').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Workshops:</span>
              <span className="font-semibold">
                {filteredEvents.filter(e => e.category === 'workshop').length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventCalendar