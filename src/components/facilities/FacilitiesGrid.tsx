'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import FacilityCard from './FacilityCard';
import FacilitiesSearch from './FacilitiesSearch';
import { facilities, searchFacilities, getFacilitiesByCategory, FacilityCategory } from '@/data/facilities';

export default function FacilitiesGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FacilityCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredFacilities = useMemo(() => {
    let filtered = facilities;

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = getFacilitiesByCategory(selectedCategory);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = searchFacilities(searchQuery).filter(facility => 
        selectedCategory === 'All' || facility.category === selectedCategory
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryFilter = (category: FacilityCategory | 'All') => {
    setSelectedCategory(category);
  };

  const handleViewChange = (view: 'grid' | 'list') => {
    setViewMode(view);
  };

  return (
    <div id="facilities-grid" className="space-y-8">
      {/* Search and Filter Controls */}
      <FacilitiesSearch
        onSearch={handleSearch}
        onCategoryFilter={handleCategoryFilter}
        onViewChange={handleViewChange}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        currentView={viewMode}
      />

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {searchQuery ? 'Search Results' : selectedCategory === 'All' ? 'All Facilities' : `${selectedCategory} Facilities`}
          </h3>
          <p className="text-sm text-gray-600">
            {filteredFacilities.length} {filteredFacilities.length === 1 ? 'facility' : 'facilities'} found
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>
      </div>

      {/* No Results */}
      {filteredFacilities.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No facilities found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search terms or filters to find what you're looking for.
          </p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Facilities Grid/List */}
      {filteredFacilities.length > 0 && (
        <motion.div 
          className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-6"
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {filteredFacilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <FacilityCard facility={facility} viewMode={viewMode} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Load More Button (for future pagination) */}
      {filteredFacilities.length >= 9 && (
        <div className="text-center pt-8">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium">
            Load More Facilities
          </button>
        </div>
      )}
    </div>
  );
}
