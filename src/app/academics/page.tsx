'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CourseSearch from '@/components/academics/CourseSearch'
import CourseFilters from '@/components/academics/CourseFilters'
import CourseGrid from '@/components/academics/CourseGrid'
import DepartmentOverview from '@/components/academics/DepartmentOverview'
import { BookOpen, Search, Filter, GraduationCap, User, Star, ChevronRight } from 'lucide-react'

export default function AcademicsPage() {
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all')
  const [selectedLevel, setSelectedLevel] = useState<string>('all')
  const [selectedCredits, setSelectedCredits] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <GraduationCap className="h-16 w-16 mx-auto mb-4 text-accent-400" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Academic Programs
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Explore our comprehensive course catalog featuring over 200 programs 
              across multiple departments and disciplines.
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-neutral-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CourseSearch
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        </div>
      </section>

      {/* Filters */}
      <CourseFilters
        selectedDepartment={selectedDepartment}
        selectedLevel={selectedLevel}
        selectedCredits={selectedCredits}
        onDepartmentChange={setSelectedDepartment}
        onLevelChange={setSelectedLevel}
        onCreditsChange={setSelectedCredits}
      />

      {/* Department Overview */}
      <DepartmentOverview />

      {/* Course Grid/List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CourseGrid
            searchQuery={searchQuery}
            selectedDepartment={selectedDepartment}
            selectedLevel={selectedLevel}
            selectedCredits={selectedCredits}
            viewMode={viewMode}
          />
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Meet Our Faculty
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our world-class faculty are leaders in their fields, combining cutting-edge research 
              with exceptional teaching to provide students with an unparalleled educational experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              {
                id: 'sarah-johnson',
                name: 'Dr. Sarah Johnson',
                title: 'Associate Professor',
                department: 'Computer Science',
                specialization: 'AI & Machine Learning',
                rating: 4.8,
                courses: 6
              },
              {
                id: 'michael-chen',
                name: 'Prof. Michael Chen',
                title: 'Professor',
                department: 'Computer Science',
                specialization: 'Algorithms & Data Structures',
                rating: 4.9,
                courses: 8
              },
              {
                id: 'emily-rodriguez',
                name: 'Dr. Emily Rodriguez',
                title: 'Associate Professor',
                department: 'Business Administration',
                specialization: 'Strategic Management',
                rating: 4.4,
                courses: 5
              },
              {
                id: 'david-kim',
                name: 'Prof. David Kim',
                title: 'Professor',
                department: 'Mechanical Engineering',
                specialization: 'Thermodynamics',
                rating: 4.2,
                courses: 4
              }
            ].map((faculty, index) => (
              <Link
                key={index}
                href={`/academics/faculty/${faculty.id}`}
                className="bg-white rounded-xl shadow-lg border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 p-6 text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-primary-600 rounded-full flex items-center justify-center">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-1">
                  {faculty.name}
                </h3>
                <p className="text-primary-600 font-medium mb-1">{faculty.title}</p>
                <p className="text-gray-600 text-sm mb-3">{faculty.department}</p>
                <p className="text-sm text-gray-700 mb-3">{faculty.specialization}</p>
                <div className="flex justify-center items-center space-x-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span>{faculty.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    <span>{faculty.courses} courses</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/academics/faculty"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              View All Faculty
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}