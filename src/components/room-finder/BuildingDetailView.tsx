'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  ArrowLeft, MapPin, Building2, Users, Navigation, Calendar, 
  Phone, Mail, ExternalLink, Filter, Search 
} from 'lucide-react'
import { Building, Room } from '@/types/room'
import { getRoomsByBuilding, getRoomsByFloor, getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'

interface BuildingDetailViewProps {
  building: Building
}

export default function BuildingDetailView({ building }: BuildingDetailViewProps) {
  const [selectedFloor, setSelectedFloor] = useState<number | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  
  const allRooms = getRoomsByBuilding(building.id)
  
  // Filter rooms by floor and search
  const filteredRooms = allRooms.filter(room => {
    const matchesFloor = selectedFloor === 'all' || room.floor === selectedFloor
    const matchesSearch = searchQuery === '' || 
      room.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFloor && matchesSearch
  })

  const floorOptions = Array.from(new Set(allRooms.map(room => room.floor))).sort()
  const totalCapacity = allRooms.reduce((sum, room) => sum + room.capacity, 0)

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
            <span className="text-gray-900">{building.abbreviation}</span>
          </div>
        </div>
      </nav>

      {/* Building Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center space-x-4 mb-6">
            <Link
              href="/room-finder"
              className="inline-flex items-center space-x-2 text-primary-200 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Room Finder</span>
            </Link>
          </div>
          
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-white bg-opacity-20 rounded-2xl p-4">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold mb-2">
                    {building.abbreviation}
                  </h1>
                  <h2 className="text-xl text-primary-100">
                    {building.name}
                  </h2>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-primary-200 mb-4">
                <MapPin className="h-5 w-5" />
                <span>{building.address}</span>
              </div>
              
              <p className="text-primary-100 max-w-2xl">
                {building.description}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div className="bg-white bg-opacity-20 rounded-xl p-4">
                  <div className="text-2xl font-bold">{allRooms.length}</div>
                  <div className="text-sm text-primary-200">Rooms</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-xl p-4">
                  <div className="text-2xl font-bold">{building.floors}</div>
                  <div className="text-sm text-primary-200">Floors</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-xl p-4">
                  <div className="text-2xl font-bold">{totalCapacity}</div>
                  <div className="text-sm text-primary-200">Capacity</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Building Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Building Info */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Building Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Floors</span>
                    <span className="font-medium">{building.floors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Rooms</span>
                    <span className="font-medium">{allRooms.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Capacity</span>
                    <span className="font-medium">{totalCapacity}</span>
                  </div>
                </div>
              </div>

              {/* Entrances */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Entrances</h3>
                <div className="space-y-3">
                  {building.entrances.map(entrance => (
                    <div key={entrance.id} className="border-l-4 border-primary-500 pl-3">
                      <p className="font-medium text-gray-900">{entrance.name}</p>
                      <p className="text-sm text-gray-600">{entrance.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>+30 210 772 2000</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>info@ece.ntua.gr</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Link
                    href={`/room-finder/map?building=${building.id}`}
                    className="w-full bg-primary-600 text-white text-center py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium block"
                  >
                    View on Map
                  </Link>
                  <Link
                    href={`/room-finder/directions?to=${building.id}`}
                    className="w-full bg-gray-100 text-gray-700 text-center py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium block"
                  >
                    Get Directions
                  </Link>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Search and Filter */}
              <div className="bg-white rounded-xl p-6 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Room Directory ({filteredRooms.length} rooms)
                </h3>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  {/* Search */}
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search rooms..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  
                  {/* Floor Filter */}
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <select
                      value={selectedFloor}
                      onChange={(e) => setSelectedFloor(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                      className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
                    >
                      <option value="all">All Floors</option>
                      {floorOptions.map(floor => (
                        <option key={floor} value={floor}>
                          Floor {floor}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Rooms Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredRooms.map(room => (
                  <Link
                    key={room.id}
                    href={`/room-finder/room/${room.id}`}
                    className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                  >
                    {/* Room Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">{room.number}</h4>
                        <p className="text-sm text-gray-600">{room.name}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getRoomTypeColor(room.type)}`}>
                        {getRoomTypeLabel(room.type)}
                      </span>
                    </div>

                    {/* Floor & Capacity */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Building2 className="h-4 w-4" />
                        <span>Floor {room.floor}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="h-4 w-4" />
                        <span>Capacity: {room.capacity}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                      {room.description}
                    </p>

                    {/* Features */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {room.equipment.length > 0 && (
                          <div className="w-2 h-2 bg-green-500 rounded-full" title="Has Equipment" />
                        )}
                        {room.accessibility.length > 0 && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full" title="Accessible" />
                        )}
                      </div>
                      
                      <div className="text-xs text-primary-600 font-medium">
                        View Details →
                      </div>
                    </div>

                    {/* Contact Info */}
                    {room.responsiblePerson && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-gray-500">
                          {room.responsiblePerson.name}
                        </p>
                      </div>
                    )}
                  </Link>
                ))}
              </div>

              {/* No Results */}
              {filteredRooms.length === 0 && (
                <div className="bg-white rounded-xl p-12 text-center">
                  <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No rooms found</h3>
                  <p className="text-gray-500 mb-4">
                    Try adjusting your search criteria
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedFloor('all')
                    }}
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}