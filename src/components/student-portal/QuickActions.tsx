'use client';

import { motion } from 'framer-motion';
import { 
  GraduationCap,
  Calendar,
  CreditCard,
  Banknote,
  Home,
  Heart,
  ExternalLink,
  Clock
} from 'lucide-react';
import { getHighPriorityServices } from '@/data/student-services';

const iconMap = {
  GraduationCap,
  Calendar,
  CreditCard,
  Banknote,
  Home,
  Heart,
  Mail: ExternalLink,
  Laptop: ExternalLink
};

export default function QuickActions() {
  const highPriorityServices = getHighPriorityServices().slice(0, 8);

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Quick Actions
        </h2>
        <p className="text-gray-600">
          Fast access to your most important student services
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {highPriorityServices.map((service, index) => {
          const IconComponent = iconMap[service.icon as keyof typeof iconMap] || GraduationCap;
          
          return (
            <motion.div
              key={service.id}
              className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 p-6 cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => {
                if (service.isExternal) {
                  window.open(service.url, '_blank');
                } else {
                  // Navigate to internal URL
                  console.log(`Navigate to: ${service.url}`);
                }
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <IconComponent className="h-6 w-6 text-blue-600" />
                </div>
                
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
                  {service.status === 'maintenance' && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Maintenance
                    </span>
                  )}
                  {service.isExternal && (
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {service.description}
              </p>

              {service.requiresAuth && (
                <div className="flex items-center text-xs text-gray-500 mb-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Login required
                </div>
              )}

              {/* Quick Actions for this service */}
              {service.quickActions && service.quickActions.length > 0 && (
                <div className="space-y-2 mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs font-medium text-gray-700 uppercase tracking-wide">
                    Quick Actions:
                  </p>
                  {service.quickActions.slice(0, 2).map((action) => (
                    <button
                      key={action.id}
                      className="w-full text-left text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log(`Quick action: ${action.url}`);
                      }}
                    >
                      • {action.title}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-gray-100">
                <button className="w-full bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors text-sm group-hover:bg-blue-50 group-hover:text-blue-600">
                  {service.isExternal ? 'Open Service' : 'Access Service'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* More Services Link */}
      <motion.div 
        className="text-center mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <button className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors font-medium">
          View All Services
          <ExternalLink className="ml-2 h-4 w-4" />
        </button>
      </motion.div>
    </section>
  );
}