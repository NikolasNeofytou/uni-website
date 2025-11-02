'use client'

import React, { useState, useEffect } from 'react'
import { Search, Filter, MapPin, Users, Wifi, Accessibility } from 'lucide-react'
import { Room, RoomType, Building } from '@/types/room'
import { rooms, buildings, searchRooms, filterRooms, getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'
import Link from 'next/link'

export default function RoomSearch() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBuilding, setSelectedBuilding] = useState('')
  const [selectedType, setSelectedType] = useState<RoomType | ''>('')
  const [selectedFloor, setSelectedFloor] = useState('')
  const [minCapacity, setMinCapacity] = useState('')
  const [accessibleOnly, setAccessibleOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [searchResults, setSearchResults] = useState<Room[]>([])
  const [isSearching, setIsSearching] = useState(false)

  // Perform search and filtering
  useEffect(() => {
    let results = rooms

    // Apply text search
    if (searchQuery.trim()) {
      results = searchRooms(searchQuery)
      setIsSearching(true)
    } else {
      setIsSearching(false)
    }

    // Apply filters
    const filters = {
      building: selectedBuilding || undefined,
      type: selectedType || undefined,
      floor: selectedFloor ? parseInt(selectedFloor) : undefined,
      minCapacity: minCapacity ? parseInt(minCapacity) : undefined,
      accessible: accessibleOnly
    }

    results = filterRooms(results, filters)
    setSearchResults(results)
  }, [searchQuery, selectedBuilding, selectedType, selectedFloor, minCapacity, accessibleOnly])

  const clearFilters = () => {
    setSelectedBuilding('')
    setSelectedType('')
    setSelectedFloor('')
    setMinCapacity('')
    setAccessibleOnly(false)
    setSearchQuery('')
  }

  const roomTypes: RoomType[] = [
    'lecture_hall', 'classroom', 'seminar_room', 'lab', 'office', 
    'study_room', 'meeting_room', 'library', 'cafeteria', 'administrative'
  ]

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Search Campus Rooms & Facilities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find classrooms, laboratories, offices, and study spaces across all ECE NTUA buildings
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-8">
          {/* Main Search */}
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by room number, name, professor, or keyword..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-6 py-3 rounded-xl font-medium transition-colors inline-flex items-center space-x-2 ${
                showFilters 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {/* Building Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Building
                  </label>
                  <select
                    value={selectedBuilding}
                    onChange={(e) => setSelectedBuilding(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">All Buildings</option>
                    {buildings.map(building => (
                      <option key={building.id} value={building.id}>
                        {building.abbreviation} - {building.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Room Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value as RoomType | '')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">All Types</option>
                    {roomTypes.map(type => (
                      <option key={type} value={type}>
                        {getRoomTypeLabel(type)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Floor Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Floor
                  </label>
                  <select
                    value={selectedFloor}
                    onChange={(e) => setSelectedFloor(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">All Floors</option>
                    <option value="0">Ground Floor</option>
                    <option value="1">First Floor</option>
                    <option value="2">Second Floor</option>
                    <option value="3">Third Floor</option>
                    <option value="4">Fourth Floor</option>
                    <option value="5">Fifth Floor</option>
                  </select>
                </div>

                {/* Capacity Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Capacity
                  </label>
                  <input
                    type="number"
                    value={minCapacity}
                    onChange={(e) => setMinCapacity(e.target.value)}
                    placeholder="e.g. 20"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Additional Options */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={accessibleOnly}
                    onChange={(e) => setAccessibleOnly(e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">Wheelchair Accessible Only</span>
                  <Accessibility className="h-4 w-4 text-gray-400" />
                </label>

                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Search Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">
              {isSearching ? `Search Results` : 'All Rooms'} 
              <span className="text-gray-500 font-normal ml-2">
                ({searchResults.length} found)
              </span>
            </h3>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResults.map(room => (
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

              {/* Building & Floor */}
              <div className="flex items-center space-x-2 mb-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {room.building.abbreviation} - Floor {room.floor}
                </span>
              </div>

              {/* Capacity */}
              <div className="flex items-center space-x-2 mb-3">
                <Users className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  Capacity: {room.capacity}
                </span>
              </div>

              {/* Equipment Icons */}
              <div className="flex items-center space-x-1 mb-4">
                {room.equipment.length > 0 && (
                  <div title="Equipment Available">
                    <Wifi className="h-4 w-4 text-green-500" />
                  </div>
                )}
                {room.accessibility.some(a => a.id === 'wheelchair') && (
                  <div title="Wheelchair Accessible">
                    <Accessibility className="h-4 w-4 text-blue-500" />
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 line-clamp-2">
                {room.description}
              </p>

              {/* Contact Info */}
              {room.responsiblePerson && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    Contact: {room.responsiblePerson.name}
                  </p>
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* No Results Message */}
        {searchResults.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No rooms found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search criteria or clearing filters
            </p>
            <button
              onClick={clearFilters}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}