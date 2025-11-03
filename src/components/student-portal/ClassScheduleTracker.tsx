'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Clock,
  MapPin,
  User,
  Calendar,
  BookOpen,
  Navigation,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Timer,
  GraduationCap
} from 'lucide-react';
import {
  getTodaysClasses,
  getNextClass,
  getCurrentClass,
  getWeeklySchedule,
  calculateAverageAttendance,
  getTimeUntilClass,
  ClassSession,
  currentSchedule
} from '@/data/student-schedule';

export default function ClassScheduleTracker() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedView, setSelectedView] = useState<'today' | 'week'>('today');

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const todaysClasses = getTodaysClasses();
  const nextClass = getNextClass();
  const currentClass = getCurrentClass();
  const weeklySchedule = getWeeklySchedule();
  const avgAttendance = calculateAverageAttendance();

  const ClassCard = ({ classSession, isNext = false, isCurrent = false }: { 
    classSession: ClassSession; 
    isNext?: boolean;
    isCurrent?: boolean;
  }) => (
    <motion.div
      className={`rounded-xl p-4 border ${
        isCurrent
          ? 'bg-blue-50 border-blue-200 shadow-lg'
          : isNext
          ? 'bg-green-50 border-green-200 shadow-md'
          : 'bg-white border-gray-200 hover:shadow-md'
      } transition-all duration-200`}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <div className={`w-3 h-3 rounded-full ${classSession.color}`} />
            <h3 className="font-semibold text-gray-900">
              {classSession.courseCode}
            </h3>
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              {classSession.type}
            </span>
            {isCurrent && (
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                Now
              </span>
            )}
            {isNext && !isCurrent && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                Next
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-2 font-medium">
            {classSession.courseName}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-gray-900">
            {classSession.startTime} - {classSession.endTime}
          </div>
          {(isNext || isCurrent) && (
            <div className="text-xs text-blue-600 font-medium">
              {isCurrent ? 'In progress' : getTimeUntilClass(classSession.startTime)}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <User className="h-4 w-4" />
          <span className="truncate">{classSession.professor}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <MapPin className="h-4 w-4" />
          <span>{classSession.room}, {classSession.building}</span>
        </div>
        {classSession.attendance && (
          <div className="flex items-center space-x-2 text-sm">
            {classSession.attendance.percentage >= 80 ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-500" />
            )}
            <span className={classSession.attendance.percentage >= 80 ? 'text-green-600' : 'text-red-600'}>
              {classSession.attendance.percentage}% attendance
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Link
          href={`/facilities#${classSession.buildingCode}`}
          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
        >
          <Navigation className="h-4 w-4" />
          <span>Find on campus map</span>
        </Link>
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <GraduationCap className="h-3 w-3" />
          <span>{classSession.credits} credits</span>
        </div>
      </div>
    </motion.div>
  );

  const WeekView = () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;
    const today = new Date();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentDay = dayNames[today.getDay()];

    return (
      <div className="space-y-6">
        {days.map(day => (
          <motion.div
            key={day}
            className={`border rounded-xl p-6 ${
              day === currentDay ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>{day}</span>
                {day === currentDay && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    Today
                  </span>
                )}
              </h3>
              <div className="text-sm text-gray-600">
                {weeklySchedule[day]?.length || 0} classes
              </div>
            </div>

            <div className="space-y-3">
              {weeklySchedule[day]?.length > 0 ? (
                weeklySchedule[day].map(classSession => (
                  <ClassCard
                    key={classSession.id}
                    classSession={classSession}
                    isCurrent={day === currentDay && classSession === currentClass}
                    isNext={day === currentDay && classSession === nextClass}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No classes scheduled</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Class Schedule
          </h2>
          <p className="text-gray-600">
            {currentSchedule.semester} {currentSchedule.year} • {currentSchedule.totalCredits} total credits
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg p-1">
            <button
              onClick={() => setSelectedView('today')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedView === 'today'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setSelectedView('week')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedView === 'week'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Week View
            </button>
          </div>
        </div>
      </div>

      {selectedView === 'today' ? (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <Clock className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-2xl font-bold">
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="text-blue-100 text-sm">
                    {currentTime.toLocaleDateString([], { weekday: 'long' })}
                  </div>
                </div>
              </div>
              {currentClass ? (
                <p className="text-blue-100">Currently in: <span className="font-medium text-white">{currentClass.courseName}</span></p>
              ) : nextClass ? (
                <p className="text-blue-100">Next class in: <span className="font-medium text-white">{getTimeUntilClass(nextClass.startTime)}</span></p>
              ) : (
                <p className="text-blue-100">No more classes today</p>
              )}
            </motion.div>

            <motion.div
              className="bg-white border border-gray-200 rounded-xl p-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <BookOpen className="h-8 w-8 text-gray-400" />
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {todaysClasses.length}
                  </div>
                  <div className="text-gray-600 text-sm">
                    Classes Today
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                {todaysClasses.filter(c => c.type === 'Lecture').length} lectures, {todaysClasses.filter(c => c.type === 'Lab').length} labs
              </p>
            </motion.div>

            <motion.div
              className="bg-white border border-gray-200 rounded-xl p-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className={`h-8 w-8 ${avgAttendance >= 80 ? 'text-green-500' : 'text-red-500'}`} />
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {avgAttendance}%
                  </div>
                  <div className="text-gray-600 text-sm">
                    Avg Attendance
                  </div>
                </div>
              </div>
              <p className={`${avgAttendance >= 80 ? 'text-green-600' : 'text-red-600'}`}>
                {avgAttendance >= 80 ? 'Great attendance!' : 'Needs improvement'}
              </p>
            </motion.div>
          </div>

          {/* Today's Classes */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Timer className="h-5 w-5" />
              <span>Today's Schedule</span>
            </h3>

            <div className="space-y-4">
              {todaysClasses.length > 0 ? (
                todaysClasses.map(classSession => (
                  <ClassCard
                    key={classSession.id}
                    classSession={classSession}
                    isCurrent={classSession === currentClass}
                    isNext={classSession === nextClass}
                  />
                ))
              ) : (
                <motion.div
                  className="text-center py-12 bg-gray-50 rounded-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No classes today!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Enjoy your free day. Don't forget to catch up on assignments.
                  </p>
                  <Link
                    href="/academics"
                    className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>View Course Catalog</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <WeekView />
      )}
    </section>
  );
}