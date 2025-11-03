'use client'

import React from 'react'
import Link from 'next/link'
import { MapPin, Users, Wifi, Accessibility } from 'lucide-react'
import { Room } from '@/types/room'
import { getRoomTypeLabel, getRoomTypeColor } from '@/data/rooms'
import { useLazyLoad } from '@/hooks/useIntersectionObserver'

interface RoomCardProps {
  room: Room
  index?: number
}

function RoomCardContent({ room }: { room: Room }) {
  return (
    <Link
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
  )
}

function RoomCardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="h-5 bg-gray-300 rounded-lg mb-2 w-3/4" />
          <div className="h-4 bg-gray-200 rounded-lg w-1/2" />
        </div>
        <div className="h-6 w-16 bg-gray-200 rounded-lg ml-2" />
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
        </div>
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
      
      <div className="h-16 bg-gray-200 rounded-lg mb-4" />
      
      <div className="flex items-center justify-between">
        <div className="flex space-x-1">
          <div className="h-2 w-2 bg-gray-200 rounded-full" />
          <div className="h-2 w-2 bg-gray-200 rounded-full" />
        </div>
        <div className="h-4 bg-gray-200 rounded w-20" />
      </div>
    </div>
  )
}

export default function RoomCard({ room, index = 0 }: RoomCardProps) {
  const { setRef, shouldLoad } = useLazyLoad()
  
  // Add progressive loading delay for cards beyond the first few
  const loadDelay = index > 6 ? Math.min(index * 50, 500) : 0

  return (
    <div 
      ref={setRef}
      className="room-card-container"
      style={{ 
        animationDelay: shouldLoad ? `${loadDelay}ms` : '0ms',
        animationFillMode: 'both'
      }}
    >
      {shouldLoad ? <RoomCardContent room={room} /> : <RoomCardSkeleton />}
    </div>
  )
}
