'use client'

import React from 'react'
import { Filter } from 'lucide-react'
import { eceCoursesDatabase } from '@/data/courses'

interface CourseFiltersProps {
  selectedCategory: string
  selectedLevel: string
  selectedCredits: string
  onCategoryChange: (category: string) => void
  onLevelChange: (level: string) => void
  onCreditsChange: (credits: string) => void
}

const CourseFilters: React.FC<CourseFiltersProps> = ({
  selectedCategory,
  selectedLevel,
  selectedCredits,
  onCategoryChange,
  onLevelChange,
  onCreditsChange,
}) => {
  // Extract unique categories from the course database
  const courseCategories = Array.from(
    new Set(eceCoursesDatabase.map(course => course.category))
  ).sort()

  const categories = [
    { value: 'all', label: 'All Categories' },
    ...courseCategories.map(category => ({ value: category, label: category }))
  ]

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'Undergraduate', label: 'Undergraduate' },
    { value: 'Graduate', label: 'Graduate' }
  ]

  const creditOptions = [
    { value: 'all', label: 'Any Credits' },
    { value: '3', label: '3 Credits' },
    { value: '4', label: '4 Credits' }
  ]

  const handleClearFilters = () => {
    onCategoryChange('all')
    onLevelChange('all')
    onCreditsChange('all')
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Filter Courses</h3>
        </div>
        <button
          onClick={handleClearFilters}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Category Filter */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Level Filter */}
        <div>
          <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
            Level
          </label>
          <select
            id="level"
            value={selectedLevel}
            onChange={(e) => onLevelChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {levels.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        </div>

        {/* Credits Filter */}
        <div>
          <label htmlFor="credits" className="block text-sm font-medium text-gray-700 mb-2">
            Credits
          </label>
          <select
            id="credits"
            value={selectedCredits}
            onChange={(e) => onCreditsChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {creditOptions.map((credit) => (
              <option key={credit.value} value={credit.value}>
                {credit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters */}
      {(selectedCategory !== 'all' || selectedLevel !== 'all' || selectedCredits !== 'all') && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600">Active filters:</span>
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {selectedCategory}
                <button
                  onClick={() => onCategoryChange('all')}
                  className="ml-1.5 inline-flex h-3 w-3 items-center justify-center rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-600"
                >
                  ×
                </button>
              </span>
            )}
            {selectedLevel !== 'all' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {selectedLevel}
                <button
                  onClick={() => onLevelChange('all')}
                  className="ml-1.5 inline-flex h-3 w-3 items-center justify-center rounded-full text-green-400 hover:bg-green-200 hover:text-green-600"
                >
                  ×
                </button>
              </span>
            )}
            {selectedCredits !== 'all' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {selectedCredits} Credits
                <button
                  onClick={() => onCreditsChange('all')}
                  className="ml-1.5 inline-flex h-3 w-3 items-center justify-center rounded-full text-purple-400 hover:bg-purple-200 hover:text-purple-600"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default CourseFilters