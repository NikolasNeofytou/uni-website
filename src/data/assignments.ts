// Assignment Deadline Data for Student Portal
export type AssignmentType = 'Homework' | 'Project' | 'Lab Report' | 'Essay' | 'Quiz' | 'Presentation' | 'Exam';
export type AssignmentPriority = 'low' | 'medium' | 'high' | 'urgent';
export type AssignmentStatus = 'not-started' | 'in-progress' | 'completed' | 'submitted' | 'overdue';

export interface Assignment {
  id: string;
  title: string;
  courseCode: string;
  courseName: string;
  type: AssignmentType;
  description: string;
  dueDate: Date;
  submissionTime?: string; // Optional specific time
  professor: string;
  maxPoints: number;
  currentPoints?: number;
  status: AssignmentStatus;
  priority: AssignmentPriority;
  estimatedHours: number;
  actualHours?: number;
  submissionMethod: 'Online' | 'In-Person' | 'Email' | 'Both';
  attachments?: string[];
  requirements?: string[];
  submittedAt?: Date;
  feedback?: string;
  rubricUrl?: string;
  resourceLinks?: { title: string; url: string }[];
}

// Sample assignments for current NTUA ECE student
export const assignments: Assignment[] = [
  // URGENT - Due Soon
  {
    id: 'cs101-hw3',
    title: 'Data Structures Implementation',
    courseCode: 'ECE-C101',
    courseName: 'Programming Fundamentals',
    type: 'Homework',
    description: 'Implement binary search tree with insertion, deletion, and traversal methods in C++. Include complexity analysis and test cases.',
    dueDate: new Date('2025-11-04T23:59:00'), // Tomorrow
    submissionTime: '23:59',
    professor: 'Dr. Maria Papadimitriou',
    maxPoints: 100,
    status: 'in-progress',
    priority: 'urgent',
    estimatedHours: 8,
    actualHours: 5,
    submissionMethod: 'Online',
    requirements: [
      'Complete C++ implementation',
      'Include detailed comments',
      'Provide complexity analysis',
      'Create comprehensive test suite',
      'Submit via eClass platform'
    ],
    resourceLinks: [
      { title: 'BST Tutorial', url: 'https://example.com/bst-tutorial' },
      { title: 'C++ Reference', url: 'https://cppreference.com' }
    ]
  },

  {
    id: 'circuits-lab2',
    title: 'Op-Amp Circuit Analysis',
    courseCode: 'ECE-E401',
    courseName: 'Circuit Theory',
    type: 'Lab Report',
    description: 'Analyze operational amplifier circuits, measure gain, bandwidth, and input/output impedance. Submit complete lab report with calculations.',
    dueDate: new Date('2025-11-05T14:00:00'),
    submissionTime: '14:00',
    professor: 'Prof. Ioannis Stavrakakis',
    maxPoints: 80,
    status: 'in-progress',
    priority: 'high',
    estimatedHours: 6,
    actualHours: 3,
    submissionMethod: 'In-Person',
    requirements: [
      'Complete circuit measurements',
      'Include error analysis',
      'Compare theoretical vs practical results',
      'Submit printed report to lab instructor'
    ]
  },

  // HIGH PRIORITY - This Week
  {
    id: 'signals-proj1',
    title: 'Digital Filter Design Project',
    courseCode: 'ECE-S501',
    courseName: 'Signals and Systems',
    type: 'Project',
    description: 'Design and implement a digital FIR filter for audio processing. Use MATLAB for simulation and analysis.',
    dueDate: new Date('2025-11-08T17:00:00'),
    submissionTime: '17:00',
    professor: 'Dr. Evangelos Markatos',
    maxPoints: 150,
    status: 'in-progress',
    priority: 'high',
    estimatedHours: 15,
    actualHours: 7,
    submissionMethod: 'Online',
    requirements: [
      'MATLAB implementation',
      'Frequency response analysis',
      'Audio sample processing',
      'Technical report (min 10 pages)',
      'Code documentation'
    ],
    resourceLinks: [
      { title: 'MATLAB Filter Design Toolbox', url: 'https://mathworks.com/filters' },
      { title: 'FIR Filter Theory', url: 'https://example.com/fir-theory' }
    ]
  },

  {
    id: 'math-hw4',
    title: 'Eigenvalues and Eigenvectors Problems',
    courseCode: 'ECE-C201',
    courseName: 'Linear Algebra',
    type: 'Homework',
    description: 'Solve eigenvalue problems for various matrices. Include diagonalization and applications to differential equations.',
    dueDate: new Date('2025-11-10T12:00:00'),
    submissionTime: '12:00',
    professor: 'Prof. Dimitris Koutsoukos',
    maxPoints: 60,
    status: 'not-started',
    priority: 'medium',
    estimatedHours: 4,
    submissionMethod: 'In-Person',
    requirements: [
      'Show all work steps',
      'Include geometric interpretation',
      'Verify solutions',
      'Submit handwritten solutions'
    ]
  },

  // MEDIUM PRIORITY - Next Week
  {
    id: 'digital-quiz2',
    title: 'Sequential Logic Circuits Quiz',
    courseCode: 'ECE-D601',
    courseName: 'Digital Systems Design',
    type: 'Quiz',
    description: 'Online quiz covering flip-flops, counters, and state machines. Multiple choice and short answer questions.',
    dueDate: new Date('2025-11-12T20:00:00'),
    submissionTime: '20:00',
    professor: 'Prof. Nikolaos Bellas',
    maxPoints: 40,
    status: 'not-started',
    priority: 'medium',
    estimatedHours: 2,
    submissionMethod: 'Online',
    requirements: [
      'Complete online quiz in eClass',
      'Time limit: 60 minutes',
      'Single attempt allowed',
      'Review sequential logic theory'
    ]
  },

  {
    id: 'english-essay1',
    title: 'Technical Communication Essay',
    courseCode: 'ECE-L701',
    courseName: 'Technical English',
    type: 'Essay',
    description: 'Write a 1500-word essay on the impact of artificial intelligence in electrical engineering.',
    dueDate: new Date('2025-11-15T16:00:00'),
    submissionTime: '16:00',
    professor: 'Dr. Helen Anderson',
    maxPoints: 100,
    status: 'not-started',
    priority: 'medium',
    estimatedHours: 8,
    submissionMethod: 'Email',
    requirements: [
      'Minimum 1500 words',
      'APA citation style',
      'Minimum 8 academic sources',
      'Professional formatting',
      'Submit as PDF via email'
    ]
  },

  // COMPLETED ASSIGNMENTS
  {
    id: 'physics-lab1',
    title: 'Mechanics Lab: Projectile Motion',
    courseCode: 'ECE-C301',
    courseName: 'Physics I: Mechanics',
    type: 'Lab Report',
    description: 'Experimental study of projectile motion with angle and velocity variations.',
    dueDate: new Date('2025-10-28T15:00:00'),
    submissionTime: '15:00',
    professor: 'Dr. Anna Konstantinou',
    maxPoints: 70,
    currentPoints: 65,
    status: 'submitted',
    priority: 'medium',
    estimatedHours: 5,
    actualHours: 6,
    submissionMethod: 'In-Person',
    submittedAt: new Date('2025-10-27T14:30:00'),
    feedback: 'Excellent experimental procedure. Minor calculation error in trajectory analysis.',
    requirements: [
      'Complete experimental data',
      'Error analysis',
      'Graph trajectory paths',
      'Compare with theoretical values'
    ]
  },

  {
    id: 'cs101-hw2',
    title: 'Algorithm Complexity Analysis',
    courseCode: 'ECE-C101',
    courseName: 'Programming Fundamentals',
    type: 'Homework',
    description: 'Analyze time and space complexity of sorting algorithms.',
    dueDate: new Date('2025-10-25T23:59:00'),
    submissionTime: '23:59',
    professor: 'Dr. Maria Papadimitriou',
    maxPoints: 80,
    currentPoints: 75,
    status: 'submitted',
    priority: 'high',
    estimatedHours: 6,
    actualHours: 7,
    submissionMethod: 'Online',
    submittedAt: new Date('2025-10-25T22:45:00'),
    feedback: 'Good analysis overall. Consider edge cases in worst-case scenarios.',
    requirements: [
      'Analyze 5 sorting algorithms',
      'Big-O notation explanation',
      'Practical examples',
      'Submit via eClass'
    ]
  }
];

// Helper functions for assignment management
export const getAssignmentsByStatus = (status: AssignmentStatus): Assignment[] => {
  return assignments.filter(assignment => assignment.status === status);
};

export const getAssignmentsByPriority = (priority: AssignmentPriority): Assignment[] => {
  return assignments.filter(assignment => assignment.priority === priority);
};

export const getUpcomingAssignments = (days: number = 7): Assignment[] => {
  const now = new Date();
  const futureDate = new Date();
  futureDate.setDate(now.getDate() + days);
  
  return assignments
    .filter(assignment => 
      assignment.status !== 'submitted' && 
      assignment.status !== 'completed' &&
      assignment.dueDate >= now &&
      assignment.dueDate <= futureDate
    )
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
};

export const getOverdueAssignments = (): Assignment[] => {
  const now = new Date();
  return assignments
    .filter(assignment => 
      assignment.status !== 'submitted' && 
      assignment.status !== 'completed' &&
      assignment.dueDate < now
    )
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
};

export const getAssignmentsByCourse = (courseCode: string): Assignment[] => {
  return assignments.filter(assignment => assignment.courseCode === courseCode);
};

export const calculateProgress = (): {
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
  percentage: number;
} => {
  const total = assignments.length;
  const completed = assignments.filter(a => a.status === 'submitted' || a.status === 'completed').length;
  const inProgress = assignments.filter(a => a.status === 'in-progress').length;
  const overdue = getOverdueAssignments().length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return { total, completed, inProgress, overdue, percentage };
};

export const getTimeUntilDue = (dueDate: Date): string => {
  const now = new Date();
  const diffMs = dueDate.getTime() - now.getTime();
  
  if (diffMs < 0) return 'Overdue';
  
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  
  if (diffDays > 0) {
    return `${diffDays}d ${diffHours}h`;
  } else if (diffHours > 0) {
    return `${diffHours}h ${diffMinutes}m`;
  } else {
    return `${diffMinutes}m`;
  }
};

export const getPriorityColor = (priority: AssignmentPriority): string => {
  switch (priority) {
    case 'urgent': return 'text-red-600';
    case 'high': return 'text-orange-600';
    case 'medium': return 'text-blue-600';
    case 'low': return 'text-gray-600';
  }
};

export const getPriorityBgColor = (priority: AssignmentPriority): string => {
  switch (priority) {
    case 'urgent': return 'bg-red-50 border-red-200';
    case 'high': return 'bg-orange-50 border-orange-200';
    case 'medium': return 'bg-blue-50 border-blue-200';
    case 'low': return 'bg-gray-50 border-gray-200';
  }
};

export const getStatusColor = (status: AssignmentStatus): string => {
  switch (status) {
    case 'not-started': return 'text-gray-600';
    case 'in-progress': return 'text-blue-600';
    case 'completed': return 'text-green-600';
    case 'submitted': return 'text-green-700';
    case 'overdue': return 'text-red-600';
  }
};

export const getStatusBadgeColor = (status: AssignmentStatus): string => {
  switch (status) {
    case 'not-started': return 'bg-gray-100 text-gray-800';
    case 'in-progress': return 'bg-blue-100 text-blue-800';
    case 'completed': return 'bg-green-100 text-green-800';
    case 'submitted': return 'bg-emerald-100 text-emerald-800';
    case 'overdue': return 'bg-red-100 text-red-800';
  }
};

export const getTypeIcon = (type: AssignmentType): string => {
  switch (type) {
    case 'Homework': return '📝';
    case 'Project': return '🏗️';
    case 'Lab Report': return '🔬';
    case 'Essay': return '✍️';
    case 'Quiz': return '❓';
    case 'Presentation': return '🎤';
    case 'Exam': return '📊';
  }
};