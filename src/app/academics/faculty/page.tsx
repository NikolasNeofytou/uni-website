'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { 
  User, 
  Search, 
  Filter,
  Star,
  BookOpen,
  Award,
  GraduationCap,
  ChevronRight,
  Mail,
  MapPin,
  Users
} from 'lucide-react'

interface FacultyMember {
  id: string
  name: string
  title: string
  department: string
  departmentName: string
  email: string
  office: string
  specializations: string[]
  rating: number
  totalReviews: number
  coursesCount: number
  yearsExperience: number
  researchAreas: string[]
  education: string
  bio: string
}

export default function FacultyPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [selectedTitle, setSelectedTitle] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Sample faculty data
  const facultyMembers: FacultyMember[] = [
    {
      id: 'sarah-johnson',
      name: 'Dr. Sarah Johnson',
      title: 'Associate Professor',
      department: 'computer-science',
      departmentName: 'Computer Science',
      email: 'sarah.johnson@university.edu',
      office: 'CS Building, Room 301',
      specializations: ['Artificial Intelligence', 'Machine Learning', 'Educational Technology'],
      rating: 4.8,
      totalReviews: 156,
      coursesCount: 6,
      yearsExperience: 12,
      researchAreas: ['AI in Education', 'Natural Language Processing', 'Computer Vision'],
      education: 'Ph.D. Computer Science, Stanford University',
      bio: 'Dr. Johnson is an expert in AI and machine learning with extensive industry experience at Google and Microsoft.'
    },
    {
      id: 'michael-chen',
      name: 'Prof. Michael Chen',
      title: 'Professor',
      department: 'computer-science',
      departmentName: 'Computer Science',
      email: 'michael.chen@university.edu',
      office: 'CS Building, Room 405',
      specializations: ['Algorithms', 'Data Structures', 'Computational Complexity'],
      rating: 4.9,
      totalReviews: 203,
      coursesCount: 8,
      yearsExperience: 15,
      researchAreas: ['Algorithm Design', 'Graph Theory', 'Optimization'],
      education: 'Ph.D. Computer Science, MIT',
      bio: 'Prof. Chen is a renowned algorithms expert and author of two textbooks on computational theory.'
    },
    {
      id: 'emily-rodriguez',
      name: 'Dr. Emily Rodriguez',
      title: 'Associate Professor',
      department: 'business',
      departmentName: 'Business Administration',
      email: 'emily.rodriguez@university.edu',
      office: 'Business Building, Room 201',
      specializations: ['Strategic Management', 'Organizational Behavior', 'Leadership'],
      rating: 4.4,
      totalReviews: 89,
      coursesCount: 5,
      yearsExperience: 8,
      researchAreas: ['Corporate Strategy', 'Team Dynamics', 'Change Management'],
      education: 'Ph.D. Business Administration, Wharton School',
      bio: 'Dr. Rodriguez brings real-world consulting experience to her strategic management courses.'
    },
    {
      id: 'david-kim',
      name: 'Prof. David Kim',
      title: 'Professor',
      department: 'engineering',
      departmentName: 'Mechanical Engineering',
      email: 'david.kim@university.edu',
      office: 'Engineering Building, Room 150',
      specializations: ['Thermodynamics', 'Heat Transfer', 'Energy Systems'],
      rating: 4.2,
      totalReviews: 67,
      coursesCount: 4,
      yearsExperience: 20,
      researchAreas: ['Renewable Energy', 'Thermal Systems', 'Combustion'],
      education: 'Ph.D. Mechanical Engineering, UC Berkeley',
      bio: 'Prof. Kim has over 20 years of experience in thermal systems and renewable energy research.'
    },
    {
      id: 'lisa-wang',
      name: 'Dr. Lisa Wang',
      title: 'Assistant Professor',
      department: 'mathematics',
      departmentName: 'Mathematics',
      email: 'lisa.wang@university.edu',
      office: 'Math Building, Room 320',
      specializations: ['Linear Algebra', 'Abstract Algebra', 'Number Theory'],
      rating: 4.7,
      totalReviews: 45,
      coursesCount: 3,
      yearsExperience: 5,
      researchAreas: ['Algebraic Geometry', 'Representation Theory', 'Cryptography'],
      education: 'Ph.D. Mathematics, Harvard University',
      bio: 'Dr. Wang is a rising star in pure mathematics with groundbreaking research in algebraic structures.'
    },
    {
      id: 'james-martinez',
      name: 'Prof. James Martinez',
      title: 'Professor',
      department: 'biology',
      departmentName: 'Biology',
      email: 'james.martinez@university.edu',
      office: 'Science Building, Room 405',
      specializations: ['Molecular Biology', 'Genetics', 'Biochemistry'],
      rating: 4.9,
      totalReviews: 134,
      coursesCount: 6,
      yearsExperience: 18,
      researchAreas: ['Gene Expression', 'Protein Folding', 'Cell Signaling'],
      education: 'Ph.D. Molecular Biology, Caltech',
      bio: 'Prof. Martinez is a world-renowned molecular biologist with numerous high-impact publications.'
    },
    {
      id: 'amanda-foster',
      name: 'Dr. Amanda Foster',
      title: 'Associate Professor',
      department: 'psychology',
      departmentName: 'Psychology',
      email: 'amanda.foster@university.edu',
      office: 'Psychology Building, Room 225',
      specializations: ['Cognitive Psychology', 'Learning & Memory', 'Research Methods'],
      rating: 4.6,
      totalReviews: 98,
      coursesCount: 5,
      yearsExperience: 10,
      researchAreas: ['Memory Formation', 'Cognitive Development', 'Learning Disabilities'],
      education: 'Ph.D. Psychology, Yale University',
      bio: 'Dr. Foster specializes in cognitive psychology with a focus on learning and memory processes.'
    },
    {
      id: 'robert-chang',
      name: 'Prof. Robert Chang',
      title: 'Professor',
      department: 'physics',
      departmentName: 'Physics',
      email: 'robert.chang@university.edu',
      office: 'Physics Building, Room 410',
      specializations: ['Quantum Mechanics', 'Particle Physics', 'Theoretical Physics'],
      rating: 4.5,
      totalReviews: 76,
      coursesCount: 4,
      yearsExperience: 22,
      researchAreas: ['Quantum Field Theory', 'High Energy Physics', 'String Theory'],
      education: 'Ph.D. Physics, Princeton University',
      bio: 'Prof. Chang is a theoretical physicist working on fundamental questions in quantum mechanics and particle physics.'
    }
  ]

  // Filter faculty based on criteria
  const filteredFaculty = facultyMembers
    .filter((faculty) => {
      const matchesSearch = 
        faculty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faculty.specializations.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase())) ||
        faculty.researchAreas.some(area => area.toLowerCase().includes(searchQuery.toLowerCase())) ||
        faculty.departmentName.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesDepartment = selectedDepartment === 'all' || faculty.department === selectedDepartment
      const matchesTitle = selectedTitle === 'all' || faculty.title.toLowerCase().includes(selectedTitle.toLowerCase())

      return matchesSearch && matchesDepartment && matchesTitle
    })

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'computer-science', name: 'Computer Science' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'business', name: 'Business' },
    { id: 'mathematics', name: 'Mathematics' },
    { id: 'biology', name: 'Biology' },
    { id: 'psychology', name: 'Psychology' },
    { id: 'physics', name: 'Physics' }
  ]

  const titles = [
    { id: 'all', name: 'All Titles' },
    { id: 'professor', name: 'Professor' },
    { id: 'associate', name: 'Associate Professor' },
    { id: 'assistant', name: 'Assistant Professor' }
  ]

  const getDepartmentColor = (department: string) => {
    const colors = {
      'computer-science': 'bg-blue-500',
      'engineering': 'bg-green-500',
      'business': 'bg-purple-500',
      'mathematics': 'bg-red-500',
      'biology': 'bg-orange-500',
      'psychology': 'bg-pink-500',
      'physics': 'bg-indigo-500'
    }
    return colors[department as keyof typeof colors] || 'bg-gray-500'
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Users className="h-16 w-16 mx-auto mb-4 text-accent-400" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Our Faculty
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Meet our world-class faculty members who are experts in their fields 
              and dedicated to student success.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-neutral-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search faculty by name, specialization, or research area..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>

              <select
                value={selectedTitle}
                onChange={(e) => setSelectedTitle(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {titles.map(title => (
                  <option key={title.id} value={title.id}>{title.name}</option>
                ))}
              </select>

              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                {viewMode === 'grid' ? 'List View' : 'Grid View'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Faculty Members</h2>
            <div className="text-gray-600">
              {filteredFaculty.length} faculty members found
            </div>
          </div>

          {filteredFaculty.length === 0 ? (
            <div className="text-center py-12">
              <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No faculty found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or filters.
              </p>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredFaculty.map((faculty) => (
                    <Link
                      key={faculty.id}
                      href={`/academics/faculty/${faculty.id}`}
                      className="bg-white rounded-xl shadow-lg border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 overflow-hidden group"
                    >
                      <div className="p-6">
                        {/* Faculty Photo */}
                        <div className="w-24 h-24 mx-auto mb-4 bg-primary-600 rounded-full flex items-center justify-center">
                          <User className="h-12 w-12 text-white" />
                        </div>

                        {/* Basic Info */}
                        <div className="text-center mb-4">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-1">
                            {faculty.name}
                          </h3>
                          <p className="text-primary-600 font-medium mb-1">{faculty.title}</p>
                          <p className="text-gray-600 text-sm">{faculty.departmentName}</p>
                        </div>

                        {/* Rating and Stats */}
                        <div className="flex justify-center items-center space-x-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 mr-1" />
                            <span>{faculty.rating}</span>
                          </div>
                          <div className="flex items-center">
                            <BookOpen className="h-4 w-4 mr-1" />
                            <span>{faculty.coursesCount} courses</span>
                          </div>
                          <div className="flex items-center">
                            <Award className="h-4 w-4 mr-1" />
                            <span>{faculty.yearsExperience}y exp</span>
                          </div>
                        </div>

                        {/* Specializations */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-1 justify-center">
                            {faculty.specializations.slice(0, 2).map((spec, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                              >
                                {spec}
                              </span>
                            ))}
                            {faculty.specializations.length > 2 && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                +{faculty.specializations.length - 2} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Contact Info */}
                        <div className="text-center text-sm text-gray-600">
                          <div className="flex items-center justify-center mb-1">
                            <Mail className="h-4 w-4 mr-1" />
                            <span className="truncate">{faculty.email}</span>
                          </div>
                          <div className="flex items-center justify-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{faculty.office}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredFaculty.map((faculty) => (
                    <Link
                      key={faculty.id}
                      href={`/academics/faculty/${faculty.id}`}
                      className="block bg-white rounded-lg shadow-lg border border-gray-200 hover:border-gray-300 transition-all duration-300 overflow-hidden"
                    >
                      <div className="p-6">
                        <div className="flex items-start space-x-6">
                          {/* Faculty Photo */}
                          <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="h-10 w-10 text-white" />
                          </div>

                          {/* Main Info */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center space-x-3 mb-2">
                                  <div className={`w-3 h-3 rounded-full ${getDepartmentColor(faculty.department)}`} />
                                  <h3 className="text-xl font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                                    {faculty.name}
                                  </h3>
                                </div>
                                
                                <p className="text-primary-600 font-medium mb-1">{faculty.title}</p>
                                <p className="text-gray-600 mb-3">{faculty.departmentName}</p>
                                
                                <p className="text-gray-700 leading-relaxed mb-4 line-clamp-2">
                                  {faculty.bio}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                  {faculty.specializations.map((spec, index) => (
                                    <span
                                      key={index}
                                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                                    >
                                      {spec}
                                    </span>
                                  ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                                  <div className="flex items-center">
                                    <Mail className="h-4 w-4 mr-2" />
                                    <span>{faculty.email}</span>
                                  </div>
                                  <div className="flex items-center">
                                    <MapPin className="h-4 w-4 mr-2" />
                                    <span>{faculty.office}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="text-right flex-shrink-0 ml-6">
                                <div className="flex items-center mb-2">
                                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                                  <span className="font-medium text-gray-900">{faculty.rating}</span>
                                  <span className="text-gray-500 ml-1">({faculty.totalReviews})</span>
                                </div>
                                <div className="text-sm text-gray-600 space-y-1">
                                  <div>{faculty.coursesCount} courses</div>
                                  <div>{faculty.yearsExperience} years experience</div>
                                </div>
                                <div className="mt-4">
                                  <span className="inline-flex items-center px-3 py-1 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors">
                                    View Profile
                                    <ChevronRight className="ml-1 h-4 w-4" />
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}