'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Calendar, 
  User, 
  MapPin, 
  BookmarkPlus,
  Share2,
  Download,
  ChevronRight,
  GraduationCap,
  Award,
  Target,
  CheckCircle,
  AlertCircle,
  FileText,
  Video,
  ExternalLink,
  ArrowRight
} from 'lucide-react'

// Extended course interface with detailed information
interface DetailedCourse {
  id: string
  code: string
  title: string
  department: string
  departmentName: string
  level: string
  courseType: 'core' | 'flow' | 'elective' | 'optional'
  specializationFlow?: 'Computer Systems (Y)' | 'Computer Software (L)' | 'Electronics & Circuits (H)' | 'Telecommunication Systems (D)' | 'Electromagnetic Waves (T)' | 'Signals & Control (S)' | 'Energy Systems (Z)' | 'Electric Power (E)' | 'Management Systems (O)' | 'Bioengineering (I)' | 'Physics (F)' | 'Mathematics (M)'
  yearLevel: string
  credits: number
  description: string
  longDescription: string
  prerequisites: string[]
  corequisites: string[]
  instructor: {
    id: string
    name: string
    title: string
    email: string
    office: string
    officeHours: string
    bio: string
    specializations: string[]
    rating: number
    courses: number
  }
  schedule: {
    lectures: string[]
    labs?: string[]
    discussions?: string[]
  }
  location: {
    building: string
    room: string
    mapUrl?: string
  }
  rating: number
  reviews: number
  tags: string[]
  learningObjectives: string[]
  assessmentMethods: {
    type: string
    percentage: number
    description: string
  }[]
  textbooks: {
    title: string
    author: string
    isbn: string
    required: boolean
  }[]
  syllabus: {
    week: number
    topic: string
    readings?: string[]
    assignments?: string[]
  }[]
  resources: {
    type: string
    title: string
    url: string
  }[]
  previousOfferings: {
    semester: string
    year: number
    instructor: string
    rating: number
  }[]
}

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const [activeTab, setActiveTab] = useState<'overview' | 'syllabus' | 'instructor' | 'reviews'>('overview')

  // Sample detailed course data - in a real app, this would come from an API
  const getCourseDetails = (id: string): DetailedCourse => {
    const courses: Record<string, DetailedCourse> = {
      'ee101': {
        id: 'ee101',
        code: 'EE 101',
        title: 'Fundamentals of Electrical Engineering',
        department: 'electrical-engineering',
        departmentName: 'Electrical Engineering',
        level: 'undergraduate',
        courseType: 'core',
        yearLevel: 'Year 1',
        credits: 6,
        description: 'Introduction to electrical engineering principles, circuit analysis, and fundamental concepts in electronics and power systems.',
        longDescription: 'This foundational course introduces students to the core principles of electrical engineering. Students will learn fundamental circuit analysis techniques, explore basic electronic components, and understand the principles of electrical power systems. The course emphasizes both theoretical understanding and practical application through laboratory work and hands-on projects. This is a required core course for all electrical engineering students in their first year.',
        prerequisites: [],
        corequisites: [],
        instructor: {
          id: 'sarah-johnson',
          name: 'Dr. Sarah Johnson',
          title: 'Associate Professor',
          email: 'sarah.johnson@university.edu',
          office: 'Computer Science Building, Room 301',
          officeHours: 'Monday & Wednesday 2:00-4:00 PM, Friday 10:00-12:00 PM',
          bio: 'Dr. Sarah Johnson is an Associate Professor of Computer Science with over 12 years of experience in both industry and academia. She holds a Ph.D. in Computer Science from Stanford University and has published over 30 research papers in the areas of artificial intelligence, machine learning, and educational technology. Before joining the university, she worked as a senior software engineer at Google and Microsoft.',
          specializations: ['Artificial Intelligence', 'Machine Learning', 'Educational Technology', 'Python Programming'],
          rating: 4.8,
          courses: 6
        },
        schedule: {
          lectures: ['Monday 10:00-11:00 AM', 'Wednesday 10:00-11:00 AM', 'Friday 10:00-11:00 AM'],
          labs: ['Thursday 2:00-4:00 PM']
        },
        location: {
          building: 'Computer Science Building',
          room: 'Lecture Hall A',
          mapUrl: 'https://maps.university.edu/cs-building'
        },
        rating: 4.6,
        reviews: 45,
        tags: ['programming', 'algorithms', 'beginner-friendly', 'python', 'problem-solving'],
        learningObjectives: [
          'Understand fundamental programming concepts and write basic Python programs',
          'Analyze problems and design algorithmic solutions',
          'Implement and work with basic data structures (lists, dictionaries, sets)',
          'Apply computational thinking to solve real-world problems',
          'Demonstrate proficiency in debugging and testing code',
          'Understand the ethical implications of computing and technology'
        ],
        assessmentMethods: [
          { type: 'Programming Assignments', percentage: 40, description: '6 individual programming projects of increasing complexity' },
          { type: 'Midterm Exam', percentage: 20, description: 'Written exam covering concepts and code analysis' },
          { type: 'Final Project', percentage: 25, description: 'Comprehensive project demonstrating learned skills' },
          { type: 'Participation & Quizzes', percentage: 15, description: 'Class participation and weekly online quizzes' }
        ],
        textbooks: [
          {
            title: 'Python Crash Course: A Hands-On, Project-Based Introduction to Programming',
            author: 'Eric Matthes',
            isbn: '978-1593279288',
            required: true
          },
          {
            title: 'Think Python: How to Think Like a Computer Scientist',
            author: 'Allen B. Downey',
            isbn: '978-1491939369',
            required: false
          }
        ],
        syllabus: [
          {
            week: 1,
            topic: 'Introduction to Computer Science and Python Basics',
            readings: ['Chapter 1-2 from Python Crash Course'],
            assignments: ['Hello World Program', 'Basic Calculator']
          },
          {
            week: 2,
            topic: 'Variables, Data Types, and Input/Output',
            readings: ['Chapter 3-4 from Python Crash Course'],
            assignments: ['Mad Libs Generator']
          },
          {
            week: 3,
            topic: 'Control Structures: Conditionals and Loops',
            readings: ['Chapter 5-7 from Python Crash Course'],
            assignments: ['Number Guessing Game']
          },
          {
            week: 4,
            topic: 'Functions and Modular Programming',
            readings: ['Chapter 8 from Python Crash Course'],
            assignments: ['Function Library Creation']
          },
          {
            week: 5,
            topic: 'Lists and List Operations',
            readings: ['Chapter 9 from Python Crash Course'],
            assignments: ['To-Do List Manager']
          },
          {
            week: 6,
            topic: 'Dictionaries and Data Organization',
            readings: ['Chapter 10 from Python Crash Course'],
            assignments: ['Student Grade Book']
          },
          {
            week: 7,
            topic: 'File Input/Output and Data Processing',
            readings: ['Chapter 11 from Python Crash Course'],
            assignments: ['Log File Analyzer']
          },
          {
            week: 8,
            topic: 'Midterm Exam and Review',
            readings: [],
            assignments: ['Midterm Preparation']
          }
        ],
        resources: [
          { type: 'video', title: 'Python Programming Tutorial Series', url: '#' },
          { type: 'document', title: 'Course Style Guide', url: '#' },
          { type: 'external', title: 'Python Official Documentation', url: 'https://docs.python.org/' },
          { type: 'external', title: 'Codecademy Python Course', url: '#' }
        ],
        previousOfferings: [
          { semester: 'Fall', year: 2023, instructor: 'Dr. Sarah Johnson', rating: 4.6 },
          { semester: 'Spring', year: 2023, instructor: 'Dr. Sarah Johnson', rating: 4.5 },
          { semester: 'Fall', year: 2022, instructor: 'Prof. Michael Chen', rating: 4.3 }
        ]
      },
      'ee201': {
        id: 'ee201',
        code: 'EE 201',
        title: 'Digital Systems Design',
        department: 'electrical-engineering',
        departmentName: 'Electrical Engineering',
        level: 'undergraduate',
        courseType: 'core',
        yearLevel: 'Year 2',
        credits: 6,
        description: 'Advanced study of data structures, algorithm design, and computational complexity. Includes hands-on programming assignments.',
        longDescription: 'This intermediate course builds upon fundamental programming concepts to explore sophisticated data structures and algorithms. Students will learn to analyze algorithmic efficiency, implement complex data structures including trees, graphs, and hash tables, and solve computational problems using advanced techniques. The course emphasizes both theoretical understanding and practical implementation skills through challenging programming assignments and algorithm analysis exercises.',
        prerequisites: ['CS 101', 'MATH 150'],
        corequisites: ['MATH 200'],
        instructor: {
          id: 'michael-chen',
          name: 'Prof. Michael Chen',
          title: 'Professor',
          email: 'michael.chen@university.edu',
          office: 'Computer Science Building, Room 405',
          officeHours: 'Tuesday & Thursday 1:00-3:00 PM, or by appointment',
          bio: 'Professor Michael Chen is a renowned expert in algorithms and computational complexity theory. He received his Ph.D. from MIT and has been teaching at the university for over 15 years. His research focuses on optimization algorithms and their applications in machine learning and data science. He has authored two textbooks on algorithms and received the Excellence in Teaching award three times.',
          specializations: ['Algorithms', 'Data Structures', 'Computational Complexity', 'Optimization'],
          rating: 4.9,
          courses: 8
        },
        schedule: {
          lectures: ['Tuesday 2:00-3:30 PM', 'Thursday 2:00-3:30 PM'],
          labs: ['Friday 3:00-5:00 PM']
        },
        location: {
          building: 'Computer Science Building',
          room: 'Room 250',
          mapUrl: 'https://maps.university.edu/cs-building'
        },
        rating: 4.8,
        reviews: 32,
        tags: ['data-structures', 'algorithms', 'programming', 'complexity', 'advanced'],
        learningObjectives: [
          'Implement and analyze fundamental data structures (arrays, linked lists, stacks, queues)',
          'Design and implement tree structures (binary trees, BSTs, heaps, tries)',
          'Understand and implement graph algorithms (DFS, BFS, shortest paths)',
          'Analyze algorithm complexity using Big O notation',
          'Apply sorting and searching algorithms effectively',
          'Solve complex programming problems using appropriate data structures'
        ],
        assessmentMethods: [
          { type: 'Programming Assignments', percentage: 45, description: '5 major programming projects implementing data structures' },
          { type: 'Midterm Exams', percentage: 30, description: 'Two written exams covering theory and analysis' },
          { type: 'Final Project', percentage: 20, description: 'Comprehensive project solving a real-world problem' },
          { type: 'Homework & Participation', percentage: 5, description: 'Weekly problem sets and class participation' }
        ],
        textbooks: [
          {
            title: 'Introduction to Algorithms',
            author: 'Cormen, Leiserson, Rivest, and Stein',
            isbn: '978-0262033848',
            required: true
          },
          {
            title: 'Data Structures and Algorithms in Java',
            author: 'Robert Lafore',
            isbn: '978-0672324536',
            required: false
          }
        ],
        syllabus: [
          {
            week: 1,
            topic: 'Review and Arrays/Dynamic Arrays',
            readings: ['Chapter 2 from CLRS'],
            assignments: ['Dynamic Array Implementation']
          },
          {
            week: 2,
            topic: 'Linked Lists and Complexity Analysis',
            readings: ['Chapter 3 from CLRS'],
            assignments: ['Linked List Operations']
          }
        ],
        resources: [
          { type: 'video', title: 'Algorithm Visualization Tools', url: '#' },
          { type: 'document', title: 'Big O Cheat Sheet', url: '#' },
          { type: 'external', title: 'LeetCode Practice Problems', url: 'https://leetcode.com/' }
        ],
        previousOfferings: [
          { semester: 'Fall', year: 2023, instructor: 'Prof. Michael Chen', rating: 4.8 },
          { semester: 'Spring', year: 2023, instructor: 'Prof. Michael Chen', rating: 4.7 }
        ]
      }
    }

    return courses[id] || courses['ee101'] // Fallback to ee101 if course not found
  }

  const course = getCourseDetails(courseId)
  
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

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Breadcrumb */}
      <nav className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/academics" className="text-gray-500 hover:text-gray-700">Academics</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900">{course.code}</span>
          </div>
        </div>
      </nav>

      {/* Course Header */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-4 h-4 rounded-full bg-blue-500" />
                <span className="text-sm font-medium text-primary-600 uppercase tracking-wide">
                  {course.departmentName} • {course.code}
                </span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCourseTypeColor(course.courseType, course.specializationFlow)}`}>
                  {course.courseType === 'core' ? 'Core Subject' : 
                   course.courseType === 'flow' ? course.specializationFlow : 
                   course.courseType === 'elective' ? 'Elective Course' : 'Optional Course'}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                  {course.yearLevel}
                </span>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-6 max-w-3xl">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-3 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">Instructor</div>
                    <Link 
                      href={`/academics/faculty/${course.instructor.id}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {course.instructor.name}
                    </Link>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-3 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">Schedule</div>
                    <div className="text-gray-600">{course.schedule.lectures[0]}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">Location</div>
                    <div className="text-gray-600">{course.location.building}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:ml-8 mt-8 lg:mt-0">
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 w-full lg:w-80">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 mr-2" />
                    <span className="font-semibold text-gray-900">{course.rating}</span>
                    <span className="text-gray-500 ml-1">({course.reviews} reviews)</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{course.credits} credits</div>
                    <div className="text-sm text-gray-600">{course.level}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-center">
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-3 ${getCourseTypeColor(course.courseType, course.specializationFlow)}`}>
                      {course.courseType === 'core' ? 'Core Subject' : 
                       course.courseType === 'flow' ? course.specializationFlow : 
                       course.courseType === 'elective' ? 'Elective Course' : 'Optional Course'}
                    </span>
                    <div className="text-sm text-gray-600">{course.yearLevel}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-primary-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors">
                    Enroll Now
                  </button>
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                      <BookmarkPlus className="h-4 w-4 mr-2" />
                      Save
                    </button>
                    <button className="flex-1 bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BookOpen },
              { id: 'syllabus', label: 'Syllabus', icon: FileText },
              { id: 'instructor', label: 'Instructor', icon: User },
              { id: 'reviews', label: 'Reviews', icon: Star }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-12">
              {/* Course Description */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Description</h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {course.longDescription}
                </p>
              </div>

              {/* Learning Objectives */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Target className="h-6 w-6 mr-3 text-primary-600" />
                  Learning Objectives
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.learningObjectives.map((objective, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{objective}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prerequisites */}
              {(course.prerequisites.length > 0 || course.corequisites.length > 0) && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <AlertCircle className="h-6 w-6 mr-3 text-orange-600" />
                    Requirements
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {course.prerequisites.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Prerequisites</h3>
                        <div className="space-y-2">
                          {course.prerequisites.map((prereq, index) => (
                            <div key={index} className="flex items-center">
                              <div className="w-2 h-2 bg-red-500 rounded-full mr-3" />
                              <span className="text-gray-700">{prereq}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {course.corequisites.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Corequisites</h3>
                        <div className="space-y-2">
                          {course.corequisites.map((coreq, index) => (
                            <div key={index} className="flex items-center">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                              <span className="text-gray-700">{coreq}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Assessment Methods */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Award className="h-6 w-6 mr-3 text-primary-600" />
                  Assessment & Grading
                </h2>
                <div className="space-y-4">
                  {course.assessmentMethods.map((method, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold text-gray-900">{method.type}</h3>
                        <span className="text-primary-600 font-medium">{method.percentage}%</span>
                      </div>
                      <p className="text-gray-600">{method.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Schedule Details */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Calendar className="h-6 w-6 mr-3 text-primary-600" />
                  Schedule & Location
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Class Schedule</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="font-medium text-gray-700">Lectures</div>
                        {course.schedule.lectures.map((lecture, index) => (
                          <div key={index} className="text-gray-600">{lecture}</div>
                        ))}
                      </div>
                      {course.schedule.labs && (
                        <div>
                          <div className="font-medium text-gray-700">Laboratory</div>
                          {course.schedule.labs.map((lab, index) => (
                            <div key={index} className="text-gray-600">{lab}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
                    <div className="space-y-2">
                      <div className="text-gray-700">
                        <span className="font-medium">Building:</span> {course.location.building}
                      </div>
                      <div className="text-gray-700">
                        <span className="font-medium">Room:</span> {course.location.room}
                      </div>
                      {course.location.mapUrl && (
                        <Link 
                          href={course.location.mapUrl}
                          className="inline-flex items-center text-primary-600 hover:text-primary-700"
                        >
                          <MapPin className="h-4 w-4 mr-1" />
                          View on map
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Required Materials */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Required Materials</h2>
                <div className="space-y-4">
                  {course.textbooks.map((book, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{book.title}</h3>
                          <p className="text-gray-600">by {book.author}</p>
                          <p className="text-sm text-gray-500">ISBN: {book.isbn}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          book.required 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {book.required ? 'Required' : 'Optional'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resources */}
              {course.resources.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Additional Resources</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.resources.map((resource, index) => {
                      const getIcon = (type: string) => {
                        switch (type) {
                          case 'video': return Video
                          case 'document': return FileText
                          case 'external': return ExternalLink
                          default: return FileText
                        }
                      }
                      const Icon = getIcon(resource.type)
                      
                      return (
                        <Link
                          key={index}
                          href={resource.url}
                          className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                        >
                          <Icon className="h-5 w-5 text-primary-600 mr-3" />
                          <span className="text-gray-900">{resource.title}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Syllabus Tab */}
          {activeTab === 'syllabus' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Course Syllabus</h2>
              <div className="space-y-6">
                {course.syllabus.map((week, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold mr-4">
                        {week.week}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{week.topic}</h3>
                    </div>
                    
                    {week.readings && week.readings.length > 0 && (
                      <div className="mb-3">
                        <h4 className="font-medium text-gray-700 mb-2">Readings:</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {week.readings.map((reading, idx) => (
                            <li key={idx} className="text-gray-600">{reading}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {week.assignments && week.assignments.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Assignments:</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {week.assignments.map((assignment, idx) => (
                            <li key={idx} className="text-gray-600">{assignment}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">Full Syllabus Document</h3>
                    <p className="text-gray-600">Download the complete syllabus with detailed policies and schedule.</p>
                  </div>
                  <button className="flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Instructor Tab */}
          {activeTab === 'instructor' && (
            <div className="max-w-4xl">
              <div className="bg-white border border-gray-200 rounded-xl p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center">
                    <User className="h-12 w-12 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {course.instructor.name}
                    </h2>
                    <p className="text-lg text-gray-600 mb-4">{course.instructor.title}</p>
                    
                    <div className="flex items-center space-x-6 mb-6">
                      <div className="flex items-center">
                        <Star className="h-5 w-5 text-yellow-400 mr-2" />
                        <span className="font-medium text-gray-900">{course.instructor.rating}</span>
                        <span className="text-gray-500 ml-1">rating</span>
                      </div>
                      <div className="text-gray-600">
                        {course.instructor.courses} courses taught
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
                        <div className="space-y-2 text-gray-600">
                          <div>{course.instructor.email}</div>
                          <div>{course.instructor.office}</div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Office Hours</h3>
                        <div className="text-gray-600">{course.instructor.officeHours}</div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Specializations</h3>
                      <div className="flex flex-wrap gap-2">
                        {course.instructor.specializations.map((spec, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Biography</h3>
                      <p className="text-gray-700 leading-relaxed">{course.instructor.bio}</p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <Link
                        href={`/academics/faculty/${course.instructor.id}`}
                        className="inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        View Full Profile
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Course Reviews</h2>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 mr-2" />
                    <span className="font-medium text-gray-900">{course.rating}</span>
                    <span className="text-gray-500 ml-1">({course.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Previous Offerings */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Previous Offerings</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {course.previousOfferings.map((offering, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="text-sm font-medium text-gray-900">
                        {offering.semester} {offering.year}
                      </div>
                      <div className="text-sm text-gray-600">{offering.instructor}</div>
                      <div className="flex items-center mt-2">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <span className="text-sm font-medium">{offering.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Star className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Reviews Coming Soon</h3>
                <p className="text-gray-600">
                  Student reviews and ratings will be available after the course begins.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}