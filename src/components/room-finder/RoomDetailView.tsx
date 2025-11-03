'use client'

import React from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, MapPin, Users, Wifi, Accessibility, Phone, Mail, 
  Calendar, Clock, Navigation, Share2, Bookmark, ExternalLink 
} from 'lucide-react'
import { Room } from '@/types/room'
import { getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'

interface RoomDetailViewProps {
  room: Room
}

export default function RoomDetailView({ room }: RoomDetailViewProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <nav 
        className="bg-white border-b py-3 sm:py-4"
        aria-label="Breadcrumb navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link 
                href="/" 
                className="text-gray-500 hover:text-gray-700 focus:text-gray-700 transition-colors focus-ring rounded"
                aria-label="Go to homepage"
              >
                Home
              </Link>
            </li>
            <li>
              <span className="text-gray-400" aria-hidden="true">/</span>
            </li>
            <li>
              <Link 
                href="/room-finder" 
                className="text-gray-500 hover:text-gray-700 focus:text-gray-700 transition-colors focus-ring rounded"
                aria-label="Go to room finder"
              >
                Room Finder
              </Link>
            </li>
            <li>
              <span className="text-gray-400" aria-hidden="true">/</span>
            </li>
            <li>
              <span className="text-gray-900" aria-current="page">{room.number}</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Room Header */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-4 mb-4">
                <Link
                  href="/room-finder"
                  className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 focus:text-primary-700 transition-colors focus-ring rounded"
                  aria-label="Go back to room finder"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden xs:inline">Back to Room Finder</span>
                  <span className="xs:hidden">Back</span>
                </Link>
              </div>
              
              <div className="flex flex-col xs:flex-row xs:items-center gap-3 xs:gap-4 mb-4">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                  {room.number}
                </h1>
                <span 
                  className={`px-3 py-1 rounded-lg text-sm font-medium ${getRoomTypeColor(room.type)} inline-block`}
                  aria-label={`Room type: ${getRoomTypeLabel(room.type)}`}
                >
                  {getRoomTypeLabel(room.type)}
                </span>
              </div>
              
              <h2 className="text-lg sm:text-xl text-gray-600 mb-4">{room.name}</h2>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{room.building.name} - Floor {room.floor}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span>Capacity: {room.capacity}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col xs:flex-row gap-2 lg:ml-6 lg:flex-shrink-0">
              <div className="flex space-x-2">
                <button 
                  className="p-2 text-gray-400 hover:text-gray-600 focus:text-gray-600 border border-gray-300 rounded-lg transition-colors focus-ring touch-target"
                  aria-label="Share this room"
                  title="Share room"
                >
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </button>
                <button 
                  className="p-2 text-gray-400 hover:text-gray-600 focus:text-gray-600 border border-gray-300 rounded-lg transition-colors focus-ring touch-target"
                  aria-label="Bookmark this room"
                  title="Bookmark room"
                >
                  <Bookmark className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <Link
                href={`/room-finder/directions/${room.id}`}
                className="bg-primary-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 inline-flex items-center justify-center space-x-2 focus-ring touch-target"
                aria-describedby="directions-desc"
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
                <span className="hidden xs:inline">Get Directions</span>
                <span className="xs:hidden">Directions</span>
              </Link>
              <div id="directions-desc" className="sr-only">
                Get step-by-step directions to {room.name}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Content */}
      <section className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              {/* Room Image Placeholder */}
              <div 
                className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl h-48 sm:h-64 relative overflow-hidden group"
                role="img"
                aria-label={`Photo of ${room.name}`}
              >
                <div className="absolute inset-0 bg-black bg-opacity-20" aria-hidden="true" />
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                  <p className="text-sm opacity-90">360° Virtual Tour Available</p>
                </div>
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                  <button 
                    className="bg-white bg-opacity-20 text-white p-2 rounded-lg hover:bg-opacity-30 focus:bg-opacity-30 transition-colors focus-ring touch-target group-hover:scale-110 transition-transform"
                    aria-label="Open virtual tour of room"
                    title="Virtual Tour"
                  >
                    <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <article className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Room Description</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {room.description}
                </p>
              </article>

              {/* Equipment & Features */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">Equipment & Features</h3>
                
                {room.equipment.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                    {room.equipment.map(equipment => (
                      <div 
                        key={equipment.id} 
                        className="flex items-start space-x-3 p-3 sm:p-4 bg-gray-50 rounded-lg"
                        role="listitem"
                      >
                        <div className="bg-primary-100 p-2 rounded-lg flex-shrink-0">
                          <Wifi className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm sm:text-base">{equipment.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{equipment.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic text-sm sm:text-base mb-4 sm:mb-6">
                    No special equipment listed for this room.
                  </p>
                )}

                {/* Accessibility Features */}
                {room.accessibility.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3 text-sm sm:text-base">Accessibility Features</h4>
                    <div className="space-y-2 sm:space-y-3" role="list" aria-label="Accessibility features">
                      {room.accessibility.map(feature => (
                        <div key={feature.id} className="flex items-start space-x-3" role="listitem">
                          <Accessibility className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="min-w-0">
                            <span className="font-medium text-gray-900 text-sm sm:text-base">{feature.name}</span>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Current Schedule */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Current Schedule</h3>
                <div className="space-y-3">
                  <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-medium text-green-900 text-sm sm:text-base">Available Now</p>
                        <p className="text-xs sm:text-sm text-green-700">Next booking: 14:00 - 16:00</p>
                      </div>
                    </div>
                    <span 
                      className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium self-start xs:self-center"
                      aria-label="Room status: Free"
                    >
                      Free
                    </span>
                  </div>
                  
                  <div className="text-center py-4">
                    <Link
                      href={`/room-finder/schedule/${room.id}`}
                      className="text-primary-600 hover:text-primary-700 focus:text-primary-700 font-medium inline-flex items-center space-x-2 transition-colors focus-ring rounded"
                      aria-describedby="full-schedule-desc"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>View Full Schedule</span>
                    </Link>
                    <div id="full-schedule-desc" className="sr-only">
                      View complete daily and weekly schedule for {room.name}
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-4 sm:space-y-6" aria-label="Room information sidebar">
              {/* Quick Info */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Quick Information</h3>
                <dl className="space-y-3">
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Building</dt>
                    <dd className="font-medium text-sm sm:text-base">{room.building.abbreviation}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Floor</dt>
                    <dd className="font-medium text-sm sm:text-base">{room.floor}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Capacity</dt>
                    <dd className="font-medium text-sm sm:text-base">{room.capacity} people</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Type</dt>
                    <dd className="font-medium text-sm sm:text-base">{getRoomTypeLabel(room.type)}</dd>
                  </div>
                </dl>
              </section>

              {/* Contact Information */}
              {room.responsiblePerson && (
                <section className="bg-white rounded-xl p-4 sm:p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Contact Information</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-gray-900 text-sm sm:text-base">{room.responsiblePerson.name}</p>
                      <p className="text-xs sm:text-sm text-gray-600">Responsible Person</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-xs sm:text-sm">
                        <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                        <a 
                          href={`mailto:${room.responsiblePerson.email}`}
                          className="text-primary-600 hover:text-primary-700 focus:text-primary-700 transition-colors focus-ring rounded truncate"
                          aria-label={`Send email to ${room.responsiblePerson.name}`}
                        >
                          {room.responsiblePerson.email}
                        </a>
                      </div>
                      
                      {room.responsiblePerson.phone && (
                        <div className="flex items-center space-x-2 text-xs sm:text-sm">
                          <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                          <a 
                            href={`tel:${room.responsiblePerson.phone}`}
                            className="text-primary-600 hover:text-primary-700 focus:text-primary-700 transition-colors focus-ring rounded"
                            aria-label={`Call ${room.responsiblePerson.name}`}
                          >
                            {room.responsiblePerson.phone}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </section>
              )}

              {/* Building Info */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Building Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-sm sm:text-base">{room.building.name}</p>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{room.building.address}</p>
                  </div>
                  
                  <div className="pt-3 border-t border-gray-100">
                    <Link
                      href={`/room-finder/building/${room.building.id}`}
                      className="text-primary-600 hover:text-primary-700 focus:text-primary-700 font-medium text-xs sm:text-sm inline-flex items-center space-x-1 transition-colors focus-ring rounded"
                      aria-describedby="building-details-desc"
                    >
                      <span>View Building Details</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Link>
                    <div id="building-details-desc" className="sr-only">
                      View detailed information about {room.building.name}
                    </div>
                  </div>
                </div>
              </section>

              {/* Map Preview */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Location</h3>
                <div 
                  className="bg-gray-100 rounded-lg h-32 mb-4 flex items-center justify-center"
                  role="img"
                  aria-label={`Map preview for ${room.name}`}
                >
                  <div className="text-center text-gray-500">
                    <MapPin className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2" aria-hidden="true" />
                    <p className="text-xs sm:text-sm">Interactive Map</p>
                  </div>
                </div>
                <Link
                  href={`/room-finder/map?room=${room.id}`}
                  className="w-full bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-lg hover:bg-gray-200 focus:bg-gray-200 transition-all duration-200 text-xs sm:text-sm font-medium block focus-ring touch-target"
                  aria-describedby="full-map-desc"
                >
                  Open Full Map
                </Link>
                <div id="full-map-desc" className="sr-only">
                  Open interactive campus map showing location of {room.name}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
