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

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedFloor('all')
  }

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
              <span className="text-gray-900" aria-current="page">{building.abbreviation}</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Building Header */}
      <header 
        className="bg-gradient-to-r from-primary-600 to-primary-700 text-white"
        role="banner"
        aria-labelledby="building-title"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex items-center space-x-4 mb-4 sm:mb-6">
            <Link
              href="/room-finder"
              className="inline-flex items-center space-x-2 text-primary-200 hover:text-white focus:text-white transition-colors focus-ring rounded"
              aria-label="Go back to room finder"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden xs:inline">Back to Room Finder</span>
              <span className="xs:hidden">Back</span>
            </Link>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
            <div className="flex-1 min-w-0">
              <div className="flex flex-col xs:flex-row xs:items-start gap-4 mb-4 sm:mb-6">
                <div 
                  className="bg-white bg-opacity-20 rounded-2xl p-3 sm:p-4 flex-shrink-0"
                  aria-hidden="true"
                >
                  <Building2 className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <div className="min-w-0">
                  <h1 
                    id="building-title"
                    className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2"
                  >
                    {building.abbreviation}
                  </h1>
                  <h2 className="text-lg sm:text-xl text-primary-100">
                    {building.name}
                  </h2>
                </div>
              </div>
              
              <div className="flex items-start space-x-2 text-primary-200 mb-4">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm sm:text-base leading-relaxed">{building.address}</span>
              </div>
              
              <p className="text-primary-100 text-sm sm:text-base leading-relaxed max-w-2xl">
                {building.description}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-row lg:hidden justify-center space-x-4">
              <div className="bg-white bg-opacity-20 rounded-xl p-3 text-center">
                <div className="text-xl font-bold">{allRooms.length}</div>
                <div className="text-xs text-primary-200">Rooms</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-xl p-3 text-center">
                <div className="text-xl font-bold">{building.floors}</div>
                <div className="text-xs text-primary-200">Floors</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-xl p-3 text-center">
                <div className="text-xl font-bold">{totalCapacity}</div>
                <div className="text-xs text-primary-200">Capacity</div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="grid grid-cols-3 gap-6 text-center" role="group" aria-label="Building statistics">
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
      </header>

      {/* Building Content */}
      <section className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-4 sm:space-y-6" aria-label="Building information sidebar">
              {/* Building Info */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Building Information</h3>
                <dl className="space-y-3">
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Floors</dt>
                    <dd className="font-medium text-sm sm:text-base">{building.floors}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Total Rooms</dt>
                    <dd className="font-medium text-sm sm:text-base">{allRooms.length}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-600 text-sm sm:text-base">Total Capacity</dt>
                    <dd className="font-medium text-sm sm:text-base">{totalCapacity}</dd>
                  </div>
                </dl>
              </section>

              {/* Entrances */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Entrances</h3>
                <div className="space-y-3" role="list" aria-label="Building entrances">
                  {building.entrances.map(entrance => (
                    <div 
                      key={entrance.id} 
                      className="border-l-4 border-primary-500 pl-3"
                      role="listitem"
                    >
                      <p className="font-medium text-gray-900 text-sm sm:text-base">{entrance.name}</p>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{entrance.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Contact Info */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs sm:text-sm">
                    <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                    <a 
                      href="tel:+302107722000" 
                      className="text-gray-700 hover:text-primary-600 focus:text-primary-600 transition-colors focus-ring rounded"
                      aria-label="Call building phone number"
                    >
                      +30 210 772 2000
                    </a>
                  </div>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm">
                    <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                    <a 
                      href="mailto:info@ece.ntua.gr" 
                      className="text-gray-700 hover:text-primary-600 focus:text-primary-600 transition-colors focus-ring rounded"
                      aria-label="Send email to building information"
                    >
                      info@ece.ntua.gr
                    </a>
                  </div>
                </div>
              </section>

              {/* Quick Actions */}
              <section className="bg-white rounded-xl p-4 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-4 text-base sm:text-lg">Quick Actions</h3>
                <div className="space-y-2 sm:space-y-3">
                  <Link
                    href={`/room-finder/map?building=${building.id}`}
                    className="w-full bg-primary-600 text-white text-center py-2 sm:py-3 px-4 rounded-lg hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 text-sm font-medium block focus-ring touch-target"
                    aria-describedby="map-action-desc"
                  >
                    View on Map
                  </Link>
                  <div id="map-action-desc" className="sr-only">
                    View {building.name} location on interactive campus map
                  </div>
                  
                  <Link
                    href={`/room-finder/directions?to=${building.id}`}
                    className="w-full bg-gray-100 text-gray-700 text-center py-2 sm:py-3 px-4 rounded-lg hover:bg-gray-200 focus:bg-gray-200 transition-all duration-200 text-sm font-medium block focus-ring touch-target"
                    aria-describedby="directions-action-desc"
                  >
                    Get Directions
                  </Link>
                  <div id="directions-action-desc" className="sr-only">
                    Get step-by-step directions to {building.name}
                  </div>
                </div>
              </section>
            </aside>

            {/* Main Content */}
            <main className="lg:col-span-3">
              {/* Search and Filter */}
              <section className="bg-white rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
                <h3 
                  className="text-lg sm:text-xl font-semibold text-gray-900 mb-4"
                  id="room-directory-heading"
                >
                  Room Directory ({filteredRooms.length} rooms)
                </h3>
                
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
                  {/* Search */}
                  <div className="flex-1 relative">
                    <label htmlFor="room-search" className="sr-only">
                      Search rooms by number or name
                    </label>
                    <Search 
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" 
                      aria-hidden="true"
                    />
                    <input
                      id="room-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search rooms..."
                      className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus-ring transition-all duration-200"
                      autoComplete="off"
                      aria-describedby="search-help"
                    />
                    <div id="search-help" className="sr-only">
                      Enter room number or name to filter results
                    </div>
                  </div>
                  
                  {/* Floor Filter */}
                  <div className="relative">
                    <label htmlFor="floor-filter" className="sr-only">
                      Filter by floor
                    </label>
                    <Filter 
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" 
                      aria-hidden="true"
                    />
                    <select
                      id="floor-filter"
                      value={selectedFloor}
                      onChange={(e) => setSelectedFloor(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                      className="pl-10 pr-8 py-2 sm:py-3 border border-gray-300 rounded-lg focus-ring transition-all duration-200 appearance-none min-w-0"
                      aria-describedby="filter-help"
                    >
                      <option value="all">All Floors</option>
                      {floorOptions.map(floor => (
                        <option key={floor} value={floor}>
                          Floor {floor}
                        </option>
                      ))}
                    </select>
                    <div id="filter-help" className="sr-only">
                      Filter rooms by floor level
                    </div>
                  </div>
                </div>
              </section>

              {/* Rooms Grid */}
              <div 
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
                role="region"
                aria-labelledby="room-directory-heading"
              >
                {filteredRooms.map(room => (
                  <Link
                    key={room.id}
                    href={`/room-finder/room/${room.id}`}
                    className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-lg focus:shadow-lg hover:border-primary-300 focus:border-primary-300 transition-all duration-200 focus-ring group"
                    aria-labelledby={`room-${room.id}-title`}
                    aria-describedby={`room-${room.id}-details`}
                  >
                    {/* Room Header */}
                    <div className="flex items-start justify-between mb-3 sm:mb-4">
                      <div className="min-w-0 flex-1">
                        <h4 
                          id={`room-${room.id}-title`}
                          className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors truncate"
                        >
                          {room.number}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 truncate">{room.name}</p>
                      </div>
                      <span 
                        className={`px-2 py-1 rounded-lg text-xs font-medium ${getRoomTypeColor(room.type)} whitespace-nowrap ml-2`}
                        aria-label={`Room type: ${getRoomTypeLabel(room.type)}`}
                      >
                        {getRoomTypeLabel(room.type)}
                      </span>
                    </div>

                    <div id={`room-${room.id}-details`}>
                      {/* Floor & Capacity */}
                      <div className="space-y-2 mb-3 sm:mb-4">
                        <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                          <Building2 className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                          <span>Floor {room.floor}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                          <Users className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                          <span>Capacity: {room.capacity}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-gray-500 line-clamp-2 mb-3 sm:mb-4 leading-relaxed">
                        {room.description}
                      </p>

                      {/* Features */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2" role="group" aria-label="Room features">
                          {room.equipment.length > 0 && (
                            <div 
                              className="flex items-center space-x-1"
                              aria-label="Equipment available"
                            >
                              <div className="w-2 h-2 bg-green-500 rounded-full" aria-hidden="true" />
                              <span className="text-xs text-gray-500">Equipment</span>
                            </div>
                          )}
                          {room.accessibility.length > 0 && (
                            <div 
                              className="flex items-center space-x-1"
                              aria-label="Accessible"
                            >
                              <div className="w-2 h-2 bg-blue-500 rounded-full" aria-hidden="true" />
                              <span className="text-xs text-gray-500">Accessible</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="text-xs text-primary-600 font-medium group-hover:text-primary-700 transition-colors">
                          View Details →
                        </div>
                      </div>

                      {/* Contact Info */}
                      {room.responsiblePerson && (
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <p className="text-xs text-gray-500 truncate">
                            <span className="font-medium">Contact:</span> {room.responsiblePerson.name}
                          </p>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>

              {/* No Results */}
              {filteredRooms.length === 0 && (
                <div 
                  className="bg-white rounded-xl p-8 sm:p-12 text-center"
                  role="region"
                  aria-label="No search results"
                >
                  <Search className="h-10 w-10 sm:h-12 sm:w-12 text-gray-300 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No rooms found</h3>
                  <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6 max-w-md mx-auto">
                    Try adjusting your search criteria or clearing filters
                  </p>
                  <button
                    onClick={clearFilters}
                    className="bg-primary-600 text-white px-6 py-2 sm:py-3 rounded-lg hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 focus-ring touch-target"
                    aria-describedby="clear-all-help"
                  >
                    Clear All Filters
                  </button>
                  <div id="clear-all-help" className="sr-only">
                    Remove all search and filter criteria to show all rooms
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </div>
  )
}
