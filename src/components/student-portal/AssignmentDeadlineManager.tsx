'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  Calendar,
  Filter,
  Search,
  ExternalLink,
  FileText,
  Timer,
  User,
  MapPin,
  TrendingUp,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import {
  assignments,
  getUpcomingAssignments,
  getOverdueAssignments,
  getAssignmentsByStatus,
  getAssignmentsByPriority,
  calculateProgress,
  getTimeUntilDue,
  getPriorityColor,
  getPriorityBgColor,
  getStatusColor,
  getStatusBadgeColor,
  getTypeIcon,
  Assignment,
  AssignmentStatus,
  AssignmentPriority
} from '@/data/assignments';

export default function AssignmentDeadlineManager() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'upcoming' | 'overdue' | 'completed'>('upcoming');
  const [selectedPriority, setSelectedPriority] = useState<'all' | AssignmentPriority>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [timerAssignment, setTimerAssignment] = useState<string | null>(null);
  const [workTime, setWorkTime] = useState<Record<string, number>>({});

  const progress = calculateProgress();
  const upcomingAssignments = getUpcomingAssignments(7);
  const overdueAssignments = getOverdueAssignments();

  // Filter assignments based on selected criteria
  const getFilteredAssignments = (): Assignment[] => {
    let filtered: Assignment[] = [];
    
    switch (selectedFilter) {
      case 'upcoming':
        filtered = upcomingAssignments;
        break;
      case 'overdue':
        filtered = overdueAssignments;
        break;
      case 'completed':
        filtered = getAssignmentsByStatus('submitted').concat(getAssignmentsByStatus('completed'));
        break;
      default:
        filtered = assignments;
    }

    if (selectedPriority !== 'all') {
      filtered = filtered.filter(a => a.priority === selectedPriority);
    }

    if (searchQuery) {
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.courseCode.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      if (selectedFilter === 'completed') {
        return b.dueDate.getTime() - a.dueDate.getTime(); // Most recent first for completed
      }
      return a.dueDate.getTime() - b.dueDate.getTime(); // Earliest first for others
    });
  };

  const filteredAssignments = getFilteredAssignments();

  // Timer functionality
  const startTimer = (assignmentId: string) => {
    setTimerAssignment(assignmentId);
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 60000); // minutes
      setWorkTime(prev => ({
        ...prev,
        [assignmentId]: (prev[assignmentId] || 0) + 1/60 // increment every minute
      }));
    }, 60000);
    
    // Store interval ID for cleanup
    (window as any)[`timer_${assignmentId}`] = interval;
  };

  const stopTimer = (assignmentId: string) => {
    setTimerAssignment(null);
    const interval = (window as any)[`timer_${assignmentId}`];
    if (interval) {
      clearInterval(interval);
      delete (window as any)[`timer_${assignmentId}`];
    }
  };

  const resetTimer = (assignmentId: string) => {
    stopTimer(assignmentId);
    setWorkTime(prev => ({ ...prev, [assignmentId]: 0 }));
  };

  const AssignmentCard = ({ assignment }: { assignment: Assignment }) => {
    const isOverdue = assignment.dueDate < new Date() && assignment.status !== 'submitted' && assignment.status !== 'completed';
    const timeUntilDue = getTimeUntilDue(assignment.dueDate);
    const isWorking = timerAssignment === assignment.id;
    const currentWorkTime = workTime[assignment.id] || 0;

    return (
      <motion.div
        className={`rounded-xl border p-6 ${
          isOverdue 
            ? 'bg-red-50 border-red-200'
            : assignment.priority === 'urgent'
            ? 'bg-red-50 border-red-200'
            : assignment.status === 'submitted' || assignment.status === 'completed'
            ? 'bg-green-50 border-green-200'
            : getPriorityBgColor(assignment.priority)
        } hover:shadow-md transition-all duration-200`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-2xl">{getTypeIcon(assignment.type)}</span>
              <div>
                <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>{assignment.courseCode}</span>
                  <span>•</span>
                  <span>{assignment.courseName}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 mb-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(assignment.status)}`}>
                {assignment.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                assignment.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                assignment.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                assignment.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {assignment.priority.toUpperCase()}
              </span>
              {isOverdue && (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  OVERDUE
                </span>
              )}
            </div>
          </div>

          <div className="text-right">
            <div className={`text-lg font-bold ${isOverdue ? 'text-red-600' : getPriorityColor(assignment.priority)}`}>
              {timeUntilDue}
            </div>
            <div className="text-sm text-gray-600">
              {assignment.maxPoints} pts
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {assignment.description}
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>
              Due: {assignment.dueDate.toLocaleDateString()} at {assignment.submissionTime}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <User className="h-4 w-4" />
            <span>{assignment.professor}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>Est. {assignment.estimatedHours}h</span>
            {assignment.actualHours && (
              <span className="text-gray-500">
                (Actual: {assignment.actualHours}h)
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <FileText className="h-4 w-4" />
            <span>{assignment.submissionMethod}</span>
          </div>
        </div>

        {/* Work Timer */}
        {(assignment.status === 'not-started' || assignment.status === 'in-progress') && (
          <div className="bg-white rounded-lg p-3 mb-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Timer className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">
                  Work Session: {Math.floor(currentWorkTime)}h {Math.floor((currentWorkTime % 1) * 60)}m
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {!isWorking ? (
                  <button
                    onClick={() => startTimer(assignment.id)}
                    className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    <Play className="h-4 w-4" />
                    <span>Start</span>
                  </button>
                ) : (
                  <button
                    onClick={() => stopTimer(assignment.id)}
                    className="flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    <Pause className="h-4 w-4" />
                    <span>Stop</span>
                  </button>
                )}
                <button
                  onClick={() => resetTimer(assignment.id)}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-700 text-sm"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>
            {isWorking && (
              <div className="mt-2">
                <div className="flex items-center space-x-2 text-xs text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>Working on this assignment...</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Requirements */}
        {assignment.requirements && assignment.requirements.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Requirements:</h4>
            <ul className="space-y-1">
              {assignment.requirements.slice(0, 3).map((req, index) => (
                <li key={index} className="flex items-start space-x-2 text-xs text-gray-600">
                  <CheckCircle className="h-3 w-3 mt-0.5 text-gray-400" />
                  <span>{req}</span>
                </li>
              ))}
              {assignment.requirements.length > 3 && (
                <li className="text-xs text-gray-500 ml-5">
                  +{assignment.requirements.length - 3} more requirements
                </li>
              )}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {assignment.resourceLinks && assignment.resourceLinks.length > 0 && (
              <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm">
                <ExternalLink className="h-4 w-4" />
                <span>Resources</span>
              </button>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {assignment.status !== 'submitted' && assignment.status !== 'completed' && (
              <select
                value={assignment.status}
                onChange={(e) => {
                  // In a real app, this would update the assignment status
                  console.log(`Update ${assignment.id} status to ${e.target.value}`);
                }}
                className="text-xs border border-gray-300 rounded px-2 py-1 text-gray-700"
              >
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="submitted">Submitted</option>
              </select>
            )}
            
            {assignment.feedback && (
              <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                View Feedback
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Assignment Deadlines
          </h2>
          <p className="text-gray-600">
            Track and manage all your assignments across courses
          </p>
        </div>
      </div>

      {/* Progress Overview */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <BookOpen className="h-8 w-8" />
            <div className="text-right">
              <div className="text-2xl font-bold">{progress.total}</div>
              <div className="text-blue-100 text-sm">Total</div>
            </div>
          </div>
          <div className="text-blue-100">All assignments this semester</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Clock className="h-8 w-8 text-orange-500" />
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{upcomingAssignments.length}</div>
              <div className="text-gray-600 text-sm">Due Soon</div>
            </div>
          </div>
          <div className="text-gray-600">Next 7 days</div>
        </div>

        <div className={`rounded-xl p-6 ${overdueAssignments.length > 0 ? 'bg-red-50 border border-red-200' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center justify-between mb-4">
            <AlertTriangle className={`h-8 w-8 ${overdueAssignments.length > 0 ? 'text-red-500' : 'text-gray-400'}`} />
            <div className="text-right">
              <div className={`text-2xl font-bold ${overdueAssignments.length > 0 ? 'text-red-600' : 'text-gray-900'}`}>
                {overdueAssignments.length}
              </div>
              <div className="text-gray-600 text-sm">Overdue</div>
            </div>
          </div>
          <div className={overdueAssignments.length > 0 ? 'text-red-600' : 'text-gray-600'}>
            {overdueAssignments.length > 0 ? 'Needs attention!' : 'All caught up!'}
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">{progress.percentage}%</div>
              <div className="text-gray-600 text-sm">Complete</div>
            </div>
          </div>
          <div className="text-green-600">{progress.completed} of {progress.total} done</div>
        </div>
      </motion.div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-gray-600" />
          {(['all', 'upcoming', 'overdue', 'completed'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                selectedFilter === filter
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <div className="relative">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-6">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))
        ) : (
          <motion.div
            className="text-center py-12 bg-gray-50 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No assignments found
            </h3>
            <p className="text-gray-600">
              Try adjusting your filters or search query.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}