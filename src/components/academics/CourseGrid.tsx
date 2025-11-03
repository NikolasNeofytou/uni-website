'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Clock, Users, BookOpen, ArrowRight, Star, Calendar, User, MapPin, Award } from 'lucide-react'
import { eceCoursesDatabase, getCoursesByLevel, getCoursesByCategory, searchCourses, type Course } from '@/data/courses'

interface CourseGridProps {
  searchQuery: string
  selectedCategory: string
  selectedLevel: string
  selectedCredits: string
  viewMode: 'grid' | 'list'
}

const CourseGrid: React.FC<CourseGridProps> = ({
  searchQuery,
  selectedCategory,
  selectedLevel,
  selectedCredits,
  viewMode,
}) => {
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'year'>('name')

  // Filter courses based on search criteria
  const filteredCourses = useMemo(() => {
    let courses = eceCoursesDatabase

    // Apply search query
    if (searchQuery.trim()) {
      courses = searchCourses(searchQuery.trim())
    }

    // Filter by category
    if (selectedCategory && selectedCategory !== 'all') {
      courses = courses.filter(course => course.category === selectedCategory)
    }

    // Filter by level
    if (selectedLevel && selectedLevel !== 'all') {
      courses = courses.filter(course => course.level === selectedLevel)
    }

    // Filter by credits
    if (selectedCredits && selectedCredits !== 'all') {
      const credits = parseInt(selectedCredits)
      courses = courses.filter(course => course.credits === credits)
    }

    // Sort courses
    courses.sort((a, b) => {
      if (sortBy === 'name') return a.title.localeCompare(b.title)
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'year') return a.year - b.year
      return 0
    })

    return courses
  }, [searchQuery, selectedCategory, selectedLevel, selectedCredits, sortBy])

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Core': 'bg-emerald-500',
      'Electronics': 'bg-blue-600',
      'Signal Processing': 'bg-purple-500',
      'Communications': 'bg-cyan-500',
      'Computer Systems': 'bg-indigo-500',
      'Digital Systems': 'bg-green-500',
      'Control Systems': 'bg-red-500',
      'Power Systems': 'bg-orange-500',
      'Electromagnetics': 'bg-pink-500',
      'Machine Learning': 'bg-violet-500'
    }
    return colors[category] || 'bg-gray-500'
  }

  const getCategoryColorText = (category: string) => {
    const colors: Record<string, string> = {
      'Core': 'text-emerald-600 bg-emerald-100',
      'Electronics': 'text-blue-400 bg-blue-950',
      'Signal Processing': 'text-purple-600 bg-purple-100',
      'Communications': 'text-cyan-600 bg-cyan-100',
      'Computer Systems': 'text-indigo-600 bg-indigo-100',
      'Digital Systems': 'text-green-600 bg-green-100',
      'Control Systems': 'text-red-600 bg-red-100',
      'Power Systems': 'text-orange-600 bg-orange-100',
      'Electromagnetics': 'text-pink-600 bg-pink-100',
      'Machine Learning': 'text-violet-600 bg-violet-100'
    }
    return colors[category] || 'text-gray-600 bg-gray-100'
  }

  const formatSchedule = (schedule: Course['schedule']) => {
    const dayAbbr: Record<string, string> = {
      'Monday': 'M',
      'Tuesday': 'T', 
      'Wednesday': 'W',
      'Thursday': 'Th',
      'Friday': 'F',
      'Saturday': 'S',
      'Sunday': 'Su'
    }
    const days = schedule.days.map(day => dayAbbr[day] || day).join('')
    return `${days} ${schedule.time}`
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {/* Sort Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-600">
            Showing {filteredCourses.length} courses
          </div>
          <div className="flex items-center space-x-2">
            <label htmlFor="sort" className="text-sm text-gray-600">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'rating' | 'year')}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="name">Course Name</option>
              <option value="rating">Rating</option>
              <option value="year">Academic Year</option>
            </select>
          </div>
        </div>

        {/* List View */}
        <div className="space-y-3">
          {filteredCourses.map((course) => (
            <Link
              key={course.id}
              href={`/academics/courses/${course.id}`}
              className="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-sm font-mono text-gray-500">{course.code}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColorText(course.category)}`}>
                      {course.category}
                    </span>
                    <span className="text-xs text-gray-500">{course.level}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{course.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      {course.credits} credits
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {course.instructor}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatSchedule(course.schedule)}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {course.enrollment}/{course.capacity}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-blue-400 mr-1" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    )
  }

  // Grid View
  return (
    <div>
      {/* Sort Controls */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm text-gray-600">
          Showing {filteredCourses.length} courses
        </div>
        <div className="flex items-center space-x-2">
          <label htmlFor="sort" className="text-sm text-gray-600">
            Sort by:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'rating' | 'year')}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="name">Course Name</option>
            <option value="rating">Rating</option>
            <option value="year">Academic Year</option>
          </select>
        </div>
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Link
            key={course.id}
            href={`/academics/courses/${course.id}`}
            className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-300 transition-all duration-200"
          >
            <div className="p-6">
              {/* Course Header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-mono text-gray-500">{course.code}</span>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getCategoryColor(course.category)}`} />
                  <span className="text-xs text-gray-500">{course.level}</span>
                </div>
              </div>

              {/* Course Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {course.title}
              </h3>

              {/* Course Description */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {course.description}
              </p>

              {/* Course Meta */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <Award className="h-3 w-3 mr-1" />
                    {course.credits} credits
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {course.semester}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {course.instructor.replace('Dr. ', '')}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {course.enrollment}/{course.capacity}
                  </div>
                </div>
              </div>

              {/* Category Badge */}
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColorText(course.category)}`}>
                  {course.category}
                </span>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-blue-400 mr-1" />
                  <span className="text-sm font-medium text-gray-700">{course.rating}</span>
                </div>
              </div>

              {/* Lab Indicator */}
              {course.lab && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    <MapPin className="h-3 w-3 mr-1" />
                    Lab Component
                  </span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">
            Try adjusting your search criteria or browse all available courses.
          </p>
        </div>
      )}
    </div>
  )
}

export default CourseGrid