'use client'

import React from 'react'
import Link from 'next/link'
import { Calendar, BookOpen, MapPin, Users, Search, Download, ArrowRight } from 'lucide-react'

const QuickAccess = () => {
  const quickAccessItems = [
    {
      title: 'Course Database',
      description: 'Browse our comprehensive course catalog with detailed information',
      icon: BookOpen,
      href: '/academics',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      title: 'Events Calendar',
      description: 'Stay updated with upcoming events and important dates',
      icon: Calendar,
      href: '/events',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    },
    {
      title: 'Room Finder',
      description: 'Quickly locate classrooms, labs, and campus facilities',
      icon: MapPin,
      href: '/room-finder',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    },
    {
      title: 'Student Hub',
      description: 'Access all student services in one convenient location',
      icon: Users,
      href: '/student-hub',
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600'
    },
    {
      title: 'Campus Facilities',
      description: 'Explore our state-of-the-art facilities and amenities',
      icon: Search,
      href: '/facilities',
      color: 'bg-indigo-500',
      hoverColor: 'hover:bg-indigo-600'
    },
    {
      title: 'Academic Calendar',
      description: 'Download the current academic calendar and key dates',
      icon: Download,
      href: '/calendar/download',
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Quick Access
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need is just a click away. Access the most important 
            university resources and services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickAccessItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Link
                key={index}
                href={item.href}
                className="group card-shadow bg-white rounded-xl p-6 border border-gray-100 hover:border-gray-200 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className={`${item.color} ${item.hoverColor} p-3 rounded-lg transition-colors duration-300 group-hover:scale-110 transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Featured Actions */}
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:flex-1 mb-6 lg:mb-0">
              <h3 className="text-2xl font-bold mb-2">New Student?</h3>
              <p className="text-primary-100 leading-relaxed">
                Get started with our comprehensive orientation program and 
                student success resources.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/orientation"
                className="btn-hover inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-all duration-300"
              >
                Student Orientation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/admissions"
                className="btn-hover inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuickAccess