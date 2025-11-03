'use client'

import React, { useState, useRef } from 'react'
import { MapPin, Navigation, Search, Info, Zap, Building, Wifi, Car, Coffee, BookOpen, Users, Settings, Phone, Globe, Mail } from 'lucide-react'

interface Building {
  id: string
  name: string
  nameGreek?: string
  type: 'academic' | 'research' | 'administrative' | 'service' | 'library' | 'entrance'
  x: number // Percentage from left
  y: number // Percentage from top
  width: number
  height: number
  description: string
  facilities: string[]
  laboratories?: string[]
  floors?: string[]
  icon: React.ComponentType<{ className?: string }>
  color: string
  phone?: string
  email?: string
}

interface MapFilter {
  type: string
  label: string
  color: string
  icon: React.ComponentType<{ className?: string }>
  active: boolean
}

const NTUACampusMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [mapFilters, setMapFilters] = useState<MapFilter[]>([
    { type: 'academic', label: 'Academic Buildings', color: 'bg-blue-600', icon: BookOpen, active: true },
    { type: 'research', label: 'Research Labs', color: 'bg-purple-600', icon: Settings, active: true },
    { type: 'administrative', label: 'Administration', color: 'bg-orange-600', icon: Building, active: true },
    { type: 'library', label: 'Libraries', color: 'bg-green-600', icon: BookOpen, active: true },
    { type: 'service', label: 'Services', color: 'bg-gray-600', icon: Coffee, active: true }
  ])

  const buildings: Building[] = [
    // New ECE Building (Main Building - North)
    {
      id: 'new-ece-building',
      name: 'New ECE Building',
      nameGreek: 'Νέο Κτίριο ΣΗΜΜΥ',
      type: 'academic',
      x: 30,
      y: 20,
      width: 25,
      height: 20,
      description: 'Main ECE building housing secretariats, administrative services, modern lecture halls, and research laboratories. Located in the northern part of Zografou Campus.',
      facilities: [
        'Undergraduate Secretariat (Γ.1.1)',
        'Graduate Secretariat (Γ.1.2)', 
        'Techno-Economic Systems Secretariat (Γ.1.3)',
        'Communication Office (Γ.2.4)',
        'Financial Office (Γ.2.1, Γ.2.4)',
        'Modern Lecture Halls',
        'Computer Labs',
        'WiFi Coverage'
      ],
      laboratories: [
        'Computing Systems Laboratory (CSLab)',
        'Microcomputer and Digital Systems Lab',
        'Software Engineering Lab',
        'Artificial Intelligence and Learning Systems (AILS)',
        'Knowledge and Database Systems Lab'
      ],
      floors: [
        'Ground Floor: Main Entrance, Reception',
        '1st Floor: Undergraduate & Graduate Secretariats',
        '2nd Floor: Administrative Offices',
        'Upper Floors: Faculty Offices & Research Labs'
      ],
      icon: Zap,
      color: 'bg-blue-600',
      phone: '210-772-3995',
      email: 'secreta@ece.ntua.gr'
    },

    // Old ECE Building (South)
    {
      id: 'old-ece-building',
      name: 'Old ECE Building',
      nameGreek: 'Παλαιό Κτίριο ΣΗΜΜΥ',
      type: 'academic',
      x: 35,
      y: 55,
      width: 20,
      height: 18,
      description: 'Historic ECE building in the southern part of campus. Houses traditional laboratories, faculty offices, and specialized research facilities.',
      facilities: [
        'Traditional Lecture Halls',
        'Electronics Laboratories',
        'High Voltage Laboratory',
        'Faculty Offices',
        'Research Workshops',
        'Equipment Storage'
      ],
      laboratories: [
        'Electronics Laboratory',
        'High Voltages Laboratory',
        'Electric Machines and Power Electronics',
        'Electrical Materials Laboratory',
        'Microelectronics and Electronic Sensors',
        'Control Systems Laboratory'
      ],
      floors: [
        'Basement: Heavy Equipment Labs',
        'Ground Floor: Electronics Labs',
        '1st Floor: Faculty Offices',
        'Upper Floors: Specialized Research Labs'
      ],
      icon: Building,
      color: 'bg-blue-600',
      phone: '210-772-2000'
    },

    // ICCS Building (Institute of Communication and Computer Systems)
    {
      id: 'iccs-building',
      name: 'ICCS Building',
      nameGreek: 'Κτίριο ΕΜΕΚ',
      type: 'research',
      x: 60,
      y: 25,
      width: 18,
      height: 16,
      description: 'Institute of Communication and Computer Systems - Advanced research facility for cutting-edge technology development and innovation.',
      facilities: [
        'Advanced Research Labs',
        'Supercomputing Facilities',
        'Conference Rooms',
        'Innovation Incubator',
        'Industry Collaboration Spaces'
      ],
      laboratories: [
        'BIOmedical Simulations and IMaging (BIOSIM)',
        'In Silico Oncology Group',
        'Intelligent Communications and Broadband Networks (ICBNet)',
        'Computer Vision, Speech Communication',
        'Information Management Unit'
      ],
      icon: Settings,
      color: 'bg-purple-600',
      email: 'info@iccs.gr'
    },

    // Central Library
    {
      id: 'central-library',
      name: 'NTUA Central Library',
      nameGreek: 'Κεντρική Βιβλιοθήκη ΕΜΠ',
      type: 'library',
      x: 45,
      y: 40,
      width: 15,
      height: 12,
      description: 'Central library with extensive ECE collections, digital resources, study spaces, and the tele-education room for remote learning.',
      facilities: [
        'ECE Book Collections',
        'Digital Library Resources',
        'Study Rooms',
        'Tele-education Room',
        'Computer Terminals',
        '24/7 Access Areas',
        'Quiet Study Zones',
        'Group Study Rooms'
      ],
      icon: BookOpen,
      color: 'bg-green-600',
      phone: '210-772-1000'
    },

    // Electromagnetics and Antennas Lab Building
    {
      id: 'electromagnetics-building',
      name: 'Electromagnetics Research Center',
      nameGreek: 'Κέντρο Ερευνών Ηλεκτρομαγνητισμού',
      type: 'research',
      x: 15,
      y: 35,
      width: 16,
      height: 14,
      description: 'Specialized facility for electromagnetic research, antenna testing, and RF/microwave laboratories.',
      facilities: [
        'Anechoic Chambers',
        'RF/Microwave Test Equipment',
        'Antenna Ranges',
        'EMC Testing Facility',
        'Specialized Measurement Labs'
      ],
      laboratories: [
        'Mobile Radiocommunications Lab',
        'Microwave and Fiber Optics Telecommunications',
        'Photonics Communications Lab',
        'Radar Systems & Remote Sensing',
        'Wireless Telecommunications Lab'
      ],
      icon: Zap,
      color: 'bg-purple-600'
    },

    // Biomedical Engineering Center
    {
      id: 'biomedical-center',
      name: 'Biomedical Engineering Center',
      nameGreek: 'Κέντρο Βιοϊατρικής Τεχνολογίας',
      type: 'research',
      x: 65,
      y: 50,
      width: 14,
      height: 12,
      description: 'State-of-the-art biomedical research facilities focusing on medical imaging, biophysics, and health technology.',
      facilities: [
        'Medical Imaging Systems',
        'Biophysics Laboratories',
        'Signal Processing Labs',
        'Clinical Collaboration Rooms',
        'Specialized Medical Equipment'
      ],
      laboratories: [
        'Biomedical Optics and Applied Biophysics',
        'Biomedical Engineering Lab',
        'BIOmedical Simulations and IMaging (BIOSIM)',
        'In Silico Oncology Research Group'
      ],
      icon: Settings,
      color: 'bg-purple-600'
    },

    // Student Services Building
    {
      id: 'student-services',
      name: 'Student Services Center',
      nameGreek: 'Κέντρο Φοιτητικών Υπηρεσιών',
      type: 'administrative',
      x: 20,
      y: 60,
      width: 12,
      height: 10,
      description: 'Central hub for student administrative services, including registration, financial aid, and student support.',
      facilities: [
        'Student Registration',
        'Financial Aid Office',
        'Academic Records',
        'Student Counseling',
        'International Student Services'
      ],
      icon: Users,
      color: 'bg-orange-600',
      phone: '210-772-1234'
    },

    // Main Entrance - Katechaki Gate
    {
      id: 'katechaki-gate',
      name: 'Katechaki Main Entrance',
      nameGreek: 'Κύρια Είσοδος Κατεχάκη',
      type: 'entrance',
      x: 5,
      y: 25,
      width: 8,
      height: 6,
      description: 'Main campus entrance accessible by Metro (Katechaki station) and bus lines 140, 242. Security checkpoint and visitor information.',
      facilities: [
        'Security Checkpoint',
        'Visitor Information',
        'Bus Stop (Lines 140, 242)',
        'Metro Connection (Katechaki)',
        'Parking Information'
      ],
      icon: MapPin,
      color: 'bg-gray-600'
    },

    // Zografou Gate
    {
      id: 'zografou-gate',
      name: 'Zografou Gate',
      nameGreek: 'Πύλη Ζωγράφου',
      type: 'entrance',
      x: 75,
      y: 70,
      width: 8,
      height: 6,
      description: 'Secondary entrance on Iroon Polytechniou Street. Limited car access (07:00-09:00, 14:00-16:00). Bus connections available.',
      facilities: [
        'Limited Vehicle Access',
        'Bus Connections (Lines 230, 608)',
        'Pedestrian Access',
        'Security Monitoring'
      ],
      icon: MapPin,
      color: 'bg-gray-600'
    },

    // Parking Areas
    {
      id: 'main-parking',
      name: 'Main Parking Area',
      nameGreek: 'Κύριος Χώρος Στάθμευσης',
      type: 'service',
      x: 10,
      y: 45,
      width: 12,
      height: 8,
      description: 'Primary parking facility for students, faculty, and visitors. Multiple zones with designated areas for different user groups.',
      facilities: [
        'Student Parking',
        'Faculty Parking', 
        'Visitor Parking',
        'Motorcycle Parking',
        'Security Patrols'
      ],
      icon: Car,
      color: 'bg-gray-600'
    },

    // Cafeteria
    {
      id: 'campus-cafeteria',
      name: 'Campus Cafeteria',
      nameGreek: 'Καφετέρια Πανεπιστημιούπολης',
      type: 'service',
      x: 50,
      y: 65,
      width: 10,
      height: 8,
      description: 'Main dining facility serving the ECE community with affordable meals, coffee, and study spaces.',
      facilities: [
        'Daily Meals',
        'Coffee & Beverages',
        'Seating Areas',
        'WiFi Access',
        'Outdoor Seating'
      ],
      icon: Coffee,
      color: 'bg-gray-600'
    }
  ]

  const filteredBuildings = buildings.filter(building => {
    const matchesFilter = mapFilters.find(f => f.type === building.type)?.active
    const matchesSearch = searchQuery === '' || 
      building.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (building.nameGreek && building.nameGreek.includes(searchQuery)) ||
      building.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (building.laboratories && building.laboratories.some(lab => 
        lab.toLowerCase().includes(searchQuery.toLowerCase())
      ))
    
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
              <h1 className="text-3xl font-bold text-white">NTUA ECE Campus Map</h1>
              <p className="text-slate-300">School of Electrical and Computer Engineering - Zografou Campus</p>
              <p className="text-slate-400 text-sm">9, Iroon Polytechniou St, Athens 157 72</p>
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
                  placeholder="Search buildings, laboratories, and facilities..."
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
                className="relative w-full h-96 lg:h-[600px] overflow-hidden"
                style={{
                  backgroundColor: '#e8f5e8',
                  backgroundImage: `
                    radial-gradient(circle at 20% 20%, rgba(34, 139, 34, 0.1) 0%, transparent 50%),
                    radial-gradient(circle at 80% 30%, rgba(0, 100, 0, 0.05) 0%, transparent 50%),
                    radial-gradient(circle at 40% 80%, rgba(34, 139, 34, 0.08) 0%, transparent 50%),
                    linear-gradient(45deg, #f0f8f0 0%, #e8f5e8 50%, #f0f8f0 100%)
                  `
                }}
              >
                {/* Campus Pathways - NTUA Layout */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  {/* Main campus ring road */}
                  <ellipse
                    cx="50%"
                    cy="50%"
                    rx="40%"
                    ry="35%"
                    stroke="#b0b0b0"
                    strokeWidth="6"
                    fill="none"
                    opacity="0.7"
                  />
                  {/* North-South connection */}
                  <path
                    d="M 50% 10% L 50% 90%"
                    stroke="#b0b0b0"
                    strokeWidth="4"
                    opacity="0.6"
                  />
                  {/* East-West connection */}
                  <path
                    d="M 10% 50% L 90% 50%"
                    stroke="#b0b0b0"
                    strokeWidth="4"
                    opacity="0.6"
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
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <div className="bg-slate-800/95 text-white text-xs px-3 py-1 rounded-md shadow-lg backdrop-blur-sm border border-slate-600">
                          <div className="font-semibold">{building.name}</div>
                          {building.nameGreek && (
                            <div className="text-slate-300 text-xs">{building.nameGreek}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-slate-800/90 rounded-lg p-3 backdrop-blur-md max-w-xs">
                  <div className="flex items-center space-x-2 mb-2">
                    <Navigation className="h-4 w-4 text-white" />
                    <span className="text-white text-sm font-medium">NTUA Zografou Campus</span>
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
                  <div className="mt-2 pt-2 border-t border-slate-600">
                    <div className="text-xs text-slate-300">
                      <div>📍 New ECE: North Campus</div>
                      <div>📍 Old ECE: South Campus</div>
                    </div>
                  </div>
                </div>

                {/* Compass */}
                <div className="absolute top-4 right-4 bg-slate-800/90 rounded-full p-2 backdrop-blur-md">
                  <div className="relative w-12 h-12">
                    <Navigation className="h-full w-full text-white" />
                    <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 text-white text-xs font-bold">N</span>
                  </div>
                </div>

                {/* Campus Info */}
                <div className="absolute top-4 left-4 bg-blue-900/90 rounded-lg p-3 backdrop-blur-md">
                  <div className="text-white text-sm">
                    <div className="font-bold">NTUA ECE School</div>
                    <div className="text-blue-200 text-xs">Established 1837</div>
                    <div className="text-blue-200 text-xs">25 Research Labs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Building Details Panel */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 rounded-lg border border-slate-700/50 p-6 backdrop-blur-md sticky top-4">
              {selectedBuilding ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${selectedBuilding.color}`}>
                      <selectedBuilding.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{selectedBuilding.name}</h3>
                      {selectedBuilding.nameGreek && (
                        <p className="text-sm text-slate-300">{selectedBuilding.nameGreek}</p>
                      )}
                      <span className="text-sm text-blue-400 capitalize">{selectedBuilding.type}</span>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 text-sm">{selectedBuilding.description}</p>
                  
                  {/* Contact Info */}
                  {(selectedBuilding.phone || selectedBuilding.email) && (
                    <div className="bg-slate-700/50 rounded-lg p-3">
                      <h4 className="text-white font-semibold mb-2 text-sm">Contact:</h4>
                      {selectedBuilding.phone && (
                        <div className="flex items-center space-x-2 mb-1">
                          <Phone className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-300 text-sm">{selectedBuilding.phone}</span>
                        </div>
                      )}
                      {selectedBuilding.email && (
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-300 text-sm">{selectedBuilding.email}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Facilities */}
                  <div>
                    <h4 className="text-white font-semibold mb-2">Facilities:</h4>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {selectedBuilding.facilities.map((facility, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-slate-300 text-sm">{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Laboratories */}
                  {selectedBuilding.laboratories && selectedBuilding.laboratories.length > 0 && (
                    <div>
                      <h4 className="text-white font-semibold mb-2">Research Laboratories:</h4>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {selectedBuilding.laboratories.map((lab, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <Settings className="h-3 w-3 text-purple-400 mt-1 flex-shrink-0" />
                            <span className="text-slate-300 text-sm">{lab}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Floors */}
                  {selectedBuilding.floors && selectedBuilding.floors.length > 0 && (
                    <div>
                      <h4 className="text-white font-semibold mb-2">Floor Layout:</h4>
                      <div className="space-y-1">
                        {selectedBuilding.floors.map((floor, index) => (
                          <div key={index} className="text-slate-300 text-sm">
                            {floor}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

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
                    <h3 className="text-white font-semibold mb-2">Explore NTUA ECE Campus</h3>
                    <p className="text-slate-300 text-sm">Click on any building to learn more about NTUA's world-class facilities and research laboratories.</p>
                  </div>
                  
                  <div className="space-y-2 text-left">
                    <h4 className="text-white font-semibold">Campus Overview:</h4>
                    <div className="text-slate-300 text-sm space-y-1">
                      <div>🏢 2 Main ECE Buildings</div>
                      <div>🔬 25+ Research Laboratories</div>
                      <div>📚 Specialized Libraries</div>
                      <div>🚇 Metro Accessible (Katechaki)</div>
                      <div>🅿️ On-campus Parking</div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-600">
                      <h4 className="text-white font-semibold mb-2">Transportation:</h4>
                      <div className="text-slate-300 text-xs space-y-1">
                        <div>🚇 Metro: Katechaki Station</div>
                        <div>🚌 Bus: 140, 230, 242, 608</div>
                        <div>🚗 Main Gates: Katechaki, Zografou</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Access Cards - NTUA Specific */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Zap, title: 'New ECE Building', desc: 'Main administrative hub', color: 'from-blue-600 to-blue-700' },
            { icon: Settings, title: 'Research Labs', desc: '25+ active laboratories', color: 'from-purple-600 to-purple-700' },
            { icon: BookOpen, title: 'Central Library', desc: 'Digital & physical resources', color: 'from-green-600 to-green-700' },
            { icon: Globe, title: 'ICCS Institute', desc: 'Innovation & research center', color: 'from-orange-600 to-orange-700' }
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

export default NTUACampusMap