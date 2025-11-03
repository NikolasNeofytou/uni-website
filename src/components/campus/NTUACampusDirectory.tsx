'use client'

import React from 'react'
import { MapPin, Phone, Clock, Globe, Mail, Navigation } from 'lucide-react'

interface DirectoryEntry {
  name: string
  nameGreek?: string
  building: string
  room?: string
  phone?: string
  email?: string
  hours?: string
  website?: string
  description: string
  category: 'academic' | 'administrative' | 'research' | 'service' | 'emergency'
}

const NTUACampusDirectory: React.FC = () => {
  const directoryEntries: DirectoryEntry[] = [
    // Academic Departments & Secretariats
    {
      name: 'Undergraduate Students Secretariat',
      nameGreek: 'Γραμματεία Προπτυχιακών Φοιτητών',
      building: 'New ECE Building',
      room: '1st Floor, Room Γ.1.1',
      phone: '210-772-3995, 210-772-3999',
      email: 'secreta@ece.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 2:00 PM',
      description: 'Student registration, academic records, certificates, and undergraduate program support',
      category: 'academic'
    },
    {
      name: 'Graduate Students Secretariat',
      nameGreek: 'Γραμματεία Μεταπτυχιακών Φοιτητών',
      building: 'New ECE Building',
      room: '1st Floor, Room Γ.1.2',
      phone: '210-772-4307, 210-772-2224',
      email: 'graduate@ece.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 2:00 PM',
      description: 'Graduate program administration, thesis supervision, and postgraduate services',
      category: 'academic'
    },
    {
      name: 'Production and Management of Energy Secretariat',
      nameGreek: 'Παραγωγή και Διαχείριση Ενέργειας',
      building: 'New ECE Building',
      room: '2nd Floor, Room Γ.2.3',
      phone: '210-772-3655',
      email: 'epminfo@power.ece.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 2:00 PM',
      description: 'Postgraduate program in Energy Production and Management',
      category: 'academic'
    },
    {
      name: 'Data Science and Machine Learning Secretariat',
      nameGreek: 'Επιστήμη Δεδομένων και Μηχανική Μάθηση',
      building: 'New ECE Building',
      room: '2nd Floor, Room Γ.2.3',
      phone: '210-772-2873',
      email: 'dsml-info@ece.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 2:00 PM',
      description: 'Master\'s program in Data Science and Machine Learning',
      category: 'academic'
    },
    {
      name: 'Techno-Economical Systems Secretariat',
      nameGreek: 'Τεχνοοικονομικά Συστήματα',
      building: 'New ECE Building',
      room: '1st Floor, Room Γ.1.3',
      phone: '210-772-2552, 210-772-4317',
      email: 'technoeconomic@epu.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 2:00 PM',
      description: 'Interdisciplinary program combining technology and economics',
      category: 'academic'
    },

    // Administrative Services
    {
      name: 'Communication Office',
      nameGreek: 'Γραφείο Επικοινωνίας',
      building: 'New ECE Building',
      room: '2nd Floor, Room Γ.2.4',
      phone: '210-772-2849',
      email: 'publicity@ece.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 4:00 PM',
      description: 'Public relations, media contact, and school communications',
      category: 'administrative'
    },
    {
      name: 'Financial Office',
      nameGreek: 'Οικονομική Υπηρεσία',
      building: 'New ECE Building',
      room: '2nd Floor, Room Γ.2.1 & Γ.2.4',
      phone: '210-772-2849, 210-772-3919',
      email: 'financial@ece.ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 3:00 PM',
      description: 'Financial administration, budgets, and procurement services',
      category: 'administrative'
    },
    {
      name: 'Gender Equality Office',
      nameGreek: 'Γραφείο Ισότητας των Φύλων',
      building: 'New ECE Building',
      email: 'isotita@ece.ntua.gr',
      hours: 'By appointment',
      description: 'Gender equality policies and support services',
      category: 'administrative'
    },

    // Research Institutes
    {
      name: 'Institute of Communication and Computer Systems (ICCS)',
      nameGreek: 'Ινστιτούτο Επικοινωνιών και Υπολογιστικών Συστημάτων (ΕΜΕΚ)',
      building: 'ICCS Building',
      phone: '210-772-1000',
      email: 'info@iccs.gr',
      website: 'www.iccs.gr',
      hours: 'Mon-Fri 9:00 AM - 5:00 PM',
      description: 'Leading research institute in ICT, innovation, and technology transfer',
      category: 'research'
    },
    {
      name: 'Computing Systems Laboratory (CSLab)',
      nameGreek: 'Εργαστήριο Υπολογιστικών Συστημάτων',
      building: 'New ECE Building',
      email: 'info@cslab.ece.ntua.gr',
      website: 'www.cslab.ece.ntua.gr',
      description: 'Research in computer systems, parallel processing, and high-performance computing',
      category: 'research'
    },
    {
      name: 'Microelectronics Laboratory',
      nameGreek: 'Εργαστήριο Μικροηλεκτρονικής',
      building: 'Old ECE Building',
      email: 'info@mlab.ntua.gr',
      website: 'www.mlab.ntua.gr',
      description: 'Microelectronics, electronic sensors, and integrated circuits research',
      category: 'research'
    },
    {
      name: 'Mobile Radiocommunications Laboratory',
      nameGreek: 'Εργαστήριο Κινητών Ραδιοεπικοινωνιών',
      building: 'Old ECE Building',
      website: 'mobile.ntua.gr',
      description: 'Wireless communications, 5G/6G research, and mobile systems',
      category: 'research'
    },

    // Campus Services
    {
      name: 'NTUA Central Library',
      nameGreek: 'Κεντρική Βιβλιοθήκη ΕΜΠ',
      building: 'Central Library',
      phone: '210-772-1000',
      email: 'library@central.ntua.gr',
      website: 'library.ntua.gr',
      hours: 'Mon-Fri 8:00 AM - 8:00 PM, Weekends 10:00 AM - 4:00 PM',
      description: 'Academic library with extensive ECE collections and digital resources',
      category: 'service'
    },
    {
      name: 'Campus IT Services',
      nameGreek: 'Υπηρεσίες Πληροφορικής Πανεπιστημιούπολης',
      building: 'New ECE Building',
      phone: '210-772-1234',
      email: 'it-help@ntua.gr',
      hours: 'Mon-Fri 8:00 AM - 4:00 PM',
      description: 'Technical support, network services, and computing resources',
      category: 'service'
    },
    {
      name: 'Campus Cafeteria',
      nameGreek: 'Καφετέρια Πανεπιστημιούπολης',
      building: 'Campus Cafeteria',
      phone: '210-772-5000',
      hours: 'Mon-Fri 7:30 AM - 4:00 PM',
      description: 'Dining services, coffee, and social spaces for the academic community',
      category: 'service'
    },

    // Emergency & Security
    {
      name: 'NTUA Campus Security',
      nameGreek: 'Ασφάλεια Πανεπιστημιούπολης ΕΜΠ',
      building: 'Main Gate - Katechaki',
      phone: '210-772-1911',
      email: 'security@ntua.gr',
      hours: '24/7',
      description: 'Campus security, emergency response, and visitor assistance',
      category: 'emergency'
    },
    {
      name: 'NTUA Health Services',
      nameGreek: 'Υγειονομικές Υπηρεσίες ΕΜΠ',
      building: 'Health Center',
      phone: '210-772-1234',
      email: 'health@ntua.gr',
      hours: 'Mon-Fri 9:00 AM - 3:00 PM',
      description: 'Medical services and health support for students and staff',
      category: 'emergency'
    }
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic': return 'border-blue-600 bg-blue-50'
      case 'administrative': return 'border-green-600 bg-green-50'
      case 'research': return 'border-purple-600 bg-purple-50'
      case 'service': return 'border-orange-600 bg-orange-50'
      case 'emergency': return 'border-red-600 bg-red-50'
      default: return 'border-gray-600 bg-gray-50'
    }
  }

  const getCategoryTextColor = (category: string) => {
    switch (category) {
      case 'academic': return 'text-blue-800'
      case 'administrative': return 'text-green-800'
      case 'research': return 'text-purple-800'
      case 'service': return 'text-orange-800'
      case 'emergency': return 'text-red-800'
      default: return 'text-gray-800'
    }
  }

  const categories = [
    { key: 'academic', label: 'Academic', count: directoryEntries.filter(e => e.category === 'academic').length },
    { key: 'administrative', label: 'Administrative', count: directoryEntries.filter(e => e.category === 'administrative').length },
    { key: 'research', label: 'Research', count: directoryEntries.filter(e => e.category === 'research').length },
    { key: 'service', label: 'Services', count: directoryEntries.filter(e => e.category === 'service').length },
    { key: 'emergency', label: 'Emergency', count: directoryEntries.filter(e => e.category === 'emergency').length }
  ]

  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg">
          <Navigation className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">NTUA ECE Directory</h3>
          <p className="text-slate-300">Contact information and office locations</p>
          <p className="text-slate-400 text-sm">9, Iroon Polytechniou St, Zografou Campus</p>
        </div>
      </div>

      {/* Category Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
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
                {entry.nameGreek && (
                  <p className="text-slate-300 text-sm mb-2 italic">{entry.nameGreek}</p>
                )}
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
                    <a href={`tel:${entry.phone.split(',')[0].trim()}`} className="hover:text-blue-400 transition-colors">
                      {entry.phone}
                    </a>
                  </div>
                )}
                
                {entry.email && (
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${entry.email}`} className="hover:text-blue-400 transition-colors break-all">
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

      {/* Transportation Info */}
      <div className="mt-6 p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Navigation className="h-5 w-5 text-blue-400" />
          <span className="text-blue-300 font-semibold">How to Reach NTUA</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-200 text-sm">
          <div>
            <strong>Metro:</strong> Katechaki Station (Line 3)<br/>
            <strong>Bus Lines:</strong> 140, 230, 242, 608<br/>
            <strong>University Bus:</strong> Weekdays 8:00-9:30 AM
          </div>
          <div>
            <strong>Car Access:</strong> Katechaki & Kokkinopoulou Gates<br/>
            <strong>Zografou Gate:</strong> Limited hours (07:00-09:00, 14:00-16:00)<br/>
            <strong>Parking:</strong> Available on campus
          </div>
        </div>
      </div>

      {/* Emergency Notice */}
      <div className="mt-6 p-4 bg-red-900/20 border border-red-600/30 rounded-lg">
        <div className="flex items-center space-x-2">
          <Phone className="h-5 w-5 text-red-400" />
          <span className="text-red-300 font-semibold">Emergency: 210-772-1911 or 100 (National Emergency)</span>
        </div>
        <p className="text-red-200 text-sm mt-1">
          For campus emergencies contact NTUA Security. For medical emergencies call 166 or 100.
        </p>
      </div>
    </div>
  )
}

export default NTUACampusDirectory