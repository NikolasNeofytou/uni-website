'use client'

import React from 'react'
import { MapPin, Users, Navigation, Clock } from 'lucide-react'
import { getPopularRooms, getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'
import Link from 'next/link'

export default function PopularDestinations() {
  const popularRooms = getPopularRooms()

  const roomCategories = [
    {
      type: 'lecture_hall',
      label: 'Lecture Halls',
      description: 'Large capacity amphitheaters',
      abbreviation: 'LH',
      bgColor: 'bg-blue-100',
      hoverBgColor: 'group-hover:bg-blue-200',
      iconColor: 'bg-blue-600'
    },
    {
      type: 'lab',
      label: 'Laboratories',
      description: 'Hands-on learning spaces',
      abbreviation: 'LAB',
      bgColor: 'bg-orange-100',
      hoverBgColor: 'group-hover:bg-orange-200',
      iconColor: 'bg-orange-600'
    },
    {
      type: 'office',
      label: 'Faculty Offices',
      description: 'Professor consultation hours',
      abbreviation: 'OFF',
      bgColor: 'bg-gray-100',
      hoverBgColor: 'group-hover:bg-gray-200',
      iconColor: 'bg-gray-600'
    },
    {
      type: 'study_room',
      label: 'Study Rooms',
      description: 'Quiet collaborative spaces',
      abbreviation: 'STU',
      bgColor: 'bg-indigo-100',
      hoverBgColor: 'group-hover:bg-indigo-200',
      iconColor: 'bg-indigo-600'
    }
  ]

  return (
    <section 
      className="bg-gray-50 py-12 sm:py-16"
      aria-labelledby="popular-destinations-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 
            id="popular-destinations-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
          >
            Popular Destinations
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Quick access to the most frequently visited rooms and facilities on campus
          </p>
        </div>

        {/* Popular Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          {popularRooms.map((room, index) => (
            <article
              key={room.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl focus-within:shadow-xl transition-all duration-200 group"
              role="region"
              aria-labelledby={`popular-room-${room.id}-title`}
            >
              {/* Room Image Placeholder */}
              <div className="h-40 sm:h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative">
                <div className="absolute inset-0 bg-black bg-opacity-20" aria-hidden="true" />
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                  <span 
                    className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getRoomTypeColor(room.type)}`}
                    aria-label={`Room type: ${getRoomTypeLabel(room.type)}`}
                  >
                    {getRoomTypeLabel(room.type)}
                  </span>
                </div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                  <h3 
                    id={`popular-room-${room.id}-title`}
                    className="text-lg sm:text-xl font-bold"
                  >
                    {room.number}
                  </h3>
                  <p className="text-primary-100 text-sm">{room.building.abbreviation}</p>
                </div>
                <div 
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-white bg-opacity-20 rounded-full p-2"
                  aria-hidden="true"
                >
                  <Navigation className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
              </div>

              {/* Room Info */}
              <div className="p-4 sm:p-6">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors">
                  {room.name}
                </h4>
                
                <div className="space-y-2 mb-4" role="list" aria-label="Room details">
                  {/* Location */}
                  <div className="flex items-center space-x-2 text-sm text-gray-600" role="listitem">
                    <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    <span className="truncate">{room.building.name} - Floor {room.floor}</span>
                  </div>
                  
                  {/* Capacity */}
                  <div className="flex items-center space-x-2 text-sm text-gray-600" role="listitem">
                    <Users className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    <span>Capacity: {room.capacity}</span>
                  </div>
                  
                  {/* Availability Status */}
                  <div className="flex items-center space-x-2 text-sm text-green-600" role="listitem">
                    <Clock className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    <span>Available Now</span>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
                  {room.description}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col xs:flex-row space-y-2 xs:space-y-0 xs:space-x-2">
                  <Link
                    href={`/room-finder/room/${room.id}`}
                    className="flex-1 bg-primary-600 text-white text-center py-2 px-4 rounded-lg hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 text-sm font-medium focus-ring touch-target"
                    aria-describedby={`view-details-${room.id}-desc`}
                  >
                    View Details
                  </Link>
                  <div id={`view-details-${room.id}-desc`} className="sr-only">
                    View detailed information about {room.name}
                  </div>
                  
                  <Link
                    href={`/room-finder/directions/${room.id}`}
                    className="flex-1 bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-lg hover:bg-gray-200 focus:bg-gray-200 transition-all duration-200 text-sm font-medium focus-ring touch-target"
                    aria-describedby={`directions-${room.id}-desc`}
                  >
                    Get Directions
                  </Link>
                  <div id={`directions-${room.id}-desc`} className="sr-only">
                    Get directions to {room.name}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quick Access Categories */}
        <nav aria-label="Room categories">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 text-center">
            Browse by Category
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {roomCategories.map((category, index) => (
              <Link
                key={category.type}
                href={`/room-finder/search?type=${category.type}`}
                className="bg-white rounded-xl p-4 sm:p-6 text-center hover:shadow-lg focus:shadow-lg transition-all duration-200 group focus-ring"
                aria-describedby={`category-${category.type}-desc`}
              >
                <div className={`${category.bgColor} rounded-full p-3 sm:p-4 w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 ${category.hoverBgColor} transition-colors`}>
                  <div className={`w-full h-full ${category.iconColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <span className="text-white font-bold text-xs sm:text-sm" aria-hidden="true">
                      {category.abbreviation}
                    </span>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base group-hover:text-primary-700 transition-colors">
                  {category.label}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {category.description}
                </p>
                <div id={`category-${category.type}-desc`} className="sr-only">
                  Browse all {category.label.toLowerCase()} on campus
                </div>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </section>
  )
}