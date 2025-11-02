'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Clock, Users, BookOpen, ArrowRight, Star, Calendar, User } from 'lucide-react'

interface Course {
  id: string
  code: string
  title: string
  department: string
  level: string
  courseType: 'core' | 'flow' | 'elective' | 'optional'
  specializationFlow?: 'Computer Systems (Y)' | 'Computer Software (L)' | 'Electronics & Circuits (H)' | 'Telecommunication Systems (D)' | 'Electromagnetic Waves (T)' | 'Signals & Control (S)' | 'Energy Systems (Z)' | 'Electric Power (E)' | 'Management Systems (O)' | 'Bioengineering (I)' | 'Physics (F)' | 'Mathematics (M)'
  yearLevel: string // e.g., "Semester 1-5 (Core)", "Semester 6-9 (Flow)", "Semester 10 (Thesis)"
  credits: number
  description: string
  prerequisites: string[]
  instructor: string
  schedule: string
  rating: number
  reviews: number
  tags: string[]
}

interface CourseGridProps {
  searchQuery: string
  selectedDepartment: string
  selectedLevel: string
  selectedCredits: string
  viewMode: 'grid' | 'list'
}

const CourseGrid: React.FC<CourseGridProps> = ({
  searchQuery,
  selectedDepartment,
  selectedLevel,
  selectedCredits,
  viewMode,
}) => {
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'year'>('name')

  // ECE NTUA Courses - Authentic Structure
  const courses: Course[] = [
    // Core Courses (Semesters 1-5) - Common to all students
    {
      id: 'ece3020-1',
      code: '3.4.3020.1',
      title: 'Computer Programming',
      department: 'electrical-computer-engineering',
      level: 'undergraduate',
      courseType: 'core',
      yearLevel: 'Semester 1 (Core)',
      credits: 3,
      description: 'Introduction to programming concepts, algorithms, and software development using modern programming languages.',
      prerequisites: [],
      instructor: 'Prof. Dimitrios Koutsouris',
      schedule: 'MWF 10:00-11:00 AM + Lab',
      rating: 4.5,
      reviews: 89,
      tags: ['programming', 'algorithms', 'core']
    },
    {
      id: 'ece3353-1',
      code: '3.5.3353.1',
      title: 'Logic Design of Digital Systems',
      department: 'electrical-computer-engineering',
      level: 'undergraduate',
      courseType: 'core',
      yearLevel: 'Semester 1 (Core)',
      credits: 4,
      description: 'Boolean algebra, combinational and sequential logic circuits, digital system design principles.',
      prerequisites: [],
      instructor: 'Prof. Yannis Tsividis',
      schedule: 'TTh 2:00-3:30 PM',
      rating: 4.3,
      reviews: 76,
      tags: ['digital-logic', 'boolean-algebra', 'core']
    },
    // Mathematics Core Course
    {
      id: 'ece3131-1',
      code: '9.2.3131.1',
      title: 'Mathematical Analysis I',
      department: 'mathematics',
      level: 'undergraduate',
      courseType: 'core',
      yearLevel: 'Semester 1 (Core)',
      credits: 5,
      description: 'Functions of one variable, limits, derivatives, integrals, and applications in engineering.',
      prerequisites: [],
      instructor: 'Prof. Maria Papadimitriou',
      schedule: 'MTWF 9:00-10:00 AM',
      rating: 4.1,
      reviews: 124,
      tags: ['calculus', 'analysis', 'mathematics']
    },
    // Flow Courses (Semesters 6-9) - Specialization Tracks
    {
      id: 'ece3046-6',
      code: '3.4.3046.6',
      title: 'Microprocessor Systems',
      department: 'electrical-computer-engineering',
      level: 'undergraduate',
      courseType: 'flow',
      specializationFlow: 'Computer Systems (Y)',
      yearLevel: 'Semester 6 (Flow)',
      credits: 4,
      description: 'Microprocessor architecture, assembly language programming, interfacing, and embedded system design.',
      prerequisites: ['3.5.3353.1', '3.4.3020.1'],
      instructor: 'Prof. Konstantinos Siozios',
      schedule: 'MW 11:00-12:30 PM',
      rating: 4.6,
      reviews: 52,
      tags: ['microprocessors', 'embedded-systems', 'computer-systems']
    },
    {
      id: 'ece3136-6',
      code: '3.4.3136.6',
      title: 'Operating Systems',
      department: 'electrical-computer-engineering',
      level: 'undergraduate',
      courseType: 'flow',
      specializationFlow: 'Computer Systems (Y)',
      yearLevel: 'Semester 6 (Flow)',
      credits: 4,
      description: 'Process management, memory management, file systems, and distributed operating systems.',
      prerequisites: ['3.4.3020.1'],
      instructor: 'Dr. Nectarios Koziris',
      schedule: 'TTh 1:00-2:30 PM',
      rating: 4.4,
      reviews: 68,
      tags: ['operating-systems', 'processes', 'computer-systems']
    },
    {
      id: 'ece3328-8',
      code: '3.4.3328.8',
      title: 'Digital VLSI Systems',
      department: 'electrical-computer-engineering',
      level: 'undergraduate',
      courseType: 'flow',
      specializationFlow: 'Electronics & Circuits (H)',
      yearLevel: 'Semester 8 (Flow)',
      credits: 4,
      description: 'VLSI design methodologies, CMOS technology, circuit simulation, and physical design.',
      prerequisites: ['3.5.3353.1'],
      instructor: 'Prof. Dimitrios Soudris',
      schedule: 'TTh 10:00-11:30 AM + Lab',
      rating: 4.5,
      reviews: 41,
      tags: ['vlsi', 'cmos', 'integrated-circuits']
    },
    {
      id: 'ece3297-7',
      code: '3.5.3297.7',
      title: 'Multimedia Technology',
      department: 'electrical-computer-engineering',
      level: 'undergraduate',
      courseType: 'elective',
      specializationFlow: 'Computer Systems (Y)',
      yearLevel: 'Semester 7 (Flow)',
      credits: 3,
      description: 'Digital image and video processing, compression techniques, multimedia systems and applications.',
      prerequisites: ['3.4.3136.6'],
      instructor: 'Prof. Stefanos Kollias',
      schedule: 'MW 3:00-4:30 PM',
      rating: 4.7,
      reviews: 34,
      tags: ['multimedia', 'image-processing', 'video']
    }
  ]

  // Filter courses based on criteria
  const filteredCourses = courses
    .filter((course) => {
      const matchesSearch = 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesDepartment = selectedDepartment === 'all' || course.department === selectedDepartment
      const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel
      
      const matchesCredits = (() => {
        if (selectedCredits === 'all') return true
        if (selectedCredits === '1-2') return course.credits >= 1 && course.credits <= 2
        if (selectedCredits === '3-4') return course.credits >= 3 && course.credits <= 4
        if (selectedCredits === '5-6') return course.credits >= 5 && course.credits <= 6
        if (selectedCredits === '6+') return course.credits > 6
        return true
      })()

      return matchesSearch && matchesDepartment && matchesLevel && matchesCredits
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.title.localeCompare(b.title)
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'year') return a.yearLevel.localeCompare(b.yearLevel)
      return 0
    })

  const getDepartmentColor = (department: string) => {
    const colors = {
      'electrical-engineering': 'bg-blue-500',
      'computer-science': 'bg-indigo-500',
      'engineering': 'bg-green-500',
      'business': 'bg-purple-500',
      'mathematics': 'bg-red-500',
      'biology': 'bg-orange-500',
      'psychology': 'bg-pink-500',
    }
    return colors[department as keyof typeof colors] || 'bg-gray-500'
  }

  const getCourseTypeColor = (courseType: string, flow?: string) => {
    if (courseType === 'core') return 'text-blue-600 bg-blue-100'
    if (courseType === 'flow' && flow) {
      const flowColors = {
        'Computer Systems (Y)': 'text-indigo-600 bg-indigo-100',
        'Computer Software (L)': 'text-cyan-600 bg-cyan-100',
        'Electronics & Circuits (H)': 'text-orange-600 bg-orange-100',
        'Telecommunication Systems (D)': 'text-purple-600 bg-purple-100',
        'Electromagnetic Waves (T)': 'text-pink-600 bg-pink-100',
        'Signals & Control (S)': 'text-green-600 bg-green-100',
        'Energy Systems (Z)': 'text-yellow-600 bg-yellow-100',
        'Electric Power (E)': 'text-red-600 bg-red-100',
        'Management Systems (O)': 'text-gray-600 bg-gray-100',
        'Bioengineering (I)': 'text-emerald-600 bg-emerald-100',
        'Physics (F)': 'text-violet-600 bg-violet-100',
        'Mathematics (M)': 'text-blue-800 bg-blue-50'
      }
      return flowColors[flow as keyof typeof flowColors] || 'text-gray-600 bg-gray-100'
    }
    if (courseType === 'elective') return 'text-teal-600 bg-teal-100'
    if (courseType === 'optional') return 'text-slate-600 bg-slate-100'
    return 'text-gray-600 bg-gray-100'
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-6">
        {/* Sort Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'rating' | 'year')}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="name">Course Name</option>
              <option value="rating">Rating</option>
              <option value="year">Year Level</option>
            </select>
          </div>
          <div className="text-sm text-gray-600">
            {filteredCourses.length} courses found
          </div>
        </div>

        {/* Course List */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCourses.map((course) => {
              return (
                <div
                  key={course.id}
                  className="bg-white rounded-lg shadow-lg border border-gray-200 hover:border-gray-300 transition-all duration-300 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className={`w-3 h-3 rounded-full ${getDepartmentColor(course.department)}`} />
                          <span className="text-sm font-medium text-primary-600 uppercase tracking-wide">
                            {course.code}
                          </span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCourseTypeColor(course.courseType, course.specializationFlow)}`}>
                            {course.courseType === 'core' ? 'Core Subject' : 
                             course.courseType === 'flow' ? course.specializationFlow : 
                             course.courseType === 'elective' ? 'Elective Course' : 'Optional Course'}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                            {course.yearLevel}
                          </span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 hover:text-primary-600 transition-colors mb-2">
                          <Link href={`/academics/courses/${course.id}`}>
                            {course.title}
                          </Link>
                        </h3>
                        
                        <p className="text-gray-600 leading-relaxed mb-4">
                          {course.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {course.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            <Link 
                              href={`/academics/faculty/${course.instructor.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '').replace('dr-', '').replace('prof-', '')}`}
                              className="text-primary-600 hover:text-primary-700"
                            >
                              {course.instructor}
                            </Link>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            <span>{course.schedule}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{course.credits} credits</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex-shrink-0 ml-6 text-right">
                        <div className="flex items-center mb-2">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="font-medium text-gray-900">{course.rating}</span>
                          <span className="text-gray-500 ml-1">({course.reviews})</span>
                        </div>
                        <div className="text-sm text-gray-600 mb-4">
                          {course.credits} credits
                        </div>
                        <Link
                          href={`/academics/courses/${course.id}`}
                          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                        >
                          View Course
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // Grid View
  return (
    <div className="space-y-6">
      {/* Sort Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'rating' | 'year')}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="name">Course Name</option>
            <option value="rating">Rating</option>
            <option value="year">Year Level</option>
          </select>
        </div>
        <div className="text-sm text-gray-600">
          {filteredCourses.length} courses found
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">
            Try adjusting your search criteria or filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            return (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getDepartmentColor(course.department)}`} />
                      <span className="text-sm font-medium text-primary-600 uppercase tracking-wide">
                        {course.code}
                      </span>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {course.yearLevel}
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCourseTypeColor(course.courseType, course.specializationFlow)}`}>
                      {course.courseType === 'core' ? 'Core Subject' : 
                       course.courseType === 'flow' ? course.specializationFlow : 
                       course.courseType === 'elective' ? 'Elective Course' : 'Optional Course'}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
                    <Link href={`/academics/courses/${course.id}`}>
                      {course.title}
                    </Link>
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {course.description}
                  </p>

                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{course.credits}cr</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 mr-1" />
                      <span>{course.reviews} reviews</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-4">
                    <div className="font-medium">
                      <Link 
                        href={`/academics/faculty/${course.instructor.toLowerCase().replace(/\s+/g, '-').replace(/\./g, '').replace('dr-', '').replace('prof-', '')}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {course.instructor}
                      </Link>
                    </div>
                    <div>{course.schedule}</div>
                  </div>

                  <Link
                    href={`/academics/courses/${course.id}`}
                    className="inline-flex items-center w-full justify-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CourseGrid