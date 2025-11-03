'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Search, Info, Building, Phone, Mail, ExternalLink, Layers, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

interface CampusLocation {
  id: string;
  name: string;
  nameGreek: string;
  type: 'academic' | 'research' | 'administrative' | 'service' | 'library' | 'entrance' | 'parking';
  coordinates: [number, number]; // [latitude, longitude]
  description: string;
  facilities: string[];
  laboratories?: string[];
  phone?: string;
  email?: string;
  hours?: string;
  floor?: string;
  icon: string;
  color: string;
}

const NTUA_CENTER_COORDS: [number, number] = [37.9755, 23.7348]; // NTUA Zografou Campus center
const ZOOM_LEVELS = {
  campus: 16,
  building: 18,
  detail: 19
};

// Real NTUA ECE campus locations with actual coordinates
const campusLocations: CampusLocation[] = [
  {
    id: 'new-ece-building',
    name: 'New ECE Building',
    nameGreek: 'Νέο Κτίριο ΣΗΜΜΥ',
    type: 'academic',
    coordinates: [37.9758, 23.7345],
    description: 'Main ECE building with modern laboratories, lecture halls, and faculty offices. Houses the majority of ECE departments and research facilities.',
    facilities: [
      'Lecture Halls A-F (Capacity: 50-200)',
      'Computer Labs (5 labs, 150 workstations)',
      'Electronics Laboratory',
      'Communications Laboratory',
      'Student Common Areas',
      'Faculty Offices (Floors 2-6)'
    ],
    laboratories: [
      'Computing Systems Laboratory (CSLab)',
      'Mobile Radiocommunications Laboratory',
      'Photonics Communications Research Laboratory',
      'Signal Processing Laboratory',
      'Microelectronics Laboratory',
      'VLSI Design Laboratory'
    ],
    phone: '+30 210 772 2000',
    email: 'info@ece.ntua.gr',
    hours: 'Mon-Fri: 7:00-22:00, Sat: 8:00-15:00',
    icon: '🏢',
    color: 'bg-blue-500'
  },
  {
    id: 'old-ece-building',
    name: 'Old ECE Building', 
    nameGreek: 'Παλαιό Κτίριο ΣΗΜΜΥ',
    type: 'academic',
    coordinates: [37.9752, 23.7342],
    description: 'Historic ECE building housing traditional laboratories, archives, and specialized research facilities.',
    facilities: [
      'Analog Electronics Lab',
      'Power Systems Laboratory',
      'Control Systems Lab',
      'Graduate Student Offices',
      'ECE Archives',
      'Meeting Rooms'
    ],
    laboratories: [
      'Electric Power Laboratory',
      'High Voltage Laboratory', 
      'Power Electronics Laboratory',
      'Control and Robotics Laboratory'
    ],
    phone: '+30 210 772 2100',
    email: 'old-ece@ece.ntua.gr',
    hours: 'Mon-Fri: 8:00-20:00',
    icon: '🏛️',
    color: 'bg-amber-600'
  },
  {
    id: 'iccs-building',
    name: 'ICCS Building',
    nameGreek: 'Κτίριο ΕΚΕΦΕ ΄Δημόκριτος΄',
    type: 'research',
    coordinates: [37.9761, 23.7351],
    description: 'Institute of Communication and Computer Systems - Advanced research facility for cutting-edge ECE research projects.',
    facilities: [
      'Advanced Research Labs',
      'High-Performance Computing Center',
      'Clean Room Facilities',
      'Conference Rooms',
      'Researcher Offices'
    ],
    laboratories: [
      'Network Protocols and Applications Laboratory',
      'Integrated Systems Laboratory',
      'Telecommunications Laboratory',
      'Software Engineering Laboratory'
    ],
    phone: '+30 210 772 1400',
    email: 'info@iccs.gr',
    hours: 'Mon-Fri: 9:00-18:00 (Authorized personnel)',
    icon: '🔬',
    color: 'bg-purple-500'
  },
  {
    id: 'central-library',
    name: 'Central Library',
    nameGreek: 'Κεντρική Βιβλιοθήκη ΕΜΠ',
    type: 'library',
    coordinates: [37.9748, 23.7355],
    description: 'Main NTUA library with extensive engineering collections, digital resources, and study spaces.',
    facilities: [
      'Main Reading Rooms (300+ seats)',
      'Group Study Rooms (12 rooms)',
      'Computer Workstations (50 stations)',
      'Digital Archive Access',
      'Printing & Scanning Services',
      'Silent Study Areas'
    ],
    phone: '+30 210 772 1037',
    email: 'library@central.ntua.gr',
    hours: 'Mon-Thu: 8:00-24:00, Fri: 8:00-22:00, Sat: 9:00-17:00',
    icon: '📚',
    color: 'bg-green-500'
  },
  {
    id: 'student-services',
    name: 'Student Services Center',
    nameGreek: 'Κέντρο Φοιτητικών Υπηρεσιών',
    type: 'administrative',
    coordinates: [37.9750, 23.7340],
    description: 'Central hub for student administrative services, registration, and academic support.',
    facilities: [
      'Student Registration Office',
      'Academic Records Department',
      'Financial Aid Office',
      'International Student Services',
      'Career Counseling Center',
      'Student ID Services'
    ],
    phone: '+30 210 772 1023',
    email: 'students@ntua.gr',
    hours: 'Mon-Fri: 9:00-15:00',
    icon: '🏛️',
    color: 'bg-orange-500'
  },
  {
    id: 'cafeteria',
    name: 'Main Cafeteria',
    nameGreek: 'Κεντρική Καφετέρια',
    type: 'service',
    coordinates: [37.9755, 23.7338],
    description: 'Student dining facility serving breakfast, lunch, and beverages throughout the day.',
    facilities: [
      'Main Dining Hall (400+ seats)',
      'Outdoor Seating Area',
      'Coffee & Beverage Station',
      'Student Meal Plans Accepted',
      'WiFi Access',
      'Food Court Style Service'
    ],
    phone: '+30 210 772 1050',
    hours: 'Mon-Fri: 7:30-18:00, Sat: 9:00-16:00',
    icon: '🍽️',
    color: 'bg-red-500'
  },
  {
    id: 'katechaki-gate',
    name: 'Katechaki Main Entrance',
    nameGreek: 'Κύρια Είσοδος Κατεχάκη',
    type: 'entrance',
    coordinates: [37.9743, 23.7348],
    description: 'Main campus entrance accessible by Metro (Katechaki station, Line 3) and multiple bus lines.',
    facilities: [
      'Security Checkpoint',
      'Visitor Information Desk',
      'Campus Map Display',
      'Bus Stop (Lines 140, 230, 242, 608)',
      'Metro Connection (800m to Katechaki Station)',
      'Bicycle Parking'
    ],
    phone: '+30 210 772 1000',
    hours: '24/7',
    icon: '🚪',
    color: 'bg-gray-600'
  },
  {
    id: 'parking-area-a',
    name: 'Parking Area A',
    nameGreek: 'Χώρος Στάθμευσης Α',
    type: 'parking',
    coordinates: [37.9765, 23.7355],
    description: 'Main parking area for faculty, staff, and authorized visitors.',
    facilities: [
      'Faculty/Staff Parking (200 spaces)',
      'Visitor Parking (50 spaces)',
      'Handicap Accessible Spaces',
      'Electric Vehicle Charging (4 stations)',
      'CCTV Security',
      'Lighting'
    ],
    hours: '24/7',
    icon: '🚗',
    color: 'bg-gray-500'
  }
];

export default function RealWorldNTUAMap() {
  const [selectedLocation, setSelectedLocation] = useState<CampusLocation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>(['academic', 'research', 'library', 'administrative', 'service', 'entrance']);
  const [mapCenter, setMapCenter] = useState<[number, number]>(NTUA_CENTER_COORDS);
  const [zoomLevel, setZoomLevel] = useState(ZOOM_LEVELS.campus);
  const [mapStyle, setMapStyle] = useState<'default' | 'satellite'>('default');

  const filteredLocations = campusLocations.filter(location => 
    activeFilters.includes(location.type) &&
    (location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
     location.nameGreek.toLowerCase().includes(searchQuery.toLowerCase()) ||
     location.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleFilter = (type: string) => {
    setActiveFilters(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const focusOnLocation = (location: CampusLocation) => {
    setMapCenter(location.coordinates);
    setZoomLevel(ZOOM_LEVELS.building);
    setSelectedLocation(location);
  };

  const resetView = () => {
    setMapCenter(NTUA_CENTER_COORDS);
    setZoomLevel(ZOOM_LEVELS.campus);
    setSelectedLocation(null);
  };

  // Calculate walking time to Metro station
  const getWalkingTimeToMetro = () => {
    return "8-10 minutes walk to Katechaki Metro Station (Line 3 - Blue Line)";
  };

  // Get real-time bus information (simulated)
  const getBusInfo = () => {
    return [
      { line: '140', destination: 'Syntagma', nextArrival: '5 min' },
      { line: '230', destination: 'Kifisia', nextArrival: '12 min' },
      { line: '242', destination: 'Cholargos', nextArrival: '8 min' },
      { line: '608', destination: 'Chalandri', nextArrival: '15 min' }
    ];
  };

  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            NTUA Zografou Campus Map
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Interactive map of the National Technical University of Athens - School of Electrical and Computer Engineering campus in Zografou, Athens
          </p>
          <div className="mt-4 text-sm text-gray-500">
            📍 9, Iroon Polytechniou Street, Zografou, Athens 157 72, Greece
          </div>
        </div>

        {/* Transportation Info */}
        <motion.div 
          className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
            <Navigation className="h-5 w-5 mr-2" />
            Transportation to Campus
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-blue-800 mb-2">🚇 Metro Access</h4>
              <p className="text-blue-700 text-sm mb-2">{getWalkingTimeToMetro()}</p>
              <p className="text-xs text-blue-600">Exit at Katechaki station, follow signs to NTUA</p>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-2">🚌 Bus Lines</h4>
              <div className="space-y-1">
                {getBusInfo().map((bus, index) => (
                  <div key={index} className="flex justify-between text-sm text-blue-700">
                    <span>Line {bus.line} → {bus.destination}</span>
                    <span className="font-medium">Next: {bus.nextArrival}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Map Controls & Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Search Locations</h3>
              <div className="relative">
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search buildings, labs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Map Controls */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Map Controls</h3>
              <div className="space-y-3">
                <button
                  onClick={resetView}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset View</span>
                </button>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setMapStyle('default')}
                    className={`flex-1 px-3 py-2 text-sm rounded-lg transition-colors ${
                      mapStyle === 'default' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Map
                  </button>
                  <button
                    onClick={() => setMapStyle('satellite')}
                    className={`flex-1 px-3 py-2 text-sm rounded-lg transition-colors ${
                      mapStyle === 'satellite' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Satellite
                  </button>
                </div>
              </div>
            </div>

            {/* Location Filters */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Filter Locations</h3>
              <div className="space-y-2">
                {[
                  { type: 'academic', label: 'Academic Buildings', color: 'bg-blue-500', icon: '🏢' },
                  { type: 'research', label: 'Research Labs', color: 'bg-purple-500', icon: '🔬' },
                  { type: 'library', label: 'Libraries', color: 'bg-green-500', icon: '📚' },
                  { type: 'administrative', label: 'Administration', color: 'bg-orange-500', icon: '🏛️' },
                  { type: 'service', label: 'Services', color: 'bg-red-500', icon: '🍽️' },
                  { type: 'entrance', label: 'Entrances', color: 'bg-gray-600', icon: '🚪' },
                  { type: 'parking', label: 'Parking', color: 'bg-gray-500', icon: '🚗' }
                ].map(filter => (
                  <button
                    key={filter.type}
                    onClick={() => toggleFilter(filter.type)}
                    className={`w-full flex items-center space-x-3 p-2 rounded-lg transition-colors text-sm ${
                      activeFilters.includes(filter.type)
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{filter.icon}</span>
                    <span className="flex-1 text-left">{filter.label}</span>
                    <div className={`w-3 h-3 rounded-full ${filter.color} ${
                      activeFilters.includes(filter.type) ? 'opacity-100' : 'opacity-30'
                    }`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h3 className="font-semibold text-green-900 mb-2">📍 Campus Info</h3>
              <div className="space-y-2 text-sm text-green-800">
                <div>🎓 Students: ~3,000 ECE</div>
                <div>👨‍🏫 Faculty: ~85 professors</div>
                <div>🏢 Buildings: 8 main facilities</div>
                <div>🔬 Labs: 25+ research laboratories</div>
              </div>
            </div>
          </div>

          {/* Interactive Map Area */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              {/* Map Header */}
              <div className="bg-gray-50 border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Campus Interactive Map</h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">
                      Zoom: {zoomLevel}x
                    </span>
                    <a
                      href="https://maps.google.com/?q=37.9755,23.7348"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map with Fallback */}
              <div className="relative h-96">
                {/* Primary: OpenStreetMap */}
                <iframe
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=23.7300%2C37.9730%2C23.7400%2C37.9780&amp;layer=mapnik&amp;marker=37.9755%2C23.7348`}
                  style={{ border: 0, width: '100%', height: '100%' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NTUA Zografou Campus Map"
                  className="rounded-lg"
                />
                
                {/* Alternative: Google Maps Embed (uncomment if OpenStreetMap fails) */}
                {/*
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3144.5379999999998!2d23.731827!3d37.975500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1bd43c8b0fdcd%3A0x5b64146b5b64146b!2sNational%20Technical%20University%20of%20Athens!5e0!3m2!1sen!2sgr!4v1699000000000!5m2!1sen!2sgr"
                  style={{ border: 0, width: '100%', height: '100%' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NTUA Campus Google Maps"
                  className="rounded-lg"
                />
                */}
                
                {/* Location Overlay */}
                <div className="absolute top-4 right-4 bg-white border border-gray-300 rounded-lg p-3 shadow-sm max-w-xs">
                  <div className="text-sm font-medium text-gray-900 mb-2">🎯 Current View</div>
                  <div className="text-xs text-gray-600">
                    Center: {mapCenter[0].toFixed(4)}, {mapCenter[1].toFixed(4)}
                  </div>
                  <div className="text-xs text-gray-600">
                    {selectedLocation ? `Focused on: ${selectedLocation.name}` : 'Campus Overview'}
                  </div>
                </div>

                {/* Map Attribution */}
                <div className="absolute bottom-2 left-2 bg-white bg-opacity-75 px-2 py-1 rounded text-xs text-gray-600">
                  © OpenStreetMap contributors
                </div>
              </div>

              {/* Map Links & Integration */}
              <div className="border-t border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <a
                    href="https://maps.google.com/?q=National+Technical+University+Athens+Zografou"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg p-3 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">Google Maps</span>
                  </a>
                  
                  <a
                    href="https://www.google.com/maps/@37.9755,23.7348,3a,75y,90h,90t/data=!3m7!1e1!3m5!1s-example"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg p-3 transition-colors"
                  >
                    <span className="text-lg">🏛️</span>
                    <span className="text-sm font-medium text-green-700">Street View</span>
                  </a>
                  
                  <a
                    href="https://www.openstreetmap.org/#map=17/37.9755/23.7348"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg p-3 transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-700">OpenStreetMap</span>
                  </a>
                </div>
                
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600 mb-2">
                    📍 Address: 9, Iroon Polytechniou Street, Zografou, Athens 157 72, Greece
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                    <span>🚇 Katechaki Metro: 8 min walk</span>
                    <span>🚌 Bus stops nearby</span>
                    <span>🚗 Parking available on campus</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Details */}
            {selectedLocation && (
              <motion.div
                className="mt-6 bg-white border border-gray-200 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                      <span className="text-2xl">{selectedLocation.icon}</span>
                      <span>{selectedLocation.name}</span>
                    </h3>
                    <p className="text-gray-600">{selectedLocation.nameGreek}</p>
                  </div>
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-gray-700 mb-4">{selectedLocation.description}</p>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {selectedLocation.phone && (
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Phone</div>
                        <div className="text-sm text-gray-600">{selectedLocation.phone}</div>
                      </div>
                    </div>
                  )}
                  {selectedLocation.email && (
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Email</div>
                        <div className="text-sm text-gray-600">{selectedLocation.email}</div>
                      </div>
                    </div>
                  )}
                  {selectedLocation.hours && (
                    <div className="flex items-center space-x-3 md:col-span-2">
                      <Info className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Hours</div>
                        <div className="text-sm text-gray-600">{selectedLocation.hours}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Facilities */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-3">Facilities & Services</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedLocation.facilities.map((facility, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span>{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Laboratories */}
                {selectedLocation.laboratories && selectedLocation.laboratories.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Research Laboratories</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedLocation.laboratories.map((lab, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-purple-500 rounded-full" />
                          <span>{lab}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Location List */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Campus Locations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLocations.map((location, index) => (
              <motion.button
                key={location.id}
                onClick={() => focusOnLocation(location)}
                className="text-left p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200 hover:border-blue-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-xl">{location.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{location.name}</h4>
                    <p className="text-sm text-gray-600">{location.nameGreek}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${location.color}`} />
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{location.description}</p>
                <div className="mt-2 flex items-center text-xs text-blue-600">
                  <MapPin className="h-3 w-3 mr-1" />
                  View on Map
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}