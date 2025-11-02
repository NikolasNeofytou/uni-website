'use client'

import React from 'react'
import { Filter } from 'lucide-react'

interface CourseFiltersProps {
  selectedDepartment: string
  selectedLevel: string
  selectedCredits: string
  onDepartmentChange: (department: string) => void
  onLevelChange: (level: string) => void
  onCreditsChange: (credits: string) => void
}

const CourseFilters: React.FC<CourseFiltersProps> = ({
  selectedDepartment,
  selectedLevel,
  selectedCredits,
  onDepartmentChange,
  onLevelChange,
  onCreditsChange,
}) => {
  const departments = [
    { value: 'all', label: 'All Departments' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'psychology', label: 'Psychology' },
    { value: 'english', label: 'English Literature' },
    { value: 'history', label: 'History' },
    { value: 'economics', label: 'Economics' },
    { value: 'art', label: 'Fine Arts' },
  ]

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'undergraduate', label: 'Undergraduate' },
    { value: 'graduate', label: 'Graduate' },
    { value: 'doctoral', label: 'Doctoral' },
  ]

  const credits = [
    { value: 'all', label: 'All Credits' },
    { value: '1-2', label: '1-2 Credits' },
    { value: '3-4', label: '3-4 Credits' },
    { value: '5-6', label: '5-6 Credits' },
    { value: '6+', label: '6+ Credits' },
  ]

  return (
    <section className="py-6 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            {/* Department Filter */}
            <div className="flex-1 min-w-0">
              <select
                value={selectedDepartment}
                onChange={(e) => onDepartmentChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              >
                {departments.map((dept) => (
                  <option key={dept.value} value={dept.value}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div className="flex-1 min-w-0">
              <select
                value={selectedLevel}
                onChange={(e) => onLevelChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              >
                {levels.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Credits Filter */}
            <div className="flex-1 min-w-0">
              <select
                value={selectedCredits}
                onChange={(e) => onCreditsChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              >
                {credits.map((credit) => (
                  <option key={credit.value} value={credit.value}>
                    {credit.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                onDepartmentChange('all')
                onLevelChange('all')
                onCreditsChange('all')
              }}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CourseFilters