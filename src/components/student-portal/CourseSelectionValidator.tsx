'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  CheckCircle,
  AlertTriangle,
  Clock,
  Star,
  BookOpen,
  Users,
  Target,
  TrendingUp,
  Filter,
  Search,
  Plus,
  Minus,
  ArrowRight,
  Info,
  Award,
  Calendar,
  CreditCard,
  MapPin,
  AlertCircle,
  Lightbulb,
  ChevronRight
} from 'lucide-react';
import {
  FlowRequirements,
  StudentProgress,
  CourseValidation,
  SemesterPlan,
  FlowType,
  flowRequirements,
  sampleStudentProgress,
  validateCourseSelection,
  generateSemesterPlan,
  getRecommendedCourses,
  calculateGraduationProgress,
  suggestOptimalFlow
} from '@/data/course-planning';
import { Course, eceCoursesDatabase } from '@/data/courses';

export default function CourseSelectionValidator() {
  const [studentProgress, setStudentProgress] = useState<StudentProgress>(sampleStudentProgress);
  const [selectedFlow, setSelectedFlow] = useState<FlowType | null>(studentProgress.selectedFlow || null);
  const [currentSemesterPlan, setCurrentSemesterPlan] = useState<string[]>([]);
  const [selectedTab, setSelectedTab] = useState<'flows' | 'planning' | 'validation'>('flows');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSemester, setSelectedSemester] = useState(studentProgress.currentSemester);

  const progress = calculateGraduationProgress(studentProgress);
  const recommendedCourses = getRecommendedCourses(studentProgress, selectedSemester);
  const semesterPlan = generateSemesterPlan(selectedSemester, studentProgress, currentSemesterPlan);
  const flowSuggestion = suggestOptimalFlow(studentProgress);

  // Update student progress when flow is selected
  useEffect(() => {
    if (selectedFlow) {
      setStudentProgress(prev => ({
        ...prev,
        selectedFlow
      }));
    }
  }, [selectedFlow]);

  const FlowCard = ({ flow }: { flow: FlowRequirements }) => {
    const isSelected = selectedFlow === flow.flowType;
    const isRecommended = flowSuggestion.recommendedFlow === flow.flowType;

    return (
      <motion.div
        className={`relative rounded-xl border-2 p-6 cursor-pointer transition-all duration-300 ${
          isSelected
            ? 'border-blue-500 bg-blue-50 shadow-lg'
            : isRecommended
            ? 'border-green-400 bg-green-50 hover:border-green-500'
            : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
        }`}
        whileHover={{ y: -4 }}
        onClick={() => setSelectedFlow(flow.flowType)}
        layout
      >
        {isRecommended && !isSelected && (
          <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
            <Star className="h-3 w-3" />
            <span>RECOMMENDED</span>
          </div>
        )}

        {isSelected && (
          <div className="absolute -top-3 -right-3 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1">
            <CheckCircle className="h-3 w-3" />
            <span>SELECTED</span>
          </div>
        )}

        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-lg ${flow.color} text-white text-2xl`}>
              {flow.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{flow.name}</h3>
              <p className="text-sm text-gray-600">Flow Type: {flow.flowType}</p>
            </div>
          </div>
        </div>

        <p className="text-gray-700 mb-4 text-sm leading-relaxed">
          {flow.description}
        </p>

        {/* Requirements Summary */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center bg-gray-50 rounded-lg p-3">
            <div className="text-lg font-bold text-gray-900">{flow.requiredFlowCredits}</div>
            <div className="text-xs text-gray-600">Flow Credits</div>
          </div>
          <div className="text-center bg-gray-50 rounded-lg p-3">
            <div className="text-lg font-bold text-gray-900">{flow.totalCreditsRequired}</div>
            <div className="text-xs text-gray-600">Total Credits</div>
          </div>
        </div>

        {/* Career Paths */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Career Paths:</h4>
          <div className="flex flex-wrap gap-1">
            {flow.careerPaths.slice(0, 3).map((career, index) => (
              <span
                key={index}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
              >
                {career}
              </span>
            ))}
            {flow.careerPaths.length > 3 && (
              <span className="text-xs text-gray-500">
                +{flow.careerPaths.length - 3} more
              </span>
            )}
          </div>
        </div>

        <button
          className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
            isSelected
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isSelected ? 'Currently Selected' : 'Select This Flow'}
        </button>
      </motion.div>
    );
  };

  const CourseCard = ({ course, onAdd, onRemove, isAdded = false, validation }: {
    course: Course;
    onAdd: () => void;
    onRemove: () => void;
    isAdded?: boolean;
    validation?: CourseValidation;
  }) => (
    <motion.div
      className={`rounded-xl border p-4 ${
        validation && !validation.isValid
          ? 'border-red-200 bg-red-50'
          : isAdded
          ? 'border-green-200 bg-green-50'
          : 'border-gray-200 bg-white hover:border-gray-300'
      } transition-all duration-200`}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-semibold text-gray-900">{course.code}</h4>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              course.flowType === 'C' ? 'bg-blue-100 text-blue-700' :
              course.flowType === selectedFlow ? 'bg-green-100 text-green-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {course.flowType === 'C' ? 'Core' : course.flowType}
            </span>
          </div>
          <p className="text-sm font-medium text-gray-700 mb-1">{course.title}</p>
          <div className="flex items-center space-x-4 text-xs text-gray-600">
            <span className="flex items-center space-x-1">
              <CreditCard className="h-3 w-3" />
              <span>{course.credits} credits</span>
            </span>
            <span className="flex items-center space-x-1">
              <Star className="h-3 w-3" />
              <span>{course.rating}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Users className="h-3 w-3" />
              <span>{course.enrollment}/{course.capacity}</span>
            </span>
          </div>
        </div>

        <button
          onClick={isAdded ? onRemove : onAdd}
          className={`p-2 rounded-lg transition-colors ${
            isAdded
              ? 'bg-red-100 text-red-600 hover:bg-red-200'
              : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
          }`}
        >
          {isAdded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>

      {/* Prerequisites */}
      {course.prerequisites.length > 0 && (
        <div className="mb-2">
          <p className="text-xs text-gray-600 mb-1">Prerequisites:</p>
          <div className="flex flex-wrap gap-1">
            {course.prerequisites.map((prereq, index) => (
              <span
                key={index}
                className={`text-xs px-2 py-1 rounded-full ${
                  studentProgress.completedCourses.some(id => {
                    const completedCourse = eceCoursesDatabase.find(c => c.id === id);
                    return completedCourse?.code === prereq || completedCourse?.id === prereq;
                  })
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {prereq}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Validation Messages */}
      {validation && !validation.isValid && (
        <div className="mt-2 p-2 bg-red-100 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <span className="text-sm font-medium text-red-700">Issues:</span>
          </div>
          {validation.reasons.map((reason, index) => (
            <p key={index} className="text-xs text-red-600">• {reason}</p>
          ))}
        </div>
      )}

      {/* Suggestions */}
      {validation && validation.suggestions.length > 0 && (
        <div className="mt-2 p-2 bg-yellow-100 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Lightbulb className="h-4 w-4 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-700">Suggestions:</span>
          </div>
          {validation.suggestions.map((suggestion, index) => (
            <p key={index} className="text-xs text-yellow-600">• {suggestion}</p>
          ))}
        </div>
      )}
    </motion.div>
  );

  const addCourse = (courseId: string) => {
    if (!currentSemesterPlan.includes(courseId)) {
      setCurrentSemesterPlan([...currentSemesterPlan, courseId]);
    }
  };

  const removeCourse = (courseId: string) => {
    setCurrentSemesterPlan(currentSemesterPlan.filter(id => id !== courseId));
  };

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Course Selection & Planning
          </h2>
          <p className="text-gray-600">
            Intelligent course planning with validation and flow recommendations
          </p>
        </div>
      </div>

      {/* Progress Overview */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <GraduationCap className="h-8 w-8" />
            <div className="text-right">
              <div className="text-2xl font-bold">{Math.round(progress.overallProgress)}%</div>
              <div className="text-blue-100 text-sm">Overall Progress</div>
            </div>
          </div>
          <div className="text-blue-100">
            {studentProgress.totalCredits} / {200} credits completed
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <BookOpen className="h-8 w-8 text-blue-500" />
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{Math.round(progress.coreProgress)}%</div>
              <div className="text-gray-600 text-sm">Core Courses</div>
            </div>
          </div>
          <div className="text-gray-600">Foundation completed</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Target className="h-8 w-8 text-green-500" />
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {selectedFlow ? Math.round(progress.flowProgress) : 0}%
              </div>
              <div className="text-gray-600 text-sm">Specialization</div>
            </div>
          </div>
          <div className="text-gray-600">
            {selectedFlow ? `${selectedFlow} Flow` : 'No flow selected'}
          </div>
        </div>

        <div className={`rounded-xl p-6 ${
          progress.onTrack ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <Clock className={`h-8 w-8 ${progress.onTrack ? 'text-green-500' : 'text-red-500'}`} />
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {progress.semestersRemaining}
              </div>
              <div className="text-gray-600 text-sm">Semesters Left</div>
            </div>
          </div>
          <div className={progress.onTrack ? 'text-green-600' : 'text-red-600'}>
            {progress.onTrack ? 'On track!' : 'Behind schedule'}
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8">
          {[
            { id: 'flows', label: 'Select Specialization Flow', icon: Target },
            { id: 'planning', label: 'Semester Planning', icon: Calendar },
            { id: 'validation', label: 'Course Validation', icon: CheckCircle }
          ].map(tab => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`flex items-center space-x-2 pb-4 border-b-2 transition-colors ${
                  selectedTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedTab === 'flows' && (
          <motion.div
            key="flows"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {!selectedFlow && flowSuggestion && (
              <motion.div
                className="bg-green-50 border border-green-200 rounded-xl p-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-green-500 rounded-lg">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Recommended Specialization
                    </h3>
                    <p className="text-gray-700 mb-3">
                      Based on your completed courses, we recommend the{' '}
                      <strong>{flowRequirements.find(f => f.flowType === flowSuggestion.recommendedFlow)?.name}</strong> flow.
                    </p>
                    <ul className="space-y-1">
                      {flowSuggestion.reasoning.map((reason, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {flowRequirements.map((flow, index) => (
                <motion.div
                  key={flow.flowType}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <FlowCard flow={flow} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {selectedTab === 'planning' && (
          <motion.div
            key="planning"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Semester Selection */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Plan Semester {selectedSemester}
                </h3>
                <p className="text-gray-600">
                  Build your course schedule with intelligent recommendations
                </p>
              </div>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2"
              >
                {Array.from({ length: 6 }, (_, i) => studentProgress.currentSemester + i).map(sem => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Current Plan */}
              <div className="lg:col-span-1">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Semester {selectedSemester} Plan</span>
                  </h4>

                  {currentSemesterPlan.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>No courses selected</p>
                      <p className="text-sm">Add courses from recommendations</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {currentSemesterPlan.map(courseId => {
                        const course = eceCoursesDatabase.find(c => c.id === courseId);
                        const validation = validateCourseSelection(courseId, studentProgress);
                        return course ? (
                          <CourseCard
                            key={courseId}
                            course={course}
                            onAdd={() => {}}
                            onRemove={() => removeCourse(courseId)}
                            isAdded={true}
                            validation={validation}
                          />
                        ) : null;
                      })}
                    </div>
                  )}

                  {/* Plan Summary */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Total Credits:</span>
                        <span className={`font-medium ${
                          semesterPlan.totalCredits < 12 ? 'text-red-600' :
                          semesterPlan.totalCredits > 18 ? 'text-orange-600' : 'text-green-600'
                        }`}>
                          {semesterPlan.totalCredits}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className={`font-medium ${
                          semesterPlan.isValid ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {semesterPlan.isValid ? 'Valid' : 'Issues Found'}
                        </span>
                      </div>
                    </div>

                    {semesterPlan.warnings.length > 0 && (
                      <div className="mt-3 p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <span className="text-sm font-medium text-red-700">Warnings:</span>
                        </div>
                        {semesterPlan.warnings.map((warning, index) => (
                          <p key={index} className="text-xs text-red-600">• {warning}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Recommended Courses */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Recommended Courses</h4>
                  <div className="relative">
                    <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendedCourses
                    .filter(course => 
                      !searchQuery || 
                      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      course.code.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map(course => {
                      const validation = validateCourseSelection(course.id, studentProgress);
                      return (
                        <CourseCard
                          key={course.id}
                          course={course}
                          onAdd={() => addCourse(course.id)}
                          onRemove={() => removeCourse(course.id)}
                          isAdded={currentSemesterPlan.includes(course.id)}
                          validation={validation}
                        />
                      );
                    })}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {selectedTab === 'validation' && (
          <motion.div
            key="validation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Course Selection Validation
              </h3>
              <p className="text-gray-600">
                Check your course selections for prerequisites and conflicts
              </p>
            </div>

            {currentSemesterPlan.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Courses to Validate
                </h3>
                <p className="text-gray-600">
                  Add courses in the Semester Planning tab to validate your selection.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {currentSemesterPlan.map(courseId => {
                  const course = eceCoursesDatabase.find(c => c.id === courseId);
                  const validation = validateCourseSelection(courseId, studentProgress);
                  
                  return course ? (
                    <motion.div
                      key={courseId}
                      className="bg-white border border-gray-200 rounded-xl p-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900">{course.title}</h4>
                          <p className="text-gray-600">{course.code} • {course.credits} credits</p>
                        </div>
                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                          validation.isValid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {validation.isValid ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <AlertCircle className="h-4 w-4" />
                          )}
                          <span className="text-sm font-medium">
                            {validation.isValid ? 'Valid' : 'Issues'}
                          </span>
                        </div>
                      </div>

                      {validation.prerequisites.completed.length > 0 && (
                        <div className="mb-3">
                          <h5 className="text-sm font-medium text-gray-900 mb-2">✅ Prerequisites Met:</h5>
                          <div className="flex flex-wrap gap-2">
                            {validation.prerequisites.completed.map((prereq, index) => (
                              <span
                                key={index}
                                className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full"
                              >
                                {prereq}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {validation.prerequisites.missing.length > 0 && (
                        <div className="mb-3">
                          <h5 className="text-sm font-medium text-red-700 mb-2">❌ Missing Prerequisites:</h5>
                          <div className="flex flex-wrap gap-2">
                            {validation.prerequisites.missing.map((prereq, index) => (
                              <span
                                key={index}
                                className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full"
                              >
                                {prereq}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {validation.reasons.length > 0 && (
                        <div className="mb-3">
                          <h5 className="text-sm font-medium text-red-700 mb-2">Issues:</h5>
                          <ul className="space-y-1">
                            {validation.reasons.map((reason, index) => (
                              <li key={index} className="text-sm text-red-600">• {reason}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {validation.suggestions.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-yellow-700 mb-2">Suggestions:</h5>
                          <ul className="space-y-1">
                            {validation.suggestions.map((suggestion, index) => (
                              <li key={index} className="text-sm text-yellow-600">• {suggestion}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  ) : null;
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}