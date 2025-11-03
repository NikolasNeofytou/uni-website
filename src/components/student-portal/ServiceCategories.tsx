'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap,
  CreditCard,
  Home,
  Heart,
  BookOpen,
  Monitor,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { ServiceCategory, getServicesByCategory, studentServices } from '@/data/student-services';

type ColorType = 'blue' | 'green' | 'purple' | 'red' | 'indigo' | 'gray';

const categoryInfo: Record<ServiceCategory, {
  name: string;
  description: string;
  icon: any;
  color: ColorType;
}> = {
  Academic: {
    name: 'Academic Services',
    description: 'Grades, registration, advising, and academic planning',
    icon: GraduationCap,
    color: 'blue'
  },
  Financial: {
    name: 'Financial Services',
    description: 'Tuition, billing, financial aid, and scholarships',
    icon: CreditCard,
    color: 'green'
  },
  'Campus Life': {
    name: 'Campus Life',
    description: 'Housing, dining, parking, and student organizations',
    icon: Home,
    color: 'purple'
  },
  Support: {
    name: 'Support Services',
    description: 'Health, counseling, disability services, and career support',
    icon: Heart,
    color: 'red'
  },
  Resources: {
    name: 'Resources',
    description: 'Library services and academic resources',
    icon: BookOpen,
    color: 'indigo'
  },
  Technology: {
    name: 'Technology Services',
    description: 'IT support, email, and learning management systems',
    icon: Monitor,
    color: 'gray'
  }
};

const colorMap: Record<ColorType, string> = {
  blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700',
  green: 'bg-green-50 hover:bg-green-100 text-green-700',
  purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700',
  red: 'bg-red-50 hover:bg-red-100 text-red-700',
  indigo: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700',
  gray: 'bg-gray-50 hover:bg-gray-100 text-gray-700'
};

export default function ServiceCategories() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const categories = Object.keys(categoryInfo) as ServiceCategory[];

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          All Services by Category
        </h2>
        <p className="text-gray-600">
          Browse all available student services organized by category
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category List */}
        <div className="lg:col-span-1">
          <div className="space-y-3">
            {categories.map((category, index) => {
              const info = categoryInfo[category];
              const IconComponent = info.icon;
              const serviceCount = getServicesByCategory(category).length;
              const isSelected = selectedCategory === category;

              return (
                <motion.button
                  key={category}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                    isSelected
                      ? `${colorMap[info.color]} shadow-md`
                      : 'bg-white hover:bg-gray-50 border border-gray-200'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => setSelectedCategory(category)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        isSelected ? 'bg-white/50' : colorMap[info.color]
                      }`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {info.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {serviceCount} services
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`h-5 w-5 transition-transform ${
                      isSelected ? 'rotate-90' : ''
                    }`} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Services List */}
        <div className="lg:col-span-2">
          {selectedCategory ? (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {categoryInfo[selectedCategory].name}
                </h3>
                <p className="text-gray-600">
                  {categoryInfo[selectedCategory].description}
                </p>
              </div>

              <div className="space-y-4">
                {getServicesByCategory(selectedCategory).map((service, index) => (
                  <motion.div
                    key={service.id}
                    className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    onClick={() => {
                      if (service.isExternal) {
                        window.open(service.url, '_blank');
                      } else {
                        console.log(`Navigate to: ${service.url}`);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                            {service.title}
                          </h4>
                          <div className="flex items-center space-x-2">
                            {service.status === 'new' && (
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                New
                              </span>
                            )}
                            {service.status === 'updated' && (
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                Updated
                              </span>
                            )}
                            {service.isExternal && (
                              <ExternalLink className="h-4 w-4 text-gray-400" />
                            )}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          {service.description}
                        </p>
                        
                        {service.quickActions && service.quickActions.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {service.quickActions.slice(0, 3).map((action) => (
                              <button
                                key={action.id}
                                className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  console.log(`Quick action: ${action.url}`);
                                }}
                              >
                                {action.title}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <div className="ml-4 flex items-center">
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-50 rounded-xl">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a Category
                </h3>
                <p className="text-gray-600">
                  Choose a service category from the left to view available services
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Service Stats */}
      <motion.div 
        className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Service Statistics
          </h3>
          <p className="text-gray-600">
            Overview of all available student services
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {studentServices.length}
            </div>
            <div className="text-sm text-gray-600">Total Services</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {studentServices.filter(s => !s.requiresAuth).length}
            </div>
            <div className="text-sm text-gray-600">No Login Required</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {studentServices.filter(s => s.isExternal).length}
            </div>
            <div className="text-sm text-gray-600">External Links</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">
              24/7
            </div>
            <div className="text-sm text-gray-600">Support Available</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
