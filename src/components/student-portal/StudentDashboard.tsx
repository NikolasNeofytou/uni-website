'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  BookOpen, 
  DollarSign, 
  Shield, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { dashboardCards } from '@/data/student-services';

const iconMap = {
  TrendingUp,
  TrendingDown,
  BookOpen,
  DollarSign,
  Shield,
  Calendar,
  AlertTriangle,
  CheckCircle
};

const colorMap = {
  green: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    icon: 'text-green-600',
    trend: 'text-green-600'
  },
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    icon: 'text-blue-600',
    trend: 'text-blue-600'
  },
  yellow: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    icon: 'text-yellow-600',
    trend: 'text-yellow-600'
  },
  red: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    icon: 'text-red-600',
    trend: 'text-red-600'
  }
};

export default function StudentDashboard() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your Dashboard
        </h2>
        <p className="text-gray-600">
          Quick overview of your academic and financial status
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardCards.map((card, index) => {
          const IconComponent = iconMap[card.icon as keyof typeof iconMap];
          const colors = colorMap[card.color as keyof typeof colorMap];
          const TrendIcon = card.trend?.direction === 'up' ? TrendingUp : 
                           card.trend?.direction === 'down' ? TrendingDown : null;

          return (
            <motion.div
              key={card.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colors.bg}`}>
                  <IconComponent className={`h-6 w-6 ${colors.icon}`} />
                </div>
                {card.action && (
                  <button className="text-blue-600 hover:text-blue-700">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="space-y-1 mb-3">
                <h3 className="text-sm font-medium text-gray-600">
                  {card.title}
                </h3>
                <div className="text-2xl font-bold text-gray-900">
                  {card.value}
                </div>
                {card.subtitle && (
                  <p className="text-sm text-gray-500">
                    {card.subtitle}
                  </p>
                )}
              </div>

              {card.trend && (
                <div className="flex items-center">
                  {TrendIcon && (
                    <TrendIcon className={`h-4 w-4 ${colors.trend} mr-1`} />
                  )}
                  <span className={`text-sm font-medium ${colors.trend}`}>
                    {card.trend.value}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">
                    {card.trend.label}
                  </span>
                </div>
              )}

              {card.action && (
                <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  {card.action.label}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Important Reminders */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">
              Upcoming Important Dates
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Spring 2026 Registration Opens</span>
                <span className="text-sm font-medium text-blue-600">Nov 4, 8:00 AM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Tuition Payment Due</span>
                <span className="text-sm font-medium text-red-600">Dec 15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Final Exams Begin</span>
                <span className="text-sm font-medium text-gray-600">Dec 9</span>
              </div>
            </div>
            <button className="mt-3 text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center">
              View Academic Calendar
              <ArrowRight className="h-4 w-4 ml-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}