'use client'

import React from 'react'
import { MapPin, Building2, Users, Navigation, ArrowRight, Phone, Mail } from 'lucide-react'
import { buildings, getRoomsByBuilding } from '@/data/rooms'
import Link from 'next/link'

export default function BuildingDirectory() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Building Directory
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore all ECE NTUA buildings with detailed floor plans, room listings, and facility information
          </p>
        </div>

        {/* Buildings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {buildings.map((building) => {
            const buildingRooms = getRoomsByBuilding(building.id)
            const totalCapacity = buildingRooms.reduce((sum, room) => sum + room.capacity, 0)
            
            return (
              <div
                key={building.id}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Building Header */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">
                        {building.abbreviation}
                      </h3>
                      <h4 className="text-lg text-primary-100 mb-3">
                        {building.name}
                      </h4>
                      
                      <div className="flex items-center space-x-2 text-primary-100 mb-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{building.address}</span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-primary-200">
                        <div className="flex items-center space-x-1">
                          <Building2 className="h-4 w-4" />
                          <span>{building.floors} floors</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{buildingRooms.length} rooms</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white bg-opacity-20 rounded-full p-3">
                      <Building2 className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Building Content */}
                <div className="p-6">
                  {/* Description */}
                  <p className="text-gray-600 mb-6">
                    {building.description}
                  </p>

                  {/* Statistics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{buildingRooms.length}</div>
                      <div className="text-sm text-gray-500">Total Rooms</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{totalCapacity}</div>
                      <div className="text-sm text-gray-500">Total Capacity</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{building.floors}</div>
                      <div className="text-sm text-gray-500">Floors</div>
                    </div>
                  </div>

                  {/* Room Types */}
                  <div className="mb-6">
                    <h5 className="font-medium text-gray-900 mb-3">Available Facilities:</h5>
                    <div className="flex flex-wrap gap-2">
                      {Array.from(new Set(buildingRooms.map(room => room.type)))
                        .map(type => (
                          <span
                            key={type}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        ))}
                    </div>
                  </div>

                  {/* Entrances */}
                  <div className="mb-6">
                    <h5 className="font-medium text-gray-900 mb-3">Building Entrances:</h5>
                    <div className="space-y-2">
                      {building.entrances.map(entrance => (
                        <div key={entrance.id} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className={`w-2 h-2 rounded-full ${
                            entrance.type === 'main' ? 'bg-green-500' :
                            entrance.type === 'accessible' ? 'bg-blue-500' :
                            entrance.type === 'secondary' ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className="font-medium">{entrance.name}</span>
                          <span className="text-gray-400">•</span>
                          <span>{entrance.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Link
                      href={`/room-finder/building/${building.id}`}
                      className="flex-1 bg-primary-600 text-white text-center py-3 px-4 rounded-xl hover:bg-primary-700 transition-colors font-medium inline-flex items-center justify-center space-x-2"
                    >
                      <span>Explore Building</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/room-finder/map?building=${building.id}`}
                      className="bg-gray-100 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-200 transition-colors inline-flex items-center space-x-2"
                    >
                      <Navigation className="h-4 w-4" />
                      <span>Map</span>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Campus Overview */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl text-white p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">
            ECE NTUA Campus Overview
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            Located in the heart of Athens, the ECE School occupies a modern campus with 
            state-of-the-art facilities designed to support cutting-edge engineering education and research.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mb-8">
            <div>
              <div className="text-3xl font-bold text-primary-400">{buildings.length}</div>
              <div className="text-sm text-gray-400">Buildings</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400">150+</div>
              <div className="text-sm text-gray-400">Rooms</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400">50+</div>
              <div className="text-sm text-gray-400">Laboratories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-400">24/7</div>
              <div className="text-sm text-gray-400">Access</div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border-t border-gray-700 pt-6">
            <h4 className="font-semibold mb-4">Campus Information & Services</h4>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+30 210 772 2000</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@ece.ntua.gr</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Iroon Polytechniou 9, Zografou 15773</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}