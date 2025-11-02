'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  BookOpen, 
  Award, 
  GraduationCap,
  Star,
  ExternalLink,
  Download,
  FileText,
  Users,
  Clock,
  ChevronRight,
  Building,
  Globe
} from 'lucide-react'

// Extended faculty interface
interface FacultyMember {
  id: string
  name: string
  title: string
  department: string
  departmentName: string
  email: string
  phone?: string
  office: string
  officeHours: string
  bio: string
  education: {
    degree: string
    institution: string
    year: number
    field: string
  }[]
  specializations: string[]
  researchInterests: string[]
  rating: number
  totalReviews: number
  coursesCount: number
  yearsExperience: number
  courses: {
    id: string
    code: string
    title: string
    semester: string
    year: number
    enrollment: number
    rating: number
  }[]
  publications: {
    title: string
    authors: string[]
    journal: string
    year: number
    doi?: string
    type: 'journal' | 'conference' | 'book' | 'chapter'
  }[]
  awards: {
    title: string
    organization: string
    year: number
    description?: string
  }[]
  professionalExperience: {
    position: string
    organization: string
    startYear: number
    endYear?: number
    description: string
  }[]
  researchProjects: {
    title: string
    role: string
    fundingAgency?: string
    amount?: string
    startYear: number
    endYear?: number
    description: string
  }[]
  websites: {
    type: 'personal' | 'research' | 'google-scholar' | 'linkedin' | 'orcid'
    url: string
    label: string
  }[]
}

export default function FacultyProfilePage() {
  const params = useParams()
  const facultyId = params.facultyId as string
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'research' | 'publications'>('overview')

  // Sample faculty data - in a real app, this would come from an API
  const getFacultyDetails = (id: string): FacultyMember => {
    const faculty: Record<string, FacultyMember> = {
      'sarah-johnson': {
        id: 'sarah-johnson',
        name: 'Dr. Sarah Johnson',
        title: 'Associate Professor',
        department: 'computer-science',
        departmentName: 'Computer Science',
        email: 'sarah.johnson@university.edu',
        phone: '+1 (555) 123-4567',
        office: 'Computer Science Building, Room 301',
        officeHours: 'Monday & Wednesday 2:00-4:00 PM, Friday 10:00-12:00 PM',
        bio: 'Dr. Sarah Johnson is an Associate Professor of Computer Science with over 12 years of experience in both industry and academia. She holds a Ph.D. in Computer Science from Stanford University and has published over 30 research papers in the areas of artificial intelligence, machine learning, and educational technology. Before joining the university, she worked as a senior software engineer at Google and Microsoft, where she contributed to major projects in AI and cloud computing. Her current research focuses on developing intelligent tutoring systems and applying machine learning to improve educational outcomes.',
        education: [
          {
            degree: 'Ph.D.',
            institution: 'Stanford University',
            year: 2012,
            field: 'Computer Science'
          },
          {
            degree: 'M.S.',
            institution: 'MIT',
            year: 2008,
            field: 'Computer Science'
          },
          {
            degree: 'B.S.',
            institution: 'UC Berkeley',
            year: 2006,
            field: 'Computer Science & Mathematics'
          }
        ],
        specializations: ['Artificial Intelligence', 'Machine Learning', 'Educational Technology', 'Python Programming'],
        researchInterests: [
          'Intelligent Tutoring Systems',
          'Machine Learning in Education',
          'Natural Language Processing',
          'Computer Vision',
          'Human-Computer Interaction',
          'Adaptive Learning Systems'
        ],
        rating: 4.8,
        totalReviews: 156,
        coursesCount: 6,
        yearsExperience: 12,
        courses: [
          {
            id: 'ee101',
            code: 'EE 101',
            title: 'Fundamentals of Electrical Engineering',
            semester: 'Fall',
            year: 2024,
            enrollment: 0,
            rating: 4.6
          },
          {
            id: 'ee301',
            code: 'EE 301',
            title: 'Power Electronics',
            semester: 'Spring',
            year: 2024,
            enrollment: 0,
            rating: 4.9
          },
          {
            id: 'ee401',
            code: 'EE 401',
            title: 'Advanced Signal Processing',
            semester: 'Fall',
            year: 2023,
            enrollment: 0,
            rating: 4.7
          }
        ],
        publications: [
          {
            title: 'Adaptive Learning Systems: A Comprehensive Survey',
            authors: ['Sarah Johnson', 'Michael Chen', 'Lisa Wang'],
            journal: 'Journal of Educational Technology Research',
            year: 2024,
            type: 'journal',
            doi: '10.1234/jetr.2024.001'
          },
          {
            title: 'Machine Learning Approaches to Personalized Education',
            authors: ['Sarah Johnson', 'David Kim'],
            journal: 'Proceedings of ICML 2023',
            year: 2023,
            type: 'conference'
          },
          {
            title: 'Natural Language Processing in Educational Applications',
            authors: ['Sarah Johnson'],
            journal: 'AI in Education Quarterly',
            year: 2023,
            type: 'journal'
          },
          {
            title: 'Deep Learning for Student Performance Prediction',
            authors: ['Sarah Johnson', 'Emily Rodriguez', 'James Martinez'],
            journal: 'Educational Data Mining Conference',
            year: 2022,
            type: 'conference'
          }
        ],
        awards: [
          {
            title: 'Excellence in Teaching Award',
            organization: 'University Teaching Committee',
            year: 2023,
            description: 'Recognized for outstanding contributions to undergraduate computer science education'
          },
          {
            title: 'Best Paper Award',
            organization: 'International Conference on AI in Education',
            year: 2022,
            description: 'For research on adaptive learning systems'
          },
          {
            title: 'NSF CAREER Award',
            organization: 'National Science Foundation',
            year: 2020,
            description: 'Five-year research grant for intelligent tutoring systems'
          }
        ],
        professionalExperience: [
          {
            position: 'Senior Software Engineer',
            organization: 'Google',
            startYear: 2014,
            endYear: 2018,
            description: 'Led development of machine learning features for Google Cloud Platform. Worked on large-scale distributed systems and AI infrastructure.'
          },
          {
            position: 'Software Engineer',
            organization: 'Microsoft Research',
            startYear: 2012,
            endYear: 2014,
            description: 'Developed natural language processing algorithms for Microsoft Office products. Published research on AI applications in productivity software.'
          }
        ],
        researchProjects: [
          {
            title: 'Intelligent Tutoring Systems for Computer Science Education',
            role: 'Principal Investigator',
            fundingAgency: 'National Science Foundation',
            amount: '$750,000',
            startYear: 2020,
            endYear: 2025,
            description: 'Developing AI-powered tutoring systems that adapt to individual student learning styles and provide personalized feedback for programming courses.'
          },
          {
            title: 'Machine Learning for Educational Assessment',
            role: 'Co-Principal Investigator',
            fundingAgency: 'Department of Education',
            amount: '$450,000',
            startYear: 2022,
            endYear: 2024,
            description: 'Creating automated assessment tools that use machine learning to evaluate student programming assignments and provide detailed feedback.'
          }
        ],
        websites: [
          {
            type: 'personal',
            url: 'https://sarahjohnson.cs.university.edu',
            label: 'Personal Website'
          },
          {
            type: 'google-scholar',
            url: 'https://scholar.google.com/citations?user=xyz123',
            label: 'Google Scholar'
          },
          {
            type: 'linkedin',
            url: 'https://linkedin.com/in/drsarahjohnson',
            label: 'LinkedIn'
          }
        ]
      },
      'michael-chen': {
        id: 'michael-chen',
        name: 'Prof. Michael Chen',
        title: 'Professor',
        department: 'computer-science',
        departmentName: 'Computer Science',
        email: 'michael.chen@university.edu',
        phone: '+1 (555) 234-5678',
        office: 'Computer Science Building, Room 405',
        officeHours: 'Tuesday & Thursday 1:00-3:00 PM, or by appointment',
        bio: 'Professor Michael Chen is a renowned expert in algorithms and computational complexity theory. He received his Ph.D. from MIT and has been teaching at the university for over 15 years. His research focuses on optimization algorithms and their applications in machine learning and data science. He has authored two textbooks on algorithms and received the Excellence in Teaching award three times. Prof. Chen has extensive collaboration with industry partners and has consulted for major technology companies on algorithmic problems.',
        education: [
          {
            degree: 'Ph.D.',
            institution: 'MIT',
            year: 2009,
            field: 'Computer Science'
          },
          {
            degree: 'M.S.',
            institution: 'Carnegie Mellon University',
            year: 2005,
            field: 'Computer Science'
          },
          {
            degree: 'B.S.',
            institution: 'Caltech',
            year: 2003,
            field: 'Mathematics & Computer Science'
          }
        ],
        specializations: ['Algorithms', 'Data Structures', 'Computational Complexity', 'Optimization'],
        researchInterests: [
          'Algorithm Design and Analysis',
          'Computational Complexity Theory',
          'Approximation Algorithms',
          'Graph Algorithms',
          'Parallel and Distributed Algorithms',
          'Machine Learning Theory'
        ],
        rating: 4.9,
        totalReviews: 203,
        coursesCount: 8,
        yearsExperience: 15,
        courses: [
          {
            id: 'ee201',
            code: 'EE 201',
            title: 'Digital Systems Design',
            semester: 'Fall',
            year: 2024,
            enrollment: 0,
            rating: 4.8
          },
          {
            id: 'ee302',
            code: 'EE 302',
            title: 'Control Systems Engineering',
            semester: 'Spring',
            year: 2024,
            enrollment: 0,
            rating: 4.9
          }
        ],
        publications: [
          {
            title: 'Approximation Algorithms for NP-Hard Problems',
            authors: ['Michael Chen'],
            journal: 'ACM Computing Surveys',
            year: 2024,
            type: 'journal'
          },
          {
            title: 'Parallel Graph Algorithms for Modern Architectures',
            authors: ['Michael Chen', 'David Kim', 'Lisa Wang'],
            journal: 'SIAM Journal on Computing',
            year: 2023,
            type: 'journal'
          }
        ],
        awards: [
          {
            title: 'Excellence in Teaching Award',
            organization: 'University Teaching Committee',
            year: 2021,
            description: 'Third time recipient for exceptional undergraduate instruction'
          },
          {
            title: 'ACM Distinguished Scientist',
            organization: 'Association for Computing Machinery',
            year: 2019
          }
        ],
        professionalExperience: [
          {
            position: 'Research Scientist',
            organization: 'IBM Research',
            startYear: 2009,
            endYear: 2012,
            description: 'Developed optimization algorithms for cloud computing resource allocation and distributed systems.'
          }
        ],
        researchProjects: [
          {
            title: 'Scalable Graph Algorithms for Big Data',
            role: 'Principal Investigator',
            fundingAgency: 'NSF',
            amount: '$650,000',
            startYear: 2021,
            endYear: 2024,
            description: 'Developing efficient algorithms for processing large-scale graph data in distributed computing environments.'
          }
        ],
        websites: [
          {
            type: 'personal',
            url: 'https://michaelchen.cs.university.edu',
            label: 'Personal Website'
          },
          {
            type: 'google-scholar',
            url: 'https://scholar.google.com/citations?user=abc456',
            label: 'Google Scholar'
          }
        ]
      }
    }

    return faculty[id] || faculty['sarah-johnson'] // Fallback to sarah-johnson if faculty not found
  }

  const faculty = getFacultyDetails(facultyId)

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
            <Link href="/academics#faculty" className="text-gray-500 hover:text-gray-700">Faculty</Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900">{faculty.name}</span>
          </div>
        </div>
      </nav>

      {/* Faculty Profile Header */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-12">
            {/* Profile Image and Basic Info */}
            <div className="flex-shrink-0 text-center lg:text-left mb-8 lg:mb-0">
              <div className="w-48 h-48 mx-auto lg:mx-0 bg-primary-600 rounded-full flex items-center justify-center mb-6">
                <User className="h-24 w-24 text-white" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-center lg:justify-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-2" />
                  <span className="font-semibold text-gray-900">{faculty.rating}</span>
                  <span className="text-gray-500 ml-1">({faculty.totalReviews} reviews)</span>
                </div>
                
                <div className="text-center lg:text-left space-y-1 text-sm text-gray-600">
                  <div>{faculty.yearsExperience} years experience</div>
                  <div>{faculty.coursesCount} courses taught</div>
                </div>

                {/* Contact Quick Actions */}
                <div className="flex flex-col space-y-2 pt-4">
                  <a
                    href={`mailto:${faculty.email}`}
                    className="inline-flex items-center justify-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </a>
                  <button className="inline-flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </button>
                </div>
              </div>
            </div>

            {/* Main Profile Information */}
            <div className="flex-1">
              <div className="mb-6">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {faculty.name}
                </h1>
                <p className="text-xl text-primary-600 mb-2">{faculty.title}</p>
                <p className="text-lg text-gray-600">{faculty.departmentName} Department</p>
              </div>

              {/* Specializations Tags */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Specializations</h3>
                <div className="flex flex-wrap gap-2">
                  {faculty.specializations.map((spec, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <a href={`mailto:${faculty.email}`} className="text-primary-600 hover:text-primary-700">
                        {faculty.email}
                      </a>
                    </div>
                    {faculty.phone && (
                      <div className="flex items-center">
                        <Phone className="h-5 w-5 text-gray-400 mr-3" />
                        <span className="text-gray-700">{faculty.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-700">{faculty.office}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Office Hours</h3>
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <span className="text-gray-700">{faculty.officeHours}</span>
                  </div>
                </div>
              </div>

              {/* External Links */}
              {faculty.websites.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Links</h3>
                  <div className="flex flex-wrap gap-3">
                    {faculty.websites.map((website, index) => {
                      const getIcon = (type: string) => {
                        switch (type) {
                          case 'personal': return Globe
                          case 'google-scholar': return FileText
                          case 'linkedin': return ExternalLink
                          default: return ExternalLink
                        }
                      }
                      const Icon = getIcon(website.type)
                      
                      return (
                        <a
                          key={index}
                          href={website.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <Icon className="h-4 w-4 mr-2" />
                          {website.label}
                        </a>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Biography Preview */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Biography</h3>
                <p className="text-gray-700 leading-relaxed">
                  {faculty.bio.length > 300 ? `${faculty.bio.substring(0, 300)}...` : faculty.bio}
                </p>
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
              { id: 'overview', label: 'Overview', icon: User },
              { id: 'courses', label: 'Courses', icon: BookOpen },
              { id: 'research', label: 'Research', icon: Award },
              { id: 'publications', label: 'Publications', icon: FileText }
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
              {/* Full Biography */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Biography</h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {faculty.bio}
                </p>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <GraduationCap className="h-6 w-6 mr-3 text-primary-600" />
                  Education
                </h2>
                <div className="space-y-4">
                  {faculty.education.map((edu, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {edu.degree} in {edu.field}
                          </h3>
                          <p className="text-primary-600 font-medium">{edu.institution}</p>
                        </div>
                        <span className="text-gray-500 font-medium">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Interests */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Research Interests</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {faculty.researchInterests.map((interest, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mr-3" />
                      <span className="text-gray-700">{interest}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Experience */}
              {faculty.professionalExperience.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Building className="h-6 w-6 mr-3 text-primary-600" />
                    Professional Experience
                  </h2>
                  <div className="space-y-6">
                    {faculty.professionalExperience.map((exp, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                            <p className="text-primary-600 font-medium">{exp.organization}</p>
                          </div>
                          <span className="text-gray-500 font-medium">
                            {exp.startYear} - {exp.endYear || 'Present'}
                          </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Awards & Honors */}
              {faculty.awards.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Award className="h-6 w-6 mr-3 text-primary-600" />
                    Awards & Honors
                  </h2>
                  <div className="space-y-4">
                    {faculty.awards.map((award, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{award.title}</h3>
                            <p className="text-primary-600 font-medium mb-2">{award.organization}</p>
                            {award.description && (
                              <p className="text-gray-700">{award.description}</p>
                            )}
                          </div>
                          <span className="text-gray-500 font-medium">{award.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Courses Taught</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {faculty.courses.map((course, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          <Link 
                            href={`/academics/courses/${course.id}`}
                            className="hover:text-primary-600 transition-colors"
                          >
                            {course.code}: {course.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600">{course.semester} {course.year}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center mb-1">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="font-medium text-gray-900">{course.rating}</span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {course.semester} {course.year}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/academics/courses/${course.id}`}
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                    >
                      View Course Details
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Research Tab */}
          {activeTab === 'research' && (
            <div className="space-y-12">
              {/* Active Research Projects */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Research Projects</h2>
                <div className="space-y-6">
                  {faculty.researchProjects.map((project, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                            <span className="font-medium">{project.role}</span>
                            {project.fundingAgency && (
                              <span>Funded by: {project.fundingAgency}</span>
                            )}
                            {project.amount && (
                              <span className="text-green-600 font-medium">{project.amount}</span>
                            )}
                          </div>
                          <div className="text-sm text-gray-600 mb-4">
                            {project.startYear} - {project.endYear || 'Ongoing'}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Interests Detailed */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Research Areas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {faculty.researchInterests.map((interest, index) => (
                    <div key={index} className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-primary-600 rounded-full mr-3" />
                        <span className="font-medium text-primary-900">{interest}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Publications Tab */}
          {activeTab === 'publications' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Publications</h2>
                <div className="text-sm text-gray-600">
                  {faculty.publications.length} publications
                </div>
              </div>
              
              <div className="space-y-6">
                {faculty.publications.map((pub, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{pub.title}</h3>
                        <div className="text-gray-700 mb-2">
                          <span className="font-medium">Authors:</span> {pub.authors.join(', ')}
                        </div>
                        <div className="text-gray-600 mb-2">
                          <span className="font-medium">Published in:</span> {pub.journal}
                        </div>
                        {pub.doi && (
                          <div className="text-sm text-gray-500">
                            DOI: {pub.doi}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col items-end">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-2 ${
                          pub.type === 'journal' ? 'bg-blue-100 text-blue-800' :
                          pub.type === 'conference' ? 'bg-green-100 text-green-800' :
                          pub.type === 'book' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {pub.type}
                        </span>
                        <span className="text-gray-500 font-medium">{pub.year}</span>
                      </div>
                    </div>
                    
                    {pub.doi && (
                      <div className="flex justify-end">
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          View Publication
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}