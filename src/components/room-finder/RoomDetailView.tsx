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
      <nav className="bg-white border-b py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/room-finder" className="text-gray-500 hover:text-gray-700">Room Finder</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{room.number}</span>
          </div>
        </div>
      </nav>

      {/* Room Header */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <Link
                  href="/room-finder"
                  className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Room Finder</span>
                </Link>
              </div>
              
              <div className="flex items-center space-x-3 mb-4">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
                  {room.number}
                </h1>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${getRoomTypeColor(room.type)}`}>
                  {getRoomTypeLabel(room.type)}
                </span>
              </div>
              
              <h2 className="text-xl text-gray-600 mb-4">{room.name}</h2>
              
              <div className="flex items-center space-x-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>{room.building.name} - Floor {room.floor}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Capacity: {room.capacity}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2 ml-6">
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg">
                <Bookmark className="h-5 w-5" />
              </button>
              <Link
                href={`/room-finder/directions/${room.id}`}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors inline-flex items-center space-x-2"
              >
                <Navigation className="h-5 w-5" />
                <span>Get Directions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Room Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Room Image Placeholder */}
              <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl h-64 relative overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-20" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm opacity-90">360° Virtual Tour Available</p>
                </div>
                <div className="absolute top-4 right-4">
                  <button className="bg-white bg-opacity-20 text-white p-2 rounded-lg hover:bg-opacity-30 transition-colors">
                    <ExternalLink className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Room Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {room.description}
                </p>
              </div>

              {/* Equipment & Features */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Equipment & Features</h3>
                
                {room.equipment.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {room.equipment.map(equipment => (
                      <div key={equipment.id} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                        <div className="bg-primary-100 p-2 rounded-lg">
                          <Wifi className="h-5 w-5 text-primary-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{equipment.name}</h4>
                          <p className="text-sm text-gray-600">{equipment.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No special equipment listed for this room.</p>
                )}

                {/* Accessibility Features */}
                {room.accessibility.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Accessibility Features</h4>
                    <div className="space-y-2">
                      {room.accessibility.map(feature => (
                        <div key={feature.id} className="flex items-center space-x-3">
                          <Accessibility className="h-5 w-5 text-blue-600" />
                          <div>
                            <span className="font-medium text-gray-900">{feature.name}</span>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Current Schedule */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Current Schedule</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Available Now</p>
                        <p className="text-sm text-green-700">Next booking: 14:00 - 16:00</p>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                      Free
                    </span>
                  </div>
                  
                  <div className="text-center py-4">
                    <Link
                      href={`/room-finder/schedule/${room.id}`}
                      className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center space-x-2"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>View Full Schedule</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Building</span>
                    <span className="font-medium">{room.building.abbreviation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Floor</span>
                    <span className="font-medium">{room.floor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Capacity</span>
                    <span className="font-medium">{room.capacity} people</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type</span>
                    <span className="font-medium">{getRoomTypeLabel(room.type)}</span>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              {room.responsiblePerson && (
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-gray-900">{room.responsiblePerson.name}</p>
                      <p className="text-sm text-gray-600">Responsible Person</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <a 
                          href={`mailto:${room.responsiblePerson.email}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          {room.responsiblePerson.email}
                        </a>
                      </div>
                      
                      {room.responsiblePerson.phone && (
                        <div className="flex items-center space-x-2 text-sm">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <a 
                            href={`tel:${room.responsiblePerson.phone}`}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            {room.responsiblePerson.phone}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Building Info */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Building Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">{room.building.name}</p>
                    <p className="text-sm text-gray-600">{room.building.address}</p>
                  </div>
                  
                  <div className="pt-3 border-t border-gray-100">
                    <Link
                      href={`/room-finder/building/${room.building.id}`}
                      className="text-primary-600 hover:text-primary-700 font-medium text-sm inline-flex items-center space-x-1"
                    >
                      <span>View Building Details</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Map Preview */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Location</h3>
                <div className="bg-gray-100 rounded-lg h-32 mb-4 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Interactive Map</p>
                  </div>
                </div>
                <Link
                  href={`/room-finder/map?room=${room.id}`}
                  className="w-full bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium block"
                >
                  Open Full Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}