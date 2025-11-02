import React from 'react'
import Link from 'next/link'
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react'

const UpcomingEvents = () => {
  const events = [
    {
      id: 1,
      title: 'Fall Career Fair',
      date: '2025-11-15',
      time: '10:00 AM - 4:00 PM',
      location: 'Student Union Building',
      description: 'Connect with top employers and explore career opportunities across various industries.',
      category: 'Career',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Research Symposium',
      date: '2025-11-20',
      time: '9:00 AM - 5:00 PM',
      location: 'Science Complex',
      description: 'Annual showcase of student and faculty research projects and discoveries.',
      category: 'Academic',
      color: 'bg-green-500'
    },
    {
      id: 3,
      title: 'International Cultural Night',
      date: '2025-11-25',
      time: '6:00 PM - 10:00 PM',
      location: 'Arts Center',
      description: 'Celebrate diversity with performances, food, and cultural exhibitions.',
      category: 'Cultural',
      color: 'bg-purple-500'
    },
    {
      id: 4,
      title: 'Alumni Networking Event',
      date: '2025-12-05',
      time: '5:30 PM - 8:00 PM',
      location: 'Business School',
      description: 'Network with successful alumni and learn about career pathways.',
      category: 'Networking',
      color: 'bg-orange-500'
    },
    {
      id: 5,
      title: 'Winter Commencement',
      date: '2025-12-15',
      time: '2:00 PM - 4:00 PM',
      location: 'Main Auditorium',
      description: 'Celebrate the achievements of our graduating class.',
      category: 'Ceremony',
      color: 'bg-red-500'
    }
  ]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    })
  }

  const isToday = (dateString: string) => {
    const today = new Date()
    const eventDate = new Date(dateString)
    return today.toDateString() === eventDate.toDateString()
  }

  const isUpcoming = (dateString: string) => {
    const today = new Date()
    const eventDate = new Date(dateString)
    const diffTime = eventDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays <= 7 && diffDays > 0
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
        <Link
          href="/events"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
        >
          View All Events
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <div
            key={event.id}
            className="group card-shadow bg-white rounded-lg p-6 border border-gray-100 hover:border-gray-200 transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              {/* Date Badge */}
              <div className={`flex-shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center text-white font-semibold ${event.color}`}>
                <div className="text-xs uppercase">
                  {formatDate(event.date).split(' ')[1]}
                </div>
                <div className="text-lg leading-none">
                  {formatDate(event.date).split(' ')[2]}
                </div>
              </div>

              {/* Event Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      <Link href={`/events/${event.id}`}>
                        {event.title}
                      </Link>
                    </h3>
                    
                    {/* Event Status Badges */}
                    <div className="flex items-center space-x-2 mt-1 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                        {event.category}
                      </span>
                      {isToday(event.date) && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Today
                        </span>
                      )}
                      {isUpcoming(event.date) && !isToday(event.date) && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                  {event.description}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>

              {/* Action Arrow */}
              <div className="flex-shrink-0">
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar Action */}
      <div className="mt-8 bg-accent-50 rounded-xl p-6 border border-accent-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-accent-900 mb-2">
              Never Miss an Event
            </h3>
            <p className="text-accent-700">
              Subscribe to our calendar to stay updated with all university events.
            </p>
          </div>
          <div className="flex space-x-3">
            <Link
              href="/calendar/download"
              className="inline-flex items-center px-4 py-2 bg-accent-600 text-white font-medium rounded-lg hover:bg-accent-700 transition-colors"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Download Calendar
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpcomingEvents