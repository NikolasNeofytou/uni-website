import React from 'react'
import { GraduationCap, Users, BookOpen, Award } from 'lucide-react'

const DepartmentOverview = () => {
  const departments = [
    {
      name: 'Computer Science',
      courses: 45,
      students: 1200,
      description: 'Cutting-edge programs in AI, software engineering, and cybersecurity.',
      color: 'bg-blue-500',
    },
    {
      name: 'Engineering',
      courses: 52,
      students: 980,
      description: 'Comprehensive engineering programs from mechanical to aerospace.',
      color: 'bg-green-500',
    },
    {
      name: 'Business',
      courses: 38,
      students: 850,
      description: 'Modern business education with focus on entrepreneurship and innovation.',
      color: 'bg-purple-500',
    },
    {
      name: 'Mathematics',
      courses: 32,
      students: 420,
      description: 'Pure and applied mathematics with strong research opportunities.',
      color: 'bg-red-500',
    },
    {
      name: 'Biology',
      courses: 41,
      students: 650,
      description: 'Life sciences programs with state-of-the-art research facilities.',
      color: 'bg-orange-500',
    },
    {
      name: 'Psychology',
      courses: 29,
      students: 540,
      description: 'Comprehensive psychology programs with clinical and research tracks.',
      color: 'bg-pink-500',
    },
  ]

  const stats = [
    {
      icon: BookOpen,
      value: '200+',
      label: 'Courses Available',
      description: 'Across all departments',
    },
    {
      icon: Users,
      value: '15,000+',
      label: 'Students Enrolled',
      description: 'In academic programs',
    },
    {
      icon: GraduationCap,
      value: '95%',
      label: 'Graduation Rate',
      description: 'Within 4-6 years',
    },
    {
      icon: Award,
      value: '850+',
      label: 'Faculty Members',
      description: 'Expert instructors',
    },
  ]

  return (
    <section className="py-16 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Statistics */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Academic Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive academic programs are designed to prepare students 
              for success in their chosen fields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-200 hover:shadow-xl transition-shadow"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary-100 rounded-full">
                      <Icon className="h-8 w-8 text-primary-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-gray-700 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.description}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Departments */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Academic Departments
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our diverse range of departments, each offering specialized 
              programs and research opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl hover:border-gray-300 transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-4 h-4 rounded-full ${dept.color} mr-3`} />
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {dept.name}
                  </h3>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {dept.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    <span>{dept.courses} courses</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{dept.students} students</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Start Your Academic Journey?
          </h3>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            Explore our course catalog and find the perfect program to match your 
            interests and career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors">
              Browse All Courses
            </button>
            <button className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-600 transition-colors">
              Schedule Advising
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DepartmentOverview