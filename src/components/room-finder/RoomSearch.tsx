'use client'

import React, { useState, Suspense } from 'react'
import { Search, Filter, MapPin, Users, Wifi, Accessibility } from 'lucide-react'
import { Room, RoomType, Building } from '@/types/room'
import { rooms, buildings, getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'
import { useRoomSearch } from '@/hooks/useRoomSearch'
import { useLazyLoad } from '@/hooks/useIntersectionObserver'
import { LoadingGrid } from './LoadingSpinner'
import { ErrorBoundary } from './ErrorFallback'
import Link from 'next/link'

function RoomSearchContent() {
  const [selectedBuilding, setSelectedBuilding] = useState('')
  const [selectedType, setSelectedType] = useState<RoomType | ''>('')
  const [selectedFloor, setSelectedFloor] = useState('')
  const [minCapacity, setMinCapacity] = useState('')
  const [accessibleOnly, setAccessibleOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const {
    query: searchQuery,
    results: searchResults,
    isSearching,
    updateQuery: setSearchQuery,
    updateFilters,
    clearFilters: clearAllFilters,
    hasActiveFilters,
    resultCount
  } = useRoomSearch({ 
    initialRooms: rooms,
    debounceMs: 250 
  })

  // Update filters when individual filter values change
  React.useEffect(() => {
    updateFilters({
      building: selectedBuilding || undefined,
      type: selectedType || undefined,
      floor: selectedFloor ? parseInt(selectedFloor) : undefined,
      minCapacity: minCapacity ? parseInt(minCapacity) : undefined,
      accessible: accessibleOnly
    })
  }, [selectedBuilding, selectedType, selectedFloor, minCapacity, accessibleOnly, updateFilters])

  const clearFilters = () => {
    setSelectedBuilding('')
    setSelectedType('')
    setSelectedFloor('')
    setMinCapacity('')
    setAccessibleOnly(false)
    clearAllFilters()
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
        <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 mb-8">
          {/* Main Search */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
            <div className="flex-1 relative">
              <label htmlFor="main-search" className="sr-only">
                Search rooms and facilities
              </label>
              <Search 
                className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" 
                aria-hidden="true"
              />
              <input
                id="main-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by room number, name, professor, or keyword..."
                className="w-full pl-10 sm:pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus-ring transition-all duration-200"
                autoComplete="off"
                aria-describedby="search-description"
              />
              <div id="search-description" className="sr-only">
                Enter room number, professor name, or keywords to search
              </div>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 sm:px-6 py-3 rounded-xl font-medium transition-all duration-200 inline-flex items-center justify-center space-x-2 focus-ring touch-target ${
                showFilters 
                  ? 'bg-primary-600 text-white shadow-lg' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:bg-gray-50'
              }`}
              aria-expanded={showFilters}
              aria-controls="filter-section"
              aria-describedby="filter-toggle-desc"
            >
              <Filter className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              <span className="hidden xs:inline">Filters</span>
              <span className="sr-only">{showFilters ? 'Hide' : 'Show'} advanced filters</span>
            </button>
            <div id="filter-toggle-desc" className="sr-only">
              Toggle advanced search filters for room type, building, and other criteria
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div 
              id="filter-section"
              className="border-t border-gray-200 pt-4 mt-4 animate-slide-down"
              role="region"
              aria-label="Advanced search filters"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {/* Building Filter */}
                <div>
                  <label 
                    htmlFor="building-filter"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Building
                  </label>
                  <select
                    id="building-filter"
                    value={selectedBuilding}
                    onChange={(e) => setSelectedBuilding(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring transition-all duration-200"
                    aria-describedby="building-filter-desc"
                  >
                    <option value="">All Buildings</option>
                    {buildings.map(building => (
                      <option key={building.id} value={building.id}>
                        {building.abbreviation} - {building.name}
                      </option>
                    ))}
                  </select>
                  <div id="building-filter-desc" className="sr-only">
                    Filter rooms by building location
                  </div>
                </div>

                {/* Room Type Filter */}
                <div>
                  <label 
                    htmlFor="room-type-filter"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Room Type
                  </label>
                  <select
                    id="room-type-filter"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value as RoomType | '')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring transition-all duration-200"
                    aria-describedby="room-type-filter-desc"
                  >
                    <option value="">All Types</option>
                    {roomTypes.map(type => (
                      <option key={type} value={type}>
                        {getRoomTypeLabel(type)}
                      </option>
                    ))}
                  </select>
                  <div id="room-type-filter-desc" className="sr-only">
                    Filter by room function such as classroom, lab, or office
                  </div>
                </div>

                {/* Floor Filter */}
                <div>
                  <label 
                    htmlFor="floor-filter"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Floor
                  </label>
                  <select
                    id="floor-filter"
                    value={selectedFloor}
                    onChange={(e) => setSelectedFloor(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring transition-all duration-200"
                    aria-describedby="floor-filter-desc"
                  >
                    <option value="">All Floors</option>
                    <option value="0">Ground Floor</option>
                    <option value="1">First Floor</option>
                    <option value="2">Second Floor</option>
                    <option value="3">Third Floor</option>
                    <option value="4">Fourth Floor</option>
                    <option value="5">Fifth Floor</option>
                  </select>
                  <div id="floor-filter-desc" className="sr-only">
                    Filter rooms by floor level
                  </div>
                </div>

                {/* Capacity Filter */}
                <div>
                  <label 
                    htmlFor="capacity-filter"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Min Capacity
                  </label>
                  <input
                    id="capacity-filter"
                    type="number"
                    min="1"
                    max="1000"
                    value={minCapacity}
                    onChange={(e) => setMinCapacity(e.target.value)}
                    placeholder="e.g. 20"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus-ring transition-all duration-200"
                    aria-describedby="capacity-filter-desc"
                  />
                  <div id="capacity-filter-desc" className="sr-only">
                    Set minimum room capacity in number of people
                  </div>
                </div>
              </div>

              {/* Additional Options */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    id="accessibility-filter"
                    type="checkbox"
                    checked={accessibleOnly}
                    onChange={(e) => setAccessibleOnly(e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 focus-ring"
                    aria-describedby="accessibility-filter-desc"
                  />
                  <label 
                    htmlFor="accessibility-filter" 
                    className="text-sm text-gray-700 flex items-center space-x-1"
                  >
                    <span>Wheelchair Accessible Only</span>
                    <Accessibility className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  </label>
                  <div id="accessibility-filter-desc" className="sr-only">
                    Show only rooms with wheelchair accessibility features
                  </div>
                </div>

                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700 focus:text-primary-700 font-medium focus-ring rounded px-2 py-1 transition-all duration-200"
                  aria-describedby="clear-filters-desc"
                >
                  Clear All Filters
                </button>
                <div id="clear-filters-desc" className="sr-only">
                  Reset all search filters to default values
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">
              {hasActiveFilters || searchQuery ? `Search Results` : 'All Rooms'} 
              <span className="text-gray-500 font-normal ml-2">
                ({isSearching ? '...' : `${resultCount} found`})
              </span>
            </h3>
          </div>
        </div>

        {/* Loading State */}
        {isSearching ? (
          <LoadingGrid count={6} />
        ) : (
          /* Results Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {searchResults.map(room => (
            <Link
              key={room.id}
              href={`/room-finder/room/${room.id}`}
              className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-lg focus:shadow-lg hover:border-primary-300 focus:border-primary-300 transition-all duration-200 focus-ring group"
              aria-labelledby={`room-${room.id}-title`}
              aria-describedby={`room-${room.id}-details`}
            >
              {/* Room Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="min-w-0 flex-1">
                  <h4 
                    id={`room-${room.id}-title`}
                    className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors truncate"
                  >
                    {room.number}
                  </h4>
                  <p className="text-sm text-gray-600 truncate">{room.name}</p>
                </div>
                <span 
                  className={`px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap ml-2 ${getRoomTypeColor(room.type)}`}
                  aria-label={`Room type: ${getRoomTypeLabel(room.type)}`}
                >
                  {getRoomTypeLabel(room.type)}
                </span>
              </div>

              <div id={`room-${room.id}-details`} className="space-y-3">
                {/* Building & Floor */}
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm text-gray-600 truncate">
                    {room.building.abbreviation} - Floor {room.floor}
                  </span>
                </div>

                {/* Capacity */}
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm text-gray-600">
                    Capacity: {room.capacity}
                  </span>
                </div>

                {/* Equipment Icons */}
                <div className="flex items-center space-x-2" role="group" aria-label="Room features">
                  {room.equipment.length > 0 && (
                    <div 
                      className="flex items-center space-x-1"
                      aria-label="Equipment available"
                    >
                      <Wifi className="h-4 w-4 text-green-500" aria-hidden="true" />
                      <span className="text-xs text-gray-500">Equipment</span>
                    </div>
                  )}
                  {room.accessibility.some(a => a.id === 'wheelchair') && (
                    <div 
                      className="flex items-center space-x-1"
                      aria-label="Wheelchair accessible"
                    >
                      <Accessibility className="h-4 w-4 text-blue-500" aria-hidden="true" />
                      <span className="text-xs text-gray-500">Accessible</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                  {room.description}
                </p>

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
        )}

        {/* No Results Message */}
        {!isSearching && searchResults.length === 0 && (
          <div 
            className="text-center py-12 px-4"
            role="region"
            aria-label="No search results"
          >
            <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" aria-hidden="true" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No rooms found</h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Try adjusting your search criteria or clearing filters to see more results
            </p>
            <button
              onClick={clearFilters}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 focus:bg-primary-700 transition-all duration-200 focus-ring touch-target"
              aria-describedby="clear-filters-help"
            >
              Clear All Filters
            </button>
            <div id="clear-filters-help" className="sr-only">
              Remove all search filters to show all available rooms
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default function RoomSearch() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingGrid count={6} className="py-16" />}>
        <RoomSearchContent />
      </Suspense>
    </ErrorBoundary>
  )
}
