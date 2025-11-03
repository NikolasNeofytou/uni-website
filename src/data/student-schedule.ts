// Student Schedule Data for Class Schedule Tracker
export interface ClassSession {
  id: string;
  courseCode: string;
  courseName: string;
  type: 'Lecture' | 'Lab' | 'Tutorial' | 'Seminar';
  professor: string;
  startTime: string;
  endTime: string;
  room: string;
  building: string;
  buildingCode: string; // Matches campus map building IDs
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  color: string;
  credits: number;
  isOptional: boolean;
  attendance?: {
    attended: number;
    total: number;
    percentage: number;
  };
}

export interface StudentSchedule {
  semester: string;
  year: number;
  totalCredits: number;
  classes: ClassSession[];
}

// Sample student schedule based on NTUA ECE curriculum
export const currentSchedule: StudentSchedule = {
  semester: 'Fall',
  year: 2025,
  totalCredits: 30,
  classes: [
    // Monday
    {
      id: 'cs1-mon',
      courseCode: 'ECE-C101',
      courseName: 'Programming Fundamentals',
      type: 'Lecture',
      professor: 'Dr. Maria Papadimitriou',
      startTime: '09:00',
      endTime: '11:00',
      room: 'A101',
      building: 'New ECE Building',
      buildingCode: 'new-ece',
      day: 'Monday',
      color: 'bg-blue-500',
      credits: 6,
      isOptional: false,
      attendance: {
        attended: 12,
        total: 14,
        percentage: 86
      }
    },
    {
      id: 'math1-mon',
      courseCode: 'ECE-C201',
      courseName: 'Linear Algebra',
      type: 'Lecture',
      professor: 'Prof. Dimitris Koutsoukos',
      startTime: '11:15',
      endTime: '13:15',
      room: 'A201',
      building: 'Old ECE Building',
      buildingCode: 'old-ece',
      day: 'Monday',
      color: 'bg-green-500',
      credits: 5,
      isOptional: false,
      attendance: {
        attended: 13,
        total: 14,
        percentage: 93
      }
    },
    {
      id: 'physics1-mon',
      courseCode: 'ECE-C301',
      courseName: 'Physics I: Mechanics',
      type: 'Lab',
      professor: 'Dr. Anna Konstantinou',
      startTime: '14:00',
      endTime: '16:00',
      room: 'L105',
      building: 'New ECE Building',
      buildingCode: 'new-ece',
      day: 'Monday',
      color: 'bg-purple-500',
      credits: 4,
      isOptional: false,
      attendance: {
        attended: 10,
        total: 12,
        percentage: 83
      }
    },

    // Tuesday
    {
      id: 'circuits1-tue',
      courseCode: 'ECE-E401',
      courseName: 'Circuit Theory',
      type: 'Lecture',
      professor: 'Prof. Ioannis Stavrakakis',
      startTime: '10:00',
      endTime: '12:00',
      room: 'A301',
      building: 'New ECE Building',
      buildingCode: 'new-ece',
      day: 'Tuesday',
      color: 'bg-red-500',
      credits: 6,
      isOptional: false,
      attendance: {
        attended: 11,
        total: 13,
        percentage: 85
      }
    },
    {
      id: 'signals1-tue',
      courseCode: 'ECE-S501',
      courseName: 'Signals and Systems',
      type: 'Tutorial',
      professor: 'Dr. Evangelos Markatos',
      startTime: '13:00',
      endTime: '14:00',
      room: 'T201',
      building: 'ICCS Building',
      buildingCode: 'iccs',
      day: 'Tuesday',
      color: 'bg-yellow-600',
      credits: 2,
      isOptional: false,
      attendance: {
        attended: 9,
        total: 11,
        percentage: 82
      }
    },

    // Wednesday
    {
      id: 'cs1-wed',
      courseCode: 'ECE-C101',
      courseName: 'Programming Fundamentals',
      type: 'Lab',
      professor: 'Dr. Maria Papadimitriou',
      startTime: '09:00',
      endTime: '12:00',
      room: 'L201',
      building: 'New ECE Building',
      buildingCode: 'new-ece',
      day: 'Wednesday',
      color: 'bg-blue-500',
      credits: 0, // Part of main course
      isOptional: false,
      attendance: {
        attended: 8,
        total: 10,
        percentage: 80
      }
    },
    {
      id: 'digital1-wed',
      courseCode: 'ECE-D601',
      courseName: 'Digital Systems Design',
      type: 'Lecture',
      professor: 'Prof. Nikolaos Bellas',
      startTime: '14:00',
      endTime: '16:00',
      room: 'A401',
      building: 'Old ECE Building',
      buildingCode: 'old-ece',
      day: 'Wednesday',
      color: 'bg-indigo-500',
      credits: 5,
      isOptional: false,
      attendance: {
        attended: 12,
        total: 13,
        percentage: 92
      }
    },

    // Thursday
    {
      id: 'circuits1-thu',
      courseCode: 'ECE-E401',
      courseName: 'Circuit Theory',
      type: 'Lab',
      professor: 'Dr. Christina Fragouli',
      startTime: '10:00',
      endTime: '13:00',
      room: 'L301',
      building: 'New ECE Building',
      buildingCode: 'new-ece',
      day: 'Thursday',
      color: 'bg-red-500',
      credits: 0, // Part of main course
      isOptional: false,
      attendance: {
        attended: 7,
        total: 9,
        percentage: 78
      }
    },
    {
      id: 'english1-thu',
      courseCode: 'ECE-L701',
      courseName: 'Technical English',
      type: 'Seminar',
      professor: 'Dr. Helen Anderson',
      startTime: '15:00',
      endTime: '17:00',
      room: 'S101',
      building: 'Central Library',
      buildingCode: 'library',
      day: 'Thursday',
      color: 'bg-teal-500',
      credits: 2,
      isOptional: true,
      attendance: {
        attended: 10,
        total: 12,
        percentage: 83
      }
    },

    // Friday
    {
      id: 'math1-fri',
      courseCode: 'ECE-C201',
      courseName: 'Linear Algebra',
      type: 'Tutorial',
      professor: 'Dr. Vasilis Zissimopoulos',
      startTime: '11:00',
      endTime: '13:00',
      room: 'T101',
      building: 'Old ECE Building',
      buildingCode: 'old-ece',
      day: 'Friday',
      color: 'bg-green-500',
      credits: 0, // Part of main course
      isOptional: false,
      attendance: {
        attended: 9,
        total: 11,
        percentage: 82
      }
    },
    {
      id: 'digital1-fri',
      courseCode: 'ECE-D601',
      courseName: 'Digital Systems Design',
      type: 'Lab',
      professor: 'Prof. Nikolaos Bellas',
      startTime: '14:00',
      endTime: '17:00',
      room: 'L401',
      building: 'Old ECE Building',
      buildingCode: 'old-ece',
      day: 'Friday',
      color: 'bg-indigo-500',
      credits: 0, // Part of main course
      isOptional: false,
      attendance: {
        attended: 8,
        total: 10,
        percentage: 80
      }
    }
  ]
};

// Helper functions
export const getTodaysClasses = (schedule: StudentSchedule = currentSchedule): ClassSession[] => {
  const today = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = dayNames[today.getDay()] as ClassSession['day'];
  
  return schedule.classes
    .filter(cls => cls.day === currentDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
};

export const getNextClass = (schedule: StudentSchedule = currentSchedule): ClassSession | null => {
  const todaysClasses = getTodaysClasses(schedule);
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  return todaysClasses.find(cls => cls.startTime > currentTime) || null;
};

export const getCurrentClass = (schedule: StudentSchedule = currentSchedule): ClassSession | null => {
  const todaysClasses = getTodaysClasses(schedule);
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  return todaysClasses.find(cls => cls.startTime <= currentTime && cls.endTime >= currentTime) || null;
};

export const getClassesByDay = (day: ClassSession['day'], schedule: StudentSchedule = currentSchedule): ClassSession[] => {
  return schedule.classes
    .filter(cls => cls.day === day)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
};

export const getWeeklySchedule = (schedule: StudentSchedule = currentSchedule): Record<ClassSession['day'], ClassSession[]> => {
  const days: ClassSession['day'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const weeklySchedule: Record<ClassSession['day'], ClassSession[]> = {} as any;
  
  days.forEach(day => {
    weeklySchedule[day] = getClassesByDay(day, schedule);
  });
  
  return weeklySchedule;
};

export const calculateAverageAttendance = (schedule: StudentSchedule = currentSchedule): number => {
  const classesWithAttendance = schedule.classes.filter(cls => cls.attendance);
  if (classesWithAttendance.length === 0) return 0;
  
  const totalPercentage = classesWithAttendance.reduce((sum, cls) => sum + (cls.attendance?.percentage || 0), 0);
  return Math.round(totalPercentage / classesWithAttendance.length);
};

// Time utility functions
export const formatTime = (time: string): string => {
  return time;
};

export const getTimeUntilClass = (startTime: string): string => {
  const now = new Date();
  const [hours, minutes] = startTime.split(':').map(Number);
  const classTime = new Date();
  classTime.setHours(hours, minutes, 0, 0);
  
  const diffMs = classTime.getTime() - now.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  
  if (diffMinutes < 0) return 'Started';
  if (diffMinutes < 60) return `${diffMinutes} min`;
  
  const diffHours = Math.floor(diffMinutes / 60);
  const remainingMinutes = diffMinutes % 60;
  
  if (remainingMinutes === 0) return `${diffHours}h`;
  return `${diffHours}h ${remainingMinutes}m`;
};