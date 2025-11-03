// Course Selection and Academic Planning Data
import { Course, eceCoursesDatabase, flowTypeDescriptions } from './courses';

export interface StudentProgress {
  studentId: string;
  currentSemester: number;
  completedCourses: string[]; // Course IDs
  currentCourses: string[]; // Currently enrolled course IDs
  plannedCourses: string[]; // Future planned course IDs
  selectedFlow?: FlowType;
  gpa: number;
  totalCredits: number;
  totalCreditsRequired: number;
}

export type FlowType = 'E' | 'S' | 'D' | 'P' | 'F';

export interface FlowRequirements {
  flowType: FlowType;
  name: string;
  description: string;
  requiredCoreCredits: number;
  requiredFlowCredits: number;
  requiredElectiveCredits: number;
  totalCreditsRequired: number;
  recommendedSequence: string[][]; // Semester -> Course IDs
  careerPaths: string[];
  color: string;
  icon: string;
}

export interface CourseValidation {
  courseId: string;
  isValid: boolean;
  reasons: string[];
  suggestions: string[];
  prerequisites: {
    missing: string[];
    completed: string[];
  };
}

export interface SemesterPlan {
  semesterNumber: number;
  courses: Course[];
  totalCredits: number;
  isValid: boolean;
  warnings: string[];
  suggestions: string[];
}

// NTUA ECE Flow Requirements
export const flowRequirements: FlowRequirements[] = [
  {
    flowType: 'E',
    name: 'Electronics and Circuits',
    description: 'Focus on analog/digital circuits, VLSI design, semiconductor devices, and integrated circuit design. Ideal for careers in IC design, hardware engineering, and electronics manufacturing.',
    requiredCoreCredits: 120,
    requiredFlowCredits: 60,
    requiredElectiveCredits: 20,
    totalCreditsRequired: 200,
    recommendedSequence: [
      [], // Semester 1 (Core)
      [], // Semester 2 (Core)  
      [], // Semester 3 (Core)
      [], // Semester 4 (Core)
      ['ece-e340'], // Semester 5
      ['ece-e350', 'ece-e360'], // Semester 6
      ['ece-e440', 'ece-e450'], // Semester 7
      ['ece-e480', 'ece-e490'] // Semester 8
    ],
    careerPaths: [
      'IC Design Engineer',
      'Hardware Engineer', 
      'FPGA Engineer',
      'Analog Circuit Designer',
      'Semiconductor R&D',
      'Electronics Product Manager'
    ],
    color: 'bg-green-500',
    icon: '🔌'
  },
  {
    flowType: 'S',
    name: 'Signal Processing and Communications',
    description: 'Advanced signal processing, wireless communications, digital communications, and networking. Perfect for telecommunications, wireless technology, and signal processing careers.',
    requiredCoreCredits: 120,
    requiredFlowCredits: 60,
    requiredElectiveCredits: 20,
    totalCreditsRequired: 200,
    recommendedSequence: [
      [], // Semester 1 (Core)
      [], // Semester 2 (Core)
      [], // Semester 3 (Core)
      [], // Semester 4 (Core)
      ['ece-s340'], // Semester 5
      ['ece-s360', 'ece-s370'], // Semester 6
      ['ece-s420', 'ece-s430'], // Semester 7
      ['ece-s480', 'ece-s490'] // Semester 8
    ],
    careerPaths: [
      'Signal Processing Engineer',
      'Wireless Communications Engineer',
      'Telecommunications Engineer',
      'DSP Software Engineer',
      'Network Security Specialist',
      'Satellite Communications Engineer'
    ],
    color: 'bg-blue-500',
    icon: '📡'
  },
  {
    flowType: 'D',
    name: 'Digital Systems and Computer Engineering',
    description: 'Computer architecture, embedded systems, software engineering, and digital systems design. Ideal for software engineering, computer systems, and embedded systems careers.',
    requiredCoreCredits: 120,
    requiredFlowCredits: 60,
    requiredElectiveCredits: 20,
    totalCreditsRequired: 200,
    recommendedSequence: [
      [], // Semester 1 (Core)
      [], // Semester 2 (Core)
      [], // Semester 3 (Core)
      [], // Semester 4 (Core)
      ['ece-d350'], // Semester 5
      ['ece-d360', 'ece-d370'], // Semester 6
      ['ece-d430', 'ece-d440'], // Semester 7
      ['ece-d480', 'ece-d490'] // Semester 8
    ],
    careerPaths: [
      'Software Engineer',
      'Embedded Systems Engineer',
      'Computer Systems Architect',
      'DevOps Engineer',
      'Cybersecurity Specialist',
      'Machine Learning Engineer'
    ],
    color: 'bg-purple-500',
    icon: '💻'
  },
  {
    flowType: 'P',
    name: 'Power Systems',
    description: 'Power generation, transmission, renewable energy systems, power electronics, and smart grids. Perfect for energy sector and sustainable technology careers.',
    requiredCoreCredits: 120,
    requiredFlowCredits: 60,
    requiredElectiveCredits: 20,
    totalCreditsRequired: 200,
    recommendedSequence: [
      [], // Semester 1 (Core)
      [], // Semester 2 (Core)
      [], // Semester 3 (Core)
      [], // Semester 4 (Core)
      ['ece-p350'], // Semester 5
      ['ece-p360', 'ece-p370'], // Semester 6
      ['ece-p440', 'ece-p450'], // Semester 7
      ['ece-p480', 'ece-p490'] // Semester 8
    ],
    careerPaths: [
      'Power Systems Engineer',
      'Renewable Energy Engineer',
      'Grid Integration Specialist',
      'Energy Consultant',
      'Power Electronics Engineer',
      'Smart Grid Developer'
    ],
    color: 'bg-yellow-600',
    icon: '⚡'
  },
  {
    flowType: 'F',
    name: 'Fields and Waves',
    description: 'Electromagnetic theory, antenna design, microwave engineering, and optical systems. Ideal for RF engineering, antenna design, and electromagnetic compatibility careers.',
    requiredCoreCredits: 120,
    requiredFlowCredits: 60,
    requiredElectiveCredits: 20,
    totalCreditsRequired: 200,
    recommendedSequence: [
      [], // Semester 1 (Core)
      [], // Semester 2 (Core)
      [], // Semester 3 (Core)
      [], // Semester 4 (Core)
      ['ece-f330'], // Semester 5
      ['ece-f360', 'ece-f370'], // Semester 6
      ['ece-f440', 'ece-f450'], // Semester 7
      ['ece-f480', 'ece-f490'] // Semester 8
    ],
    careerPaths: [
      'RF Engineer',
      'Antenna Design Engineer',
      'Microwave Engineer',
      'EMC/EMI Specialist',
      'Optical Communications Engineer',
      'Radar Systems Engineer'
    ],
    color: 'bg-red-500',
    icon: '📶'
  }
];

// Sample student progress
export const sampleStudentProgress: StudentProgress = {
  studentId: 'student-123',
  currentSemester: 5,
  completedCourses: [
    'ece-c101', 'ece-c110', 'ece-d120', // Semester 1
    'ece-c150', 'ece-c210', 'ece-e240', // Semester 2-4 courses
    'ece-d230', 'ece-f330'
  ],
  currentCourses: ['ece-e340', 'ece-d350'],
  plannedCourses: [],
  selectedFlow: undefined, // Not selected yet
  gpa: 3.65,
  totalCredits: 98,
  totalCreditsRequired: 200
};

// Validation functions
export const validateCourseSelection = (
  courseId: string, 
  studentProgress: StudentProgress
): CourseValidation => {
  const course = eceCoursesDatabase.find(c => c.id === courseId);
  if (!course) {
    return {
      courseId,
      isValid: false,
      reasons: ['Course not found'],
      suggestions: [],
      prerequisites: { missing: [], completed: [] }
    };
  }

  const reasons: string[] = [];
  const suggestions: string[] = [];
  const missingPrereqs: string[] = [];
  const completedPrereqs: string[] = [];

  // Check prerequisites
  course.prerequisites.forEach(prereq => {
    const prereqCourse = eceCoursesDatabase.find(c => c.code === prereq || c.id === prereq);
    if (prereqCourse) {
      if (studentProgress.completedCourses.includes(prereqCourse.id)) {
        completedPrereqs.push(prereq);
      } else {
        missingPrereqs.push(prereq);
        reasons.push(`Missing prerequisite: ${prereq}`);
      }
    }
  });

  // Check if already completed
  if (studentProgress.completedCourses.includes(courseId)) {
    reasons.push('Course already completed');
  }

  // Check if currently enrolled
  if (studentProgress.currentCourses.includes(courseId)) {
    reasons.push('Currently enrolled in this course');
  }

  // Check semester progression
  if (course.semesterNumber < studentProgress.currentSemester - 2) {
    suggestions.push('This course is typically taken in earlier semesters');
  }
  
  if (course.semesterNumber > studentProgress.currentSemester + 1) {
    suggestions.push('Consider taking prerequisite courses first');
  }

  // Flow-specific validation
  if (studentProgress.selectedFlow && 
      course.flowType !== 'C' && 
      course.flowType !== 'L' && 
      course.flowType !== 'M' && 
      course.flowType !== studentProgress.selectedFlow) {
    suggestions.push(`This course is not in your selected flow (${studentProgress.selectedFlow}). Consider courses in your specialization.`);
  }

  return {
    courseId,
    isValid: reasons.length === 0,
    reasons,
    suggestions,
    prerequisites: {
      missing: missingPrereqs,
      completed: completedPrereqs
    }
  };
};

export const generateSemesterPlan = (
  semesterNumber: number,
  studentProgress: StudentProgress,
  selectedCourses: string[] = []
): SemesterPlan => {
  const courses = selectedCourses.map(id => 
    eceCoursesDatabase.find(c => c.id === id)
  ).filter(Boolean) as Course[];

  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const warnings: string[] = [];
  const suggestions: string[] = [];

  // Credit load validation
  if (totalCredits < 12) {
    warnings.push('Credit load below minimum (12 credits). Consider adding more courses.');
  }
  if (totalCredits > 18) {
    warnings.push('Credit load above recommended maximum (18 credits). Consider reducing course load.');
  }

  // Course validation
  courses.forEach(course => {
    const validation = validateCourseSelection(course.id, studentProgress);
    if (!validation.isValid) {
      warnings.push(`${course.title}: ${validation.reasons.join(', ')}`);
    }
  });

  // Flow progression suggestions
  if (studentProgress.selectedFlow && semesterNumber >= 5) {
    const flowCourses = eceCoursesDatabase.filter(c => 
      c.flowType === studentProgress.selectedFlow && 
      c.semesterNumber === semesterNumber
    );
    
    if (flowCourses.length > 0 && !courses.some(c => c.flowType === studentProgress.selectedFlow)) {
      suggestions.push(`Consider adding ${studentProgress.selectedFlow} flow courses for semester ${semesterNumber}`);
    }
  }

  return {
    semesterNumber,
    courses,
    totalCredits,
    isValid: warnings.length === 0,
    warnings,
    suggestions
  };
};

export const getRecommendedCourses = (
  studentProgress: StudentProgress,
  targetSemester: number
): Course[] => {
  const availableCourses = eceCoursesDatabase.filter(course => {
    // Not already completed or enrolled
    if (studentProgress.completedCourses.includes(course.id) ||
        studentProgress.currentCourses.includes(course.id)) {
      return false;
    }

    // Prerequisites met
    const prereqsMet = course.prerequisites.every(prereq => {
      const prereqCourse = eceCoursesDatabase.find(c => c.code === prereq || c.id === prereq);
      return prereqCourse ? studentProgress.completedCourses.includes(prereqCourse.id) : true;
    });

    if (!prereqsMet) return false;

    // Appropriate for semester
    if (course.semesterNumber > targetSemester + 1) return false;

    return true;
  });

  // Prioritize by relevance
  return availableCourses.sort((a, b) => {
    // Core courses first
    if (a.flowType === 'C' && b.flowType !== 'C') return -1;
    if (b.flowType === 'C' && a.flowType !== 'C') return 1;

    // Flow courses if flow selected
    if (studentProgress.selectedFlow) {
      if (a.flowType === studentProgress.selectedFlow && b.flowType !== studentProgress.selectedFlow) return -1;
      if (b.flowType === studentProgress.selectedFlow && a.flowType !== studentProgress.selectedFlow) return 1;
    }

    // Semester appropriateness
    const aDiff = Math.abs(a.semesterNumber - targetSemester);
    const bDiff = Math.abs(b.semesterNumber - targetSemester);
    if (aDiff !== bDiff) return aDiff - bDiff;

    // Rating
    return b.rating - a.rating;
  }).slice(0, 12); // Top 12 recommendations
};

export const calculateGraduationProgress = (studentProgress: StudentProgress): {
  overallProgress: number;
  coreProgress: number;
  flowProgress: number;
  electiveProgress: number;
  semestersRemaining: number;
  onTrack: boolean;
} => {
  const completedCourses = studentProgress.completedCourses.map(id => 
    eceCoursesDatabase.find(c => c.id === id)
  ).filter(Boolean) as Course[];

  const coreCredits = completedCourses
    .filter(c => c.flowType === 'C')
    .reduce((sum, c) => sum + c.credits, 0);

  const flowCredits = studentProgress.selectedFlow ? 
    completedCourses
      .filter(c => c.flowType === studentProgress.selectedFlow)
      .reduce((sum, c) => sum + c.credits, 0) : 0;

  const electiveCredits = completedCourses
    .filter(c => c.flowType !== 'C' && (!studentProgress.selectedFlow || c.flowType !== studentProgress.selectedFlow))
    .reduce((sum, c) => sum + c.credits, 0);

  const totalRequired = 200; // NTUA ECE total credits
  const coreRequired = 120;
  const flowRequired = 60;
  const electiveRequired = 20;

  const overallProgress = (studentProgress.totalCredits / totalRequired) * 100;
  const coreProgress = (coreCredits / coreRequired) * 100;
  const flowProgress = studentProgress.selectedFlow ? (flowCredits / flowRequired) * 100 : 0;
  const electiveProgress = (electiveCredits / electiveRequired) * 100;

  const creditsPerSemester = 15;
  const remainingCredits = totalRequired - studentProgress.totalCredits;
  const semestersRemaining = Math.ceil(remainingCredits / creditsPerSemester);
  
  const expectedSemester = Math.ceil(studentProgress.totalCredits / creditsPerSemester);
  const onTrack = studentProgress.currentSemester <= expectedSemester + 1;

  return {
    overallProgress: Math.min(overallProgress, 100),
    coreProgress: Math.min(coreProgress, 100),
    flowProgress: Math.min(flowProgress, 100),
    electiveProgress: Math.min(electiveProgress, 100),
    semestersRemaining,
    onTrack
  };
};

export const suggestOptimalFlow = (studentProgress: StudentProgress): {
  recommendedFlow: FlowType;
  reasoning: string[];
  compatibleCourses: Course[];
} => {
  const completedCourses = studentProgress.completedCourses.map(id => 
    eceCoursesDatabase.find(c => c.id === id)
  ).filter(Boolean) as Course[];

  const flowScores: { [key in FlowType]: number } = {
    'E': 0,
    'S': 0, 
    'D': 0,
    'P': 0,
    'F': 0
  };

  // Score based on completed courses
  completedCourses.forEach(course => {
    if (course.flowType !== 'C' && course.flowType !== 'L' && course.flowType !== 'M') {
      flowScores[course.flowType as FlowType] += course.credits;
    }
  });

  const recommendedFlow = Object.entries(flowScores).reduce((a, b) => 
    flowScores[a[0] as FlowType] > flowScores[b[0] as FlowType] ? a : b
  )[0] as FlowType;

  const reasoning = [`You have ${flowScores[recommendedFlow]} credits in ${flowRequirements.find(f => f.flowType === recommendedFlow)?.name}`];

  const compatibleCourses = eceCoursesDatabase.filter(c => 
    c.flowType === recommendedFlow && 
    !studentProgress.completedCourses.includes(c.id)
  ).slice(0, 6);

  return {
    recommendedFlow,
    reasoning,
    compatibleCourses
  };
};