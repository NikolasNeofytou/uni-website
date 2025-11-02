export interface StudentService {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: ServiceCategory;
  url: string;
  isExternal?: boolean;
  status?: 'available' | 'maintenance' | 'new' | 'updated';
  priority: 'high' | 'medium' | 'low';
  requiresAuth?: boolean;
  quickActions?: QuickAction[];
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  url: string;
}

export type ServiceCategory = 
  | 'Academic' 
  | 'Financial' 
  | 'Campus Life' 
  | 'Support' 
  | 'Resources' 
  | 'Technology';

export interface DashboardCard {
  id: string;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    direction: 'up' | 'down' | 'stable';
    value: string;
    label: string;
  };
  icon: string;
  color: string;
  action?: {
    label: string;
    url: string;
  };
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success' | 'urgent';
  date: Date;
  category: string;
  isRead?: boolean;
  actionUrl?: string;
  actionLabel?: string;
}

export interface StudentProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  program: string;
  year: string;
  status: 'active' | 'inactive' | 'graduated';
  gpa?: number;
  creditsCompleted?: number;
  creditsRequired?: number;
  avatar?: string;
}

// Sample student services data
export const studentServices: StudentService[] = [
  // Academic Services
  {
    id: 'grades-transcripts',
    title: 'Grades & Transcripts',
    description: 'View current grades, request official transcripts, and track academic progress',
    icon: 'GraduationCap',
    category: 'Academic',
    url: '/student-portal/grades',
    status: 'available',
    priority: 'high',
    requiresAuth: true,
    quickActions: [
      {
        id: 'view-current-grades',
        title: 'Current Semester Grades',
        description: 'View grades for ongoing courses',
        icon: 'BookOpen',
        url: '/student-portal/grades/current'
      },
      {
        id: 'request-transcript',
        title: 'Request Official Transcript',
        description: 'Order official academic transcripts',
        icon: 'FileText',
        url: '/student-portal/transcripts/request'
      }
    ]
  },
  {
    id: 'course-registration',
    title: 'Course Registration',
    description: 'Register for courses, view schedule, and manage your academic plan',
    icon: 'Calendar',
    category: 'Academic',
    url: '/student-portal/registration',
    status: 'available',
    priority: 'high',
    requiresAuth: true,
    quickActions: [
      {
        id: 'register-courses',
        title: 'Register for Courses',
        description: 'Add or drop courses for upcoming semester',
        icon: 'Plus',
        url: '/student-portal/registration/courses'
      },
      {
        id: 'view-schedule',
        title: 'View Class Schedule',
        description: 'See your current class schedule',
        icon: 'Clock',
        url: '/student-portal/schedule'
      }
    ]
  },
  {
    id: 'degree-audit',
    title: 'Degree Audit',
    description: 'Track degree progress, see requirements, and plan remaining coursework',
    icon: 'CheckSquare',
    category: 'Academic',
    url: '/student-portal/degree-audit',
    status: 'available',
    priority: 'medium',
    requiresAuth: true
  },
  {
    id: 'academic-advising',
    title: 'Academic Advising',
    description: 'Schedule appointments with advisors and access academic guidance',
    icon: 'Users',
    category: 'Academic',
    url: '/student-portal/advising',
    status: 'available',
    priority: 'medium',
    requiresAuth: true
  },

  // Financial Services
  {
    id: 'tuition-billing',
    title: 'Tuition & Billing',
    description: 'View account balance, make payments, and manage billing information',
    icon: 'CreditCard',
    category: 'Financial',
    url: '/student-portal/billing',
    status: 'available',
    priority: 'high',
    requiresAuth: true,
    quickActions: [
      {
        id: 'make-payment',
        title: 'Make Payment',
        description: 'Pay tuition and fees online',
        icon: 'DollarSign',
        url: '/student-portal/billing/payment'
      },
      {
        id: 'view-statement',
        title: 'Account Statement',
        description: 'View detailed billing statement',
        icon: 'Receipt',
        url: '/student-portal/billing/statement'
      }
    ]
  },
  {
    id: 'financial-aid',
    title: 'Financial Aid',
    description: 'Manage financial aid, scholarships, and loan information',
    icon: 'Banknote',
    category: 'Financial',
    url: '/student-portal/financial-aid',
    status: 'available',
    priority: 'high',
    requiresAuth: true,
    quickActions: [
      {
        id: 'aid-status',
        title: 'Aid Package Status',
        description: 'Check financial aid award status',
        icon: 'Award',
        url: '/student-portal/financial-aid/status'
      },
      {
        id: 'scholarship-apply',
        title: 'Apply for Scholarships',
        description: 'Browse and apply for scholarships',
        icon: 'Star',
        url: '/student-portal/scholarships'
      }
    ]
  },
  {
    id: 'work-study',
    title: 'Work-Study Jobs',
    description: 'Find and apply for on-campus work-study positions',
    icon: 'Briefcase',
    category: 'Financial',
    url: '/student-portal/work-study',
    status: 'available',
    priority: 'medium',
    requiresAuth: true
  },

  // Campus Life Services
  {
    id: 'housing-dining',
    title: 'Housing & Dining',
    description: 'Manage residence hall assignments, meal plans, and dining account',
    icon: 'Home',
    category: 'Campus Life',
    url: '/student-portal/housing',
    status: 'available',
    priority: 'high',
    requiresAuth: true,
    quickActions: [
      {
        id: 'housing-application',
        title: 'Housing Application',
        description: 'Apply for residence hall housing',
        icon: 'Key',
        url: '/student-portal/housing/apply'
      },
      {
        id: 'meal-plan',
        title: 'Manage Meal Plan',
        description: 'View and modify meal plan options',
        icon: 'UtensilsCrossed',
        url: '/student-portal/dining/meal-plan'
      }
    ]
  },
  {
    id: 'parking',
    title: 'Parking Services',
    description: 'Purchase parking permits, pay violations, and find parking spaces',
    icon: 'Car',
    category: 'Campus Life',
    url: '/student-portal/parking',
    status: 'available',
    priority: 'medium',
    requiresAuth: true
  },
  {
    id: 'student-organizations',
    title: 'Student Organizations',
    description: 'Join clubs, manage memberships, and participate in campus activities',
    icon: 'Users2',
    category: 'Campus Life',
    url: '/student-portal/organizations',
    status: 'available',
    priority: 'low',
    requiresAuth: true
  },
  {
    id: 'recreation-sports',
    title: 'Recreation & Sports',
    description: 'Register for intramural sports, reserve facilities, and join fitness programs',
    icon: 'Zap',
    category: 'Campus Life',
    url: '/student-portal/recreation',
    status: 'available',
    priority: 'medium',
    requiresAuth: false
  },

  // Support Services
  {
    id: 'health-services',
    title: 'Health Services',
    description: 'Schedule appointments, access health records, and manage prescriptions',
    icon: 'Heart',
    category: 'Support',
    url: '/student-portal/health',
    status: 'available',
    priority: 'high',
    requiresAuth: true,
    quickActions: [
      {
        id: 'schedule-appointment',
        title: 'Schedule Appointment',
        description: 'Book a health center appointment',
        icon: 'Calendar',
        url: '/student-portal/health/appointment'
      },
      {
        id: 'prescription-refill',
        title: 'Prescription Refill',
        description: 'Request prescription refills',
        icon: 'Pill',
        url: '/student-portal/health/prescriptions'
      }
    ]
  },
  {
    id: 'counseling-support',
    title: 'Counseling & Mental Health',
    description: 'Access mental health resources, schedule counseling, and find support',
    icon: 'Brain',
    category: 'Support',
    url: '/student-portal/counseling',
    status: 'available',
    priority: 'high',
    requiresAuth: true
  },
  {
    id: 'disability-services',
    title: 'Disability Services',
    description: 'Request accommodations and access disability support services',
    icon: 'Accessibility',
    category: 'Support',
    url: '/student-portal/disability',
    status: 'available',
    priority: 'high',
    requiresAuth: true
  },
  {
    id: 'career-services',
    title: 'Career Services',
    description: 'Job search assistance, resume help, and career counseling',
    icon: 'Target',
    category: 'Support',
    url: '/student-portal/career',
    status: 'available',
    priority: 'medium',
    requiresAuth: true
  },

  // Resources & Technology
  {
    id: 'library-resources',
    title: 'Library Resources',
    description: 'Access digital collections, renew books, and reserve study spaces',
    icon: 'BookOpen',
    category: 'Resources',
    url: '/student-portal/library',
    status: 'available',
    priority: 'medium',
    requiresAuth: true,
    quickActions: [
      {
        id: 'renew-books',
        title: 'Renew Books',
        description: 'Renew your checked-out library books',
        icon: 'RefreshCw',
        url: '/student-portal/library/renew'
      },
      {
        id: 'reserve-study-room',
        title: 'Reserve Study Room',
        description: 'Book a library study room',
        icon: 'MapPin',
        url: '/student-portal/library/rooms'
      }
    ]
  },
  {
    id: 'it-services',
    title: 'IT Services & Support',
    description: 'Technical support, software downloads, and account management',
    icon: 'Monitor',
    category: 'Technology',
    url: '/student-portal/it-services',
    status: 'available',
    priority: 'medium',
    requiresAuth: true,
    quickActions: [
      {
        id: 'password-reset',
        title: 'Reset Password',
        description: 'Reset your university account password',
        icon: 'Lock',
        url: '/student-portal/it/password-reset'
      },
      {
        id: 'software-downloads',
        title: 'Software Downloads',
        description: 'Download free student software',
        icon: 'Download',
        url: '/student-portal/it/software'
      }
    ]
  },
  {
    id: 'email-office365',
    title: 'Email & Office 365',
    description: 'Access university email, OneDrive, and Microsoft Office applications',
    icon: 'Mail',
    category: 'Technology',
    url: 'https://outlook.office365.com',
    isExternal: true,
    status: 'available',
    priority: 'high',
    requiresAuth: true
  },
  {
    id: 'learning-management',
    title: 'Learning Management System',
    description: 'Access course materials, submit assignments, and participate in discussions',
    icon: 'Laptop',
    category: 'Technology',
    url: 'https://lms.university.edu',
    isExternal: true,
    status: 'available',
    priority: 'high',
    requiresAuth: true
  }
];

// Dashboard cards for quick overview
export const dashboardCards: DashboardCard[] = [
  {
    id: 'gpa',
    title: 'Current GPA',
    value: '3.72',
    subtitle: 'Cumulative',
    trend: {
      direction: 'up',
      value: '0.15',
      label: 'from last semester'
    },
    icon: 'TrendingUp',
    color: 'green'
  },
  {
    id: 'credits',
    title: 'Credits Completed',
    value: '89',
    subtitle: 'of 120 required',
    trend: {
      direction: 'up',
      value: '15',
      label: 'this semester'
    },
    icon: 'BookOpen',
    color: 'blue'
  },
  {
    id: 'account-balance',
    title: 'Account Balance',
    value: '$2,450',
    subtitle: 'Due Dec 15th',
    trend: {
      direction: 'stable',
      value: '$0',
      label: 'no change'
    },
    icon: 'DollarSign',
    color: 'yellow',
    action: {
      label: 'Make Payment',
      url: '/student-portal/billing'
    }
  },
  {
    id: 'holds',
    title: 'Account Holds',
    value: '0',
    subtitle: 'Active holds',
    icon: 'Shield',
    color: 'green'
  }
];

// Recent announcements
export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Spring 2026 Registration Opens',
    content: 'Course registration for Spring 2026 semester begins Monday, November 4th at 8:00 AM. Priority registration is based on credit hours completed.',
    type: 'info',
    date: new Date('2025-11-01'),
    category: 'Academic',
    actionUrl: '/student-portal/registration',
    actionLabel: 'Register Now'
  },
  {
    id: '2',
    title: 'Campus Network Maintenance',
    content: 'Scheduled network maintenance will occur Sunday, November 3rd from 2:00 AM to 6:00 AM. Some online services may be temporarily unavailable.',
    type: 'warning',
    date: new Date('2025-10-31'),
    category: 'Technology'
  },
  {
    id: '3',
    title: 'New Mental Health Resources Available',
    content: 'The Counseling Center has expanded services including 24/7 crisis support and new group therapy sessions. All services are confidential and free.',
    type: 'success',
    date: new Date('2025-10-30'),
    category: 'Support',
    actionUrl: '/student-portal/counseling',
    actionLabel: 'Learn More'
  },
  {
    id: '4',
    title: 'Flu Vaccination Clinic',
    content: 'Free flu vaccinations available at the Health Center. Walk-ins welcome Monday-Friday 9:00 AM - 4:00 PM through November 15th.',
    type: 'info',
    date: new Date('2025-10-29'),
    category: 'Health',
    actionUrl: '/student-portal/health',
    actionLabel: 'Schedule'
  },
  {
    id: '5',
    title: 'Scholarship Application Deadline',
    content: 'Applications for Spring 2026 merit scholarships are due November 30th. Don\'t miss this opportunity for financial assistance.',
    type: 'urgent',
    date: new Date('2025-10-28'),
    category: 'Financial',
    actionUrl: '/student-portal/scholarships',
    actionLabel: 'Apply Now'
  }
];

// Sample student profile
export const sampleStudentProfile: StudentProfile = {
  id: 'student123',
  firstName: 'Alex',
  lastName: 'Johnson',
  email: 'alex.johnson@university.edu',
  studentId: '202301234',
  program: 'Computer Science, B.S.',
  year: 'Junior',
  status: 'active',
  gpa: 3.72,
  creditsCompleted: 89,
  creditsRequired: 120
};

// Helper functions
export const getServicesByCategory = (category: ServiceCategory): StudentService[] => {
  return studentServices.filter(service => service.category === category);
};

export const getHighPriorityServices = (): StudentService[] => {
  return studentServices.filter(service => service.priority === 'high');
};

export const searchServices = (query: string): StudentService[] => {
  const lowercaseQuery = query.toLowerCase();
  return studentServices.filter(service => 
    service.title.toLowerCase().includes(lowercaseQuery) ||
    service.description.toLowerCase().includes(lowercaseQuery)
  );
};

export const getUnreadAnnouncements = (): Announcement[] => {
  return announcements.filter(announcement => !announcement.isRead);
};

export const getAnnouncementsByType = (type: Announcement['type']): Announcement[] => {
  return announcements.filter(announcement => announcement.type === type);
};