'use client'

import React from 'react'
import { MapPin, Users, Navigation, Clock } from 'lucide-react'
import { getPopularRooms, getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'
import Link from 'next/link'

export default function PopularDestinations() {
  const popularRooms = getPopularRooms()

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Popular Destinations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quick access to the most frequently visited rooms and facilities on campus
          </p>
        </div>

        {/* Popular Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {popularRooms.map((room, index) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Room Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative">
                <div className="absolute inset-0 bg-black bg-opacity-20" />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoomTypeColor(room.type)}`}>
                    {getRoomTypeLabel(room.type)}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{room.number}</h3>
                  <p className="text-primary-100">{room.building.abbreviation}</p>
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-20 rounded-full p-2">
                  <Navigation className="h-5 w-5 text-white" />
                </div>
              </div>

              {/* Room Info */}
              <div className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {room.name}
                </h4>
                
                <div className="space-y-2 mb-4">
                  {/* Location */}
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{room.building.name} - Floor {room.floor}</span>
                  </div>
                  
                  {/* Capacity */}
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>Capacity: {room.capacity}</span>
                  </div>
                  
                  {/* Availability Status */}
                  <div className="flex items-center space-x-2 text-sm text-green-600">
                    <Clock className="h-4 w-4" />
                    <span>Available Now</span>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {room.description}
                </p>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Link
                    href={`/room-finder/room/${room.id}`}
                    className="flex-1 bg-primary-600 text-white text-center py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/room-finder/directions/${room.id}`}
                    className="flex-1 bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
                  >
                    Get Directions
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Access Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link
            href="/room-finder/search?type=lecture_hall"
            className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
          >
            <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
              <div className="w-full h-full bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">LH</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Lecture Halls</h3>
            <p className="text-sm text-gray-500">Large capacity amphitheaters</p>
          </Link>

          <Link
            href="/room-finder/search?type=lab"
            className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
          >
            <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
              <div className="w-full h-full bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">LAB</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Laboratories</h3>
            <p className="text-sm text-gray-500">Hands-on learning spaces</p>
          </Link>

          <Link
            href="/room-finder/search?type=office"
            className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
          >
            <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:bg-gray-200 transition-colors">
              <div className="w-full h-full bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">OFF</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Faculty Offices</h3>
            <p className="text-sm text-gray-500">Professor consultation hours</p>
          </Link>

          <Link
            href="/room-finder/search?type=study_room"
            className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
          >
            <div className="bg-indigo-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
              <div className="w-full h-full bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">STU</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Study Rooms</h3>
            <p className="text-sm text-gray-500">Quiet collaborative spaces</p>
          </Link>
        </div>
      </div>
    </section>
  )
}