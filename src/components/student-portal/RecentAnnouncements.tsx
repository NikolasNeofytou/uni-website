'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  X, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { announcements, Announcement } from '@/data/student-services';

const typeConfig = {
  info: {
    icon: Info,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200'
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    iconColor: 'text-yellow-600',
    borderColor: 'border-yellow-200'
  },
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200'
  },
  urgent: {
    icon: AlertTriangle,
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
    iconColor: 'text-red-600',
    borderColor: 'border-red-200'
  }
};

export default function RecentAnnouncements() {
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);

  const visibleAnnouncements = announcements.filter(
    announcement => !dismissedAnnouncements.includes(announcement.id)
  );

  const displayedAnnouncements = showAll 
    ? visibleAnnouncements 
    : visibleAnnouncements.slice(0, 3);

  const dismissAnnouncement = (id: string) => {
    setDismissedAnnouncements(prev => [...prev, id]);
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const diffTime = today.getTime() - date.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays === 0) return 'Today';
    if (diffDays <= 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Recent Announcements
          </h2>
          <p className="text-gray-600">
            Important updates and notifications from the university
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
            <Bell className="h-4 w-4 mr-1" />
            {visibleAnnouncements.length} announcements
          </div>
          {visibleAnnouncements.length > 3 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              {showAll ? 'Show Less' : `Show All (${visibleAnnouncements.length})`}
            </button>
          )}
        </div>
      </div>

      {displayedAnnouncements.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No New Announcements
          </h3>
          <p className="text-gray-600">
            You're all caught up! Check back later for new updates.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedAnnouncements.map((announcement, index) => {
            const config = typeConfig[announcement.type];
            const IconComponent = config.icon;

            return (
              <motion.div
                key={announcement.id}
                className={`${config.bgColor} ${config.borderColor} border rounded-xl p-6 relative`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {/* Dismiss Button */}
                <button
                  onClick={() => dismissAnnouncement(announcement.id)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="flex items-start space-x-4 pr-8">
                  {/* Icon */}
                  <div className={`p-2 bg-white rounded-lg ${config.iconColor}`}>
                    <IconComponent className="h-5 w-5" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <h3 className={`font-semibold ${config.textColor}`}>
                          {announcement.title}
                        </h3>
                        <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600">
                          {announcement.category}
                        </span>
                      </div>
                    </div>

                    <p className={`${config.textColor} mb-4 leading-relaxed`}>
                      {announcement.content}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(announcement.date)}
                      </div>

                      {announcement.actionUrl && announcement.actionLabel && (
                        <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                          {announcement.actionLabel}
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Announcement Preferences */}
      <motion.div 
        className="mt-8 bg-white border border-gray-200 rounded-xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Notification Preferences
            </h3>
            <p className="text-gray-600 text-sm">
              Manage how you receive announcements and notifications
            </p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm">
              Email Settings
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              Manage Preferences
            </button>
          </div>
        </div>
      </motion.div>

      {/* Emergency Alerts */}
      <motion.div 
        className="mt-6 bg-red-50 border border-red-200 rounded-xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-red-900 mb-2">
              Emergency Alerts
            </h3>
            <p className="text-red-700 text-sm mb-4">
              Stay informed about campus emergencies and critical updates through our alert system.
            </p>
            <div className="flex items-center space-x-4">
              <button className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-700">
                Sign Up for Alerts
                <ExternalLink className="ml-1 h-4 w-4" />
              </button>
              <span className="text-sm text-red-600">•</span>
              <span className="text-sm text-red-700">
                Current Status: All Clear
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}