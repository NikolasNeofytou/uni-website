'use client';

import { useState } from 'react';
import { Search, Filter, Grid3X3, List } from 'lucide-react';
import { FacilityCategory, getAllCategories, facilityCategories } from '@/data/facilities';

interface FacilitiesSearchProps {
  onSearch?: (query: string) => void;
  onCategoryFilter?: (category: FacilityCategory | 'All') => void;
  onViewChange?: (view: 'grid' | 'list') => void;
  searchQuery?: string;
  selectedCategory?: FacilityCategory | 'All';
  currentView?: 'grid' | 'list';
}

export default function FacilitiesSearch({
  onSearch,
  onCategoryFilter,
  onViewChange,
  searchQuery = '',
  selectedCategory = 'All',
  currentView = 'grid'
}: FacilitiesSearchProps) {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [showFilters, setShowFilters] = useState(false);

  const categories = getAllCategories();

  const handleSearchChange = (query: string) => {
    setLocalSearchQuery(query);
    onSearch?.(query);
  };

  const handleCategoryChange = (category: FacilityCategory | 'All') => {
    onCategoryFilter?.(category);
  };

  const handleViewChange = (view: 'grid' | 'list') => {
    onViewChange?.(view);
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
          placeholder="Search facilities, amenities, or services..."
          value={localSearchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryChange('All')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Facilities
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {facilityCategories[category].name}
              </button>
            ))}
          </div>

          {/* Advanced Filters Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => handleViewChange('grid')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
              currentView === 'grid'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Grid3X3 className="h-4 w-4" />
            Grid
          </button>
          <button
            onClick={() => handleViewChange('list')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
              currentView === 'list'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <List className="h-4 w-4" />
            List
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
          <h3 className="font-semibold text-gray-900 mb-4">Filter Options</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Amenities Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amenities
              </label>
              <div className="space-y-2">
                {['WiFi', 'Parking', 'Accessibility Features', 'Food Services', 'Study Spaces'].map((amenity) => (
                  <label key={amenity} className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Hours Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Operating Hours
              </label>
              <div className="space-y-2">
                {['24/7 Access', 'Extended Hours', 'Standard Hours', 'Weekend Hours'].map((hours) => (
                  <label key={hours} className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">{hours}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Capacity Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Capacity
              </label>
              <div className="space-y-2">
                {['Small (1-50)', 'Medium (51-200)', 'Large (201-500)', 'Very Large (500+)'].map((capacity) => (
                  <label key={capacity} className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">{capacity}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Apply Filters
            </button>
            <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors">
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
