'use client'

import React, { useState, useRef } from 'react'
import { MapPin, Navigation, Search, Info, Zap, Building, Wifi, Car, Coffee, BookOpen, Users, Settings } from 'lucide-react'

interface Building {
  id: string
  name: string
  type: 'academic' | 'residential' | 'recreational' | 'administrative' | 'service'
  x: number // Percentage from left
  y: number // Percentage from top
  width: number
  height: number
  description: string
  facilities: string[]
  icon: React.ComponentType<{ className?: string }>
  color: string
}

interface MapFilter {
  type: string
  label: string
  color: string
  icon: React.ComponentType<{ className?: string }>
  active: boolean
}

const CampusMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [mapFilters, setMapFilters] = useState<MapFilter[]>([
    { type: 'academic', label: 'Academic', color: 'bg-blue-600', icon: BookOpen, active: true },
    { type: 'residential', label: 'Residential', color: 'bg-green-600', icon: Building, active: true },
    { type: 'recreational', label: 'Recreation', color: 'bg-purple-600', icon: Users, active: true },
    { type: 'administrative', label: 'Administrative', color: 'bg-orange-600', icon: Settings, active: true },
    { type: 'service', label: 'Services', color: 'bg-gray-600', icon: Coffee, active: true }
  ])

  const buildings: Building[] = [
    // Academic Buildings
    {
      id: 'ece-building',
      name: 'ECE Engineering Building',
      type: 'academic',
      x: 35,
      y: 25,
      width: 18,
      height: 15,
      description: 'Main Electrical and Computer Engineering building housing labs, classrooms, and faculty offices.',
      facilities: ['Electronics Labs', 'Computer Labs', 'Faculty Offices', 'Lecture Halls', 'Research Labs', 'Clean Room'],
      icon: Zap,
      color: 'bg-blue-600'
    },
    {
      id: 'library',
      name: 'Engineering Library',
      type: 'academic',
      x: 55,
      y: 20,
      width: 15,
      height: 12,
      description: 'State-of-the-art engineering library with extensive ECE resources and study spaces.',
      facilities: ['Study Rooms', 'Computer Stations', 'Digital Resources', '24/7 Access', 'Quiet Zones'],
      icon: BookOpen,
      color: 'bg-blue-600'
    },
    {
      id: 'lab-complex',
      name: 'Advanced Research Complex',
      type: 'academic',
      x: 20,
      y: 45,
      width: 20,
      height: 18,
      description: 'Advanced research facilities for graduate students and faculty research projects.',
      facilities: ['RF/Microwave Lab', 'Power Electronics Lab', 'Robotics Lab', 'AI/ML Research Center', 'Cleanroom'],
      icon: Settings,
      color: 'bg-blue-600'
    },
    {
      id: 'lecture-hall',
      name: 'Main Lecture Complex',
      type: 'academic',
      x: 60,
      y: 45,
      width: 16,
      height: 14,
      description: 'Large lecture halls for ECE courses and department events.',
      facilities: ['500-seat Auditorium', 'Smart Boards', 'Video Conferencing', 'Recording Studio'],
      icon: Users,
      color: 'bg-blue-600'
    },

    // Residential Buildings
    {
      id: 'engineering-dorms',
      name: 'Engineering Student Residence',
      type: 'residential',
      x: 15,
      y: 15,
      width: 12,
      height: 20,
      description: 'Modern dormitories specifically designed for engineering students.',
      facilities: ['Study Lounges', 'Maker Space', 'High-Speed Internet', 'Laundry', 'Common Kitchen'],
      icon: Building,
      color: 'bg-green-600'
    },
    {
      id: 'grad-housing',
      name: 'Graduate Student Housing',
      type: 'residential',
      x: 75,
      y: 65,
      width: 14,
      height: 16,
      description: 'Apartment-style housing for graduate students and researchers.',
      facilities: ['1-2 Bedroom Units', 'Parking', 'Study Rooms', 'Fitness Center'],
      icon: Building,
      color: 'bg-green-600'
    },

    // Recreational Buildings
    {
      id: 'student-center',
      name: 'ECE Student Center',
      type: 'recreational',
      x: 45,
      y: 65,
      width: 16,
      height: 12,
      description: 'Central hub for student activities, dining, and social events.',
      facilities: ['Dining Hall', 'Game Room', 'Study Spaces', 'Event Rooms', 'Student Organizations'],
      icon: Users,
      color: 'bg-purple-600'
    },
    {
      id: 'maker-space',
      name: 'Innovation Maker Space',
      type: 'recreational',
      x: 25,
      y: 70,
      width: 12,
      height: 10,
      description: '24/7 maker space with 3D printers, electronics prototyping, and project areas.',
      facilities: ['3D Printers', 'PCB Fabrication', 'Soldering Stations', 'Project Storage', 'Workshop Tools'],
      icon: Settings,
      color: 'bg-purple-600'
    },

    // Administrative Buildings
    {
      id: 'admin-building',
      name: 'ECE Department Office',
      type: 'administrative',
      x: 55,
      y: 35,
      width: 10,
      height: 8,
      description: 'Department administration, student services, and academic advising.',
      facilities: ['Admissions Office', 'Academic Advising', 'Student Records', 'Department Head Office'],
      icon: Building,
      color: 'bg-orange-600'
    },

    // Service Buildings
    {
      id: 'parking-structure',
      name: 'Engineering Parking Garage',
      type: 'service',
      x: 5,
      y: 55,
      width: 8,
      height: 25,
      description: 'Multi-level parking structure for students, faculty, and visitors.',
      facilities: ['EV Charging Stations', 'Bicycle Parking', 'Security Cameras', '24/7 Access'],
      icon: Car,
      color: 'bg-gray-600'
    },
    {
      id: 'cafe',
      name: 'Engineering Café',
      type: 'service',
      x: 70,
      y: 30,
      width: 8,
      height: 6,
      description: 'Coffee shop and light meals for students and faculty.',
      facilities: ['Coffee & Beverages', 'Light Meals', 'Study Seating', 'WiFi Hotspot'],
      icon: Coffee,
      color: 'bg-gray-600'
    }
  ]

  const filteredBuildings = buildings.filter(building => {
    const matchesFilter = mapFilters.find(f => f.type === building.type)?.active
    const matchesSearch = searchQuery === '' || 
      building.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      building.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const toggleFilter = (type: string) => {
    setMapFilters(prev => prev.map(filter => 
      filter.type === type ? { ...filter, active: !filter.active } : filter
    ))
  }

  const handleBuildingClick = (building: Building) => {
    setSelectedBuilding(building)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">ECE Campus Map</h1>
              <p className="text-slate-300">Explore our Electrical and Computer Engineering facilities</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-slate-800/50 rounded-lg border border-slate-700/50 p-4 backdrop-blur-md">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
              {/* Search Bar */}
              <div className="relative flex-1 min-w-0">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search buildings and facilities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {mapFilters.map((filter) => {
                  const IconComponent = filter.icon
                  return (
                    <button
                      key={filter.type}
                      onClick={() => toggleFilter(filter.type)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        filter.active 
                          ? `${filter.color} text-white shadow-lg` 
                          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                      <span>{filter.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Map */}
          <div className="lg:col-span-3">
            <div className="bg-slate-800/50 rounded-lg border border-slate-700/50 overflow-hidden backdrop-blur-md">
              <div 
                ref={mapRef}
                className="relative w-full h-96 lg:h-[600px] bg-gradient-to-br from-emerald-100 to-emerald-50 overflow-hidden"
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.1) 0%, transparent 40%),
                    radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 40%),
                    linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)
                  `
                }}
              >
                {/* Campus Paths */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  {/* Main pathways */}
                  <path
                    d="M 0,200 Q 150,180 300,200 T 600,200 L 800,200"
                    stroke="#cbd5e1"
                    strokeWidth="8"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d="M 200,0 Q 220,150 200,300 T 200,600"
                    stroke="#cbd5e1"
                    strokeWidth="6"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d="M 400,100 Q 420,250 400,400 T 400,500"
                    stroke="#cbd5e1"
                    strokeWidth="6"
                    fill="none"
                    opacity="0.7"
                  />
                </svg>

                {/* Buildings */}
                {filteredBuildings.map((building) => {
                  const IconComponent = building.icon
                  return (
                    <div
                      key={building.id}
                      className={`absolute cursor-pointer transform transition-all duration-200 hover:scale-105 hover:z-20 ${
                        selectedBuilding?.id === building.id ? 'z-20 scale-105' : 'z-10'
                      }`}
                      style={{
                        left: `${building.x}%`,
                        top: `${building.y}%`,
                        width: `${building.width}%`,
                        height: `${building.height}%`
                      }}
                      onClick={() => handleBuildingClick(building)}
                    >
                      <div className={`
                        w-full h-full rounded-lg shadow-lg border-2 transition-all duration-200
                        ${building.color} opacity-90 hover:opacity-100
                        ${selectedBuilding?.id === building.id 
                          ? 'ring-4 ring-white border-white' 
                          : 'border-white/50 hover:border-white'
                        }
                      `}>
                        <div className="flex items-center justify-center w-full h-full">
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      
                      {/* Building Label */}
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <div className="bg-slate-800/90 text-white text-xs px-2 py-1 rounded-md shadow-lg backdrop-blur-sm">
                          {building.name}
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-slate-800/90 rounded-lg p-3 backdrop-blur-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <Navigation className="h-4 w-4 text-white" />
                    <span className="text-white text-sm font-medium">Legend</span>
                  </div>
                  <div className="space-y-1">
                    {mapFilters.filter(f => f.active).map(filter => {
                      const IconComponent = filter.icon
                      return (
                        <div key={filter.type} className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded ${filter.color}`}></div>
                          <IconComponent className="h-3 w-3 text-white" />
                          <span className="text-white text-xs">{filter.label}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Compass */}
                <div className="absolute top-4 right-4 bg-slate-800/90 rounded-full p-2 backdrop-blur-md">
                  <div className="relative w-12 h-12">
                    <Navigation className="h-full w-full text-white" />
                    <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 text-white text-xs font-bold">N</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Building Details Panel */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 rounded-lg border border-slate-700/50 p-6 backdrop-blur-md sticky top-4">
              {selectedBuilding ? (
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`p-2 rounded-lg ${selectedBuilding.color}`}>
                      <selectedBuilding.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{selectedBuilding.name}</h3>
                      <span className="text-sm text-slate-300 capitalize">{selectedBuilding.type}</span>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 text-sm mb-4">{selectedBuilding.description}</p>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-2">Facilities:</h4>
                    <div className="space-y-1">
                      {selectedBuilding.facilities.map((facility, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                          <span className="text-slate-300 text-sm">{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 p-3 bg-blue-600/20 border border-blue-600/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Info className="h-4 w-4 text-blue-400" />
                      <span className="text-blue-300 text-sm">Click other buildings to explore</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="p-4 bg-slate-700/50 rounded-lg mb-4">
                    <MapPin className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                    <h3 className="text-white font-semibold mb-2">Explore Campus</h3>
                    <p className="text-slate-300 text-sm">Click on any building to learn more about its facilities and resources.</p>
                  </div>
                  
                  <div className="space-y-2 text-left">
                    <h4 className="text-white font-semibold">Quick Stats:</h4>
                    <div className="text-slate-300 text-sm space-y-1">
                      <div>🏢 {buildings.filter(b => b.type === 'academic').length} Academic Buildings</div>
                      <div>🏠 {buildings.filter(b => b.type === 'residential').length} Residential Facilities</div>
                      <div>🎯 {buildings.filter(b => b.type === 'recreational').length} Recreation Centers</div>
                      <div>🚗 {buildings.filter(b => b.type === 'service').length} Service Buildings</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Access Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Zap, title: 'ECE Building', desc: 'Main engineering hub', color: 'from-blue-600 to-blue-700' },
            { icon: BookOpen, title: 'Library', desc: 'Study & research', color: 'from-green-600 to-green-700' },
            { icon: Settings, title: 'Research Labs', desc: 'Advanced facilities', color: 'from-purple-600 to-purple-700' },
            { icon: Wifi, title: 'Campus WiFi', desc: 'ECE-Guest network', color: 'from-orange-600 to-orange-700' }
          ].map((item, index) => (
            <div key={index} className="bg-slate-800/50 rounded-lg border border-slate-700/50 p-4 backdrop-blur-md hover:bg-slate-700/50 transition-colors cursor-pointer">
              <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-3`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-1">{item.title}</h3>
              <p className="text-slate-300 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CampusMap