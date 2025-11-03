'use client';

import { motion } from 'framer-motion';
import { User, Bell, Settings, Search, Calendar, BookOpen, CreditCard } from 'lucide-react';
import { sampleStudentProfile } from '@/data/student-services';

export default function StudentPortalHero() {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="h-6 w-6" />
            </div>
            <div>
              <motion.h1 
                className="text-2xl font-bold"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                Welcome back, {sampleStudentProfile.firstName}!
              </motion.h1>
              <motion.p 
                className="text-blue-100"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {currentDate} • {currentTime}
              </motion.p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            <div className="hidden sm:block w-px h-6 bg-white/20"></div>
            <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors">
              <span className="text-sm">Account</span>
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <User className="h-3 w-3" />
              </div>
            </button>
          </div>
        </div>

        {/* Student Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Academic Status</h3>
              <BookOpen className="h-5 w-5 text-blue-200" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-100">Program:</span>
                <span className="font-medium">{sampleStudentProfile.program}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Year:</span>
                <span className="font-medium">{sampleStudentProfile.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">GPA:</span>
                <span className="font-medium">{sampleStudentProfile.gpa}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Progress</h3>
              <Calendar className="h-5 w-5 text-blue-200" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-100">Credits:</span>
                <span className="font-medium">{sampleStudentProfile.creditsCompleted}/{sampleStudentProfile.creditsRequired}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(sampleStudentProfile.creditsCompleted! / sampleStudentProfile.creditsRequired!) * 100}%` }}
                ></div>
              </div>
              <div className="text-sm text-blue-100">
                {Math.round((sampleStudentProfile.creditsCompleted! / sampleStudentProfile.creditsRequired!) * 100)}% Complete
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Account</h3>
              <CreditCard className="h-5 w-5 text-blue-200" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-100">Balance:</span>
                <span className="font-medium">$2,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100">Due Date:</span>
                <span className="font-medium">Dec 15</span>
              </div>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
                Make Payment
              </button>
            </div>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div 
          className="relative max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-white/60" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30"
            placeholder="Search for services, courses, or help..."
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-4">
            <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-xs text-white/60 bg-white/10 rounded">
              ⌘K
            </kbd>
          </div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="relative">
        <svg
          className="w-full h-12 fill-current text-gray-50"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </div>
  );
}
