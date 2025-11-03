'use client'

import React from 'react'

interface EventFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const EventFilters: React.FC<EventFiltersProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  const categories = [
    { id: 'all', name: 'All Events', color: 'bg-gray-500' },
    { id: 'academic', name: 'Academic', color: 'bg-blue-500' },
    { id: 'career', name: 'Career', color: 'bg-green-500' },
    { id: 'cultural', name: 'Cultural', color: 'bg-purple-500' },
    { id: 'sports', name: 'Sports', color: 'bg-red-500' },
    { id: 'social', name: 'Social', color: 'bg-pink-500' },
    { id: 'workshop', name: 'Workshops', color: 'bg-blue-600' },
    { id: 'ceremony', name: 'Ceremonies', color: 'bg-indigo-500' },
  ]

  return (
    <section className="py-6 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap mr-4">
            Filter by category:
          </span>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <div
                className={`w-3 h-3 rounded-full ${category.color} ${
                  selectedCategory === category.id ? 'bg-white' : ''
                }`}
              />
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventFilters

