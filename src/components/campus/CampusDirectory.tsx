'use client'

import React from 'react'
import { MapPin, Phone, Clock, Globe, Mail, Navigation } from 'lucide-react'

interface DirectoryEntry {
  name: string
  building: string
  room?: string
  phone?: string
  email?: string
  hours?: string
  website?: string
  description: string
  category: 'academic' | 'administrative' | 'service' | 'emergency'
}

const CampusDirectory: React.FC = () => {
  const directoryEntries: DirectoryEntry[] = [
    // Academic Departments
    {
      name: 'ECE Department Office',
      building: 'ECE Engineering Building',
      room: 'Room 201',
      phone: '(555) 123-4567',
      email: 'info@ece.university.edu',
      hours: 'Mon-Fri 8:00 AM - 5:00 PM',
      website: 'ece.university.edu',
      description: 'Main department office for Electrical and Computer Engineering',
      category: 'academic'
    },
    {
      name: 'ECE Academic Advising',
      building: 'ECE Engineering Building',
      room: 'Room 105',
      phone: '(555) 123-4568',
      email: 'advising@ece.university.edu',
      hours: 'Mon-Fri 9:00 AM - 4:00 PM',
      description: 'Academic advising for undergraduate and graduate ECE students',
      category: 'academic'
    },
    {
      name: 'Engineering Library',
      building: 'Engineering Library',
      room: 'Main Floor',
      phone: '(555) 123-4569',
      email: 'library@engineering.university.edu',
      hours: '24/7 during semester',
      website: 'library.engineering.university.edu',
      description: 'Specialized engineering library with ECE resources and study spaces',
      category: 'academic'
    },
    
    // Administrative Services
    {
      name: 'Student Services Center',
      building: 'ECE Student Center',
      room: 'Room 150',
      phone: '(555) 123-4570',
      email: 'studentservices@university.edu',
      hours: 'Mon-Fri 8:30 AM - 5:00 PM',
      description: 'Registration, transcripts, financial aid, and general student support',
      category: 'administrative'
    },
    {
      name: 'Career Services - Engineering',
      building: 'ECE Student Center',
      room: 'Room 200',
      phone: '(555) 123-4571',
      email: 'careers@ece.university.edu',
      hours: 'Mon-Fri 9:00 AM - 5:00 PM',
      website: 'careers.ece.university.edu',
      description: 'Career counseling, internship placement, and job search assistance for ECE students',
      category: 'administrative'
    },
    
    // Services
    {
      name: 'Engineering Café',
      building: 'Engineering Café',
      phone: '(555) 123-4572',
      hours: 'Mon-Fri 7:00 AM - 6:00 PM, Sat-Sun 9:00 AM - 4:00 PM',
      description: 'Coffee, light meals, and study space for the ECE community',
      category: 'service'
    },
    {
      name: 'IT Help Desk - Engineering',
      building: 'ECE Engineering Building',
      room: 'Room B15',
      phone: '(555) 123-4573',
      email: 'ithelp@ece.university.edu',
      hours: 'Mon-Fri 8:00 AM - 8:00 PM, Sat-Sun 10:00 AM - 4:00 PM',
      description: 'Technical support for engineering software, network access, and computing resources',
      category: 'service'
    },
    {
      name: 'Maker Space',
      building: 'Innovation Maker Space',
      phone: '(555) 123-4574',
      email: 'makerspace@ece.university.edu',
      hours: '24/7 with student ID access',
      website: 'makerspace.ece.university.edu',
      description: '3D printing, PCB fabrication, electronics prototyping, and project workspace',
      category: 'service'
    },
    
    // Emergency Services
    {
      name: 'Campus Security',
      building: 'Security Office',
      phone: '(555) 911-SAFE',
      email: 'security@university.edu',
      hours: '24/7',
      description: 'Emergency response, campus safety, and security services',
      category: 'emergency'
    },
    {
      name: 'Campus Health Services',
      building: 'Health Center',
      phone: '(555) 123-4575',
      email: 'health@university.edu',
      hours: 'Mon-Fri 8:00 AM - 6:00 PM, Weekends 10:00 AM - 2:00 PM',
      description: 'Medical services, counseling, and health resources for students',
      category: 'emergency'
    }
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic': return 'border-blue-600 bg-blue-50'
      case 'administrative': return 'border-green-600 bg-green-50'
      case 'service': return 'border-purple-600 bg-purple-50'
      case 'emergency': return 'border-red-600 bg-red-50'
      default: return 'border-gray-600 bg-gray-50'
    }
  }

  const getCategoryTextColor = (category: string) => {
    switch (category) {
      case 'academic': return 'text-blue-800'
      case 'administrative': return 'text-green-800'
      case 'service': return 'text-purple-800'
      case 'emergency': return 'text-red-800'
      default: return 'text-gray-800'
    }
  }

  const categories = [
    { key: 'academic', label: 'Academic', count: directoryEntries.filter(e => e.category === 'academic').length },
    { key: 'administrative', label: 'Administrative', count: directoryEntries.filter(e => e.category === 'administrative').length },
    { key: 'service', label: 'Services', count: directoryEntries.filter(e => e.category === 'service').length },
    { key: 'emergency', label: 'Emergency', count: directoryEntries.filter(e => e.category === 'emergency').length }
  ]

  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-green-600 to-green-700 rounded-lg">
          <Navigation className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Campus Directory</h3>
          <p className="text-slate-300">Important contacts and locations</p>
        </div>
      </div>

      {/* Category Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {categories.map(category => (
          <div key={category.key} className={`p-3 rounded-lg border-l-4 ${getCategoryColor(category.key)}`}>
            <div className={`text-sm font-medium ${getCategoryTextColor(category.key)}`}>
              {category.label}
            </div>
            <div className={`text-2xl font-bold ${getCategoryTextColor(category.key)}`}>
              {category.count}
            </div>
          </div>
        ))}
      </div>

      {/* Directory Entries */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {directoryEntries.map((entry, index) => (
          <div key={index} className={`p-4 rounded-lg border-l-4 ${getCategoryColor(entry.category)} hover:bg-slate-700/20 transition-colors`}>
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
              <div className="flex-1">
                <h4 className="text-white font-semibold text-lg mb-1">{entry.name}</h4>
                <p className="text-slate-300 text-sm mb-2">{entry.description}</p>
                
                <div className="space-y-1 text-sm">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <MapPin className="h-4 w-4" />
                    <span>{entry.building}{entry.room && `, ${entry.room}`}</span>
                  </div>
                  
                  {entry.hours && (
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Clock className="h-4 w-4" />
                      <span>{entry.hours}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-2 lg:text-right">
                {entry.phone && (
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${entry.phone}`} className="hover:text-blue-400 transition-colors">
                      {entry.phone}
                    </a>
                  </div>
                )}
                
                {entry.email && (
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${entry.email}`} className="hover:text-blue-400 transition-colors">
                      {entry.email}
                    </a>
                  </div>
                )}
                
                {entry.website && (
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Globe className="h-4 w-4" />
                    <a href={`https://${entry.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                      {entry.website}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Emergency Notice */}
      <div className="mt-6 p-4 bg-red-900/20 border border-red-600/30 rounded-lg">
        <div className="flex items-center space-x-2">
          <Phone className="h-5 w-5 text-red-400" />
          <span className="text-red-300 font-semibold">Emergency: Call (555) 911-SAFE or 911</span>
        </div>
        <p className="text-red-200 text-sm mt-1">
          For immediate assistance with campus emergencies, security issues, or medical situations.
        </p>
      </div>
    </div>
  )
}

export default CampusDirectory