'use client'

import React from 'react'
import { MapPin, Building2, Users, Navigation, ArrowRight, Phone, Mail } from 'lucide-react'
import { buildings, getRoomsByBuilding } from '@/data/rooms'
import Link from 'next/link'

export default function BuildingDirectory() {
  return (
    <section 
      className="bg-white py-12 sm:py-16"
      aria-labelledby="building-directory-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 
            id="building-directory-heading"
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
          >
            Building Directory
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Explore all ECE NTUA buildings with detailed floor plans, room listings, and facility information
          </p>
        </div>

        {/* Buildings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          {buildings.map((building) => {
            const buildingRooms = getRoomsByBuilding(building.id)
            const totalCapacity = buildingRooms.reduce((sum, room) => sum + room.capacity, 0)
            
            return (
              <article
                key={building.id}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl focus-within:shadow-xl transition-all duration-200"
                role="region"
                aria-labelledby={`building-${building.id}-title`}
              >
                {/* Building Header */}
                <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 sm:p-6">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 
                        id={`building-${building.id}-title`}
                        className="text-xl sm:text-2xl font-bold mb-2"
                      >
                        {building.abbreviation}
                      </h3>
                      <h4 className="text-base sm:text-lg text-primary-100 mb-3">
                        {building.name}
                      </h4>
                      
                      <div className="flex items-start space-x-2 text-primary-100 mb-2">
                        <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-sm leading-relaxed">{building.address}</span>
                      </div>
                      
                      <div className="flex flex-col xs:flex-row xs:items-center xs:space-x-4 space-y-1 xs:space-y-0 text-sm text-primary-200">
                        <div className="flex items-center space-x-1">
                          <Building2 className="h-4 w-4" aria-hidden="true" />
                          <span>{building.floors} floors</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" aria-hidden="true" />
                          <span>{buildingRooms.length} rooms</span>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      className="bg-white bg-opacity-20 rounded-full p-2 sm:p-3 flex-shrink-0"
                      aria-hidden="true"
                    >
                      <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                  </div>
                </header>

                {/* Building Content */}
                <div className="p-4 sm:p-6">
                  {/* Description */}
                  <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                    {building.description}
                  </p>

                  {/* Statistics */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-primary-600">{buildingRooms.length}</div>
                      <div className="text-xs sm:text-sm text-gray-500">Total Rooms</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-primary-600">{totalCapacity}</div>
                      <div className="text-xs sm:text-sm text-gray-500">Total Capacity</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg sm:text-2xl font-bold text-primary-600">{building.floors}</div>
                      <div className="text-xs sm:text-sm text-gray-500">Floors</div>
                    </div>
                  </div>

                  {/* Room Types */}
                  <div className="mb-4 sm:mb-6">
                    <h5 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">Available Facilities:</h5>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {Array.from(new Set(buildingRooms.map(room => room.type)))
                        .map(type => (
                          <span
                            key={type}
                            className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm"
                          >
                            {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        ))}
                    </div>
                  </div>

                  {/* Entrances */}
                  <div className="mb-4 sm:mb-6">
                    <h5 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">Building Entrances:</h5>
                    <div className="space-y-2">
                      {building.entrances.map(entrance => (
                        <div key={entrance.id} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-600">
                          <div 
                            className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                              entrance.type === 'main' ? 'bg-green-500' :
                              entrance.type === 'accessible' ? 'bg-blue-500' :
                              entrance.type === 'secondary' ? 'bg-blue-9500' : 'bg-red-500'
                            }`} 
                            aria-label={`${entrance.type} entrance`}
                          />
                          <div className="min-w-0">
                            <span className="font-medium">{entrance.name}</span>
                            <span className="text-gray-400 mx-1">•</span>
                            <span className="leading-relaxed">{entrance.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col xs:flex-row space-y-2 xs:space-y-0 xs:space-x-3">
                    <Link
                      href={`/room-finder/building/${building.id}`}
                      className="flex-1 bg-primary-600 text-white text-center py-3 px-4 rounded-xl hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 font-medium inline-flex items-center justify-center space-x-2 focus-ring touch-target"
                      aria-describedby={`explore-${building.id}-desc`}
                    >
                      <span>Explore Building</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <div id={`explore-${building.id}-desc`} className="sr-only">
                      View detailed information and room listings for {building.name}
                    </div>
                    
                    <Link
                      href={`/room-finder/map?building=${building.id}`}
                      className="bg-gray-100 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-200 focus:bg-gray-200 transition-all duration-200 inline-flex items-center justify-center space-x-2 focus-ring touch-target"
                      aria-describedby={`map-${building.id}-desc`}
                    >
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      <span>Map</span>
                    </Link>
                    <div id={`map-${building.id}-desc`} className="sr-only">
                      View {building.name} location on campus map
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Campus Overview */}
        <div 
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl text-white p-6 sm:p-8 text-center"
          role="region"
          aria-labelledby="campus-overview-title"
        >
          <h3 
            id="campus-overview-title"
            className="text-xl sm:text-2xl font-bold mb-4"
          >
            ECE NTUA Campus Overview
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed text-sm sm:text-base px-4">
            Located in the heart of Athens, the ECE School occupies a modern campus with 
            state-of-the-art facilities designed to support cutting-edge engineering education and research.
          </p>
          
          <div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto mb-6 sm:mb-8"
            role="group"
            aria-label="Campus statistics"
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">{buildings.length}</div>
              <div className="text-xs sm:text-sm text-gray-400">Buildings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">150+</div>
              <div className="text-xs sm:text-sm text-gray-400">Rooms</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">50+</div>
              <div className="text-xs sm:text-sm text-gray-400">Laboratories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-400">24/7</div>
              <div className="text-xs sm:text-sm text-gray-400">Access</div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border-t border-gray-700 pt-6">
            <h4 className="font-semibold mb-4 text-base sm:text-lg">Campus Information & Services</h4>
            <div className="flex flex-col lg:flex-row justify-center items-center space-y-3 lg:space-y-0 lg:space-x-8 text-xs sm:text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <a 
                  href="tel:+302107722000" 
                  className="hover:text-white focus:text-white transition-colors focus-ring rounded"
                  aria-label="Call campus phone number"
                >
                  +30 210 772 2000
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <a 
                  href="mailto:info@ece.ntua.gr" 
                  className="hover:text-white focus:text-white transition-colors focus-ring rounded"
                  aria-label="Send email to campus information"
                >
                  info@ece.ntua.gr
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <span className="text-center lg:text-left">Iroon Polytechniou 9, Zografou 15773</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

