'use client';

import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Home, 
  Zap, 
  UtensilsCrossed, 
  Building2, 
  Microscope 
} from 'lucide-react';
import { FacilityCategory, facilityCategories, getFacilitiesByCategory } from '@/data/facilities';

const iconMap = {
  GraduationCap,
  Home,
  Zap,
  UtensilsCrossed,
  Building2,
  Microscope
};

const colorMap = {
  blue: 'bg-blue-100 text-blue-600 hover:bg-blue-200',
  green: 'bg-green-100 text-green-600 hover:bg-green-200',
  orange: 'bg-orange-100 text-orange-600 hover:bg-orange-200',
  red: 'bg-red-100 text-red-600 hover:bg-red-200',
  purple: 'bg-purple-100 text-purple-600 hover:bg-purple-200',
  indigo: 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
};

interface FacilityCategoriesProps {
  onCategorySelect?: (category: FacilityCategory) => void;
}

export default function FacilityCategories({ onCategorySelect }: FacilityCategoriesProps) {
  const categories = Object.entries(facilityCategories) as [FacilityCategory, typeof facilityCategories[FacilityCategory]][];

  const handleCategoryClick = (category: FacilityCategory) => {
    onCategorySelect?.(category);
    // Scroll to facilities section
    document.getElementById('facilities-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(([category, info], index) => {
        const IconComponent = iconMap[info.icon as keyof typeof iconMap];
        const facilitiesCount = getFacilitiesByCategory(category).length;
        const colorClasses = colorMap[info.color as keyof typeof colorMap];

        return (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
            onClick={() => handleCategoryClick(category)}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${colorClasses} transition-colors`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {facilitiesCount} facilities
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {info.name}
              </h3>
              
              <p className="text-gray-600 mb-4">
                {getCategoryDescription(category)}
              </p>

              <div className="flex items-center text-blue-600 font-medium group">
                <span>Explore {info.name.toLowerCase()}</span>
                <svg 
                  className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Category specific preview */}
            <div className="px-6 pb-6">
              <div className="bg-gray-50 rounded-lg p-3">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Featured Facilities:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {getFacilitiesByCategory(category).slice(0, 3).map((facility) => (
                    <li key={facility.id} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></div>
                      {facility.name}
                    </li>
                  ))}
                  {getFacilitiesByCategory(category).length > 3 && (
                    <li className="text-blue-600 font-medium">
                      +{getFacilitiesByCategory(category).length - 3} more facilities
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function getCategoryDescription(category: FacilityCategory): string {
  const descriptions = {
    Academic: 'Libraries, lecture halls, laboratories, and learning spaces designed to support academic excellence.',
    Residential: 'Comfortable and safe housing options including dormitories, apartments, and family housing.',
    Recreation: 'Fitness centers, sports facilities, and recreational spaces for physical wellness and fun.',
    Dining: 'Diverse dining options from casual cafes to full-service restaurants across campus.',
    Services: 'Essential campus services including health center, student services, and administrative offices.',
    Research: 'Cutting-edge research facilities and laboratories supporting groundbreaking discoveries.'
  };
  
  return descriptions[category];
}