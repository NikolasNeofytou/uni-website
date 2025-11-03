export interface Course {
  id: string
  code: string
  title: string
  credits: number
  semester: 'Fall' | 'Spring' | 'Summer' | 'Fall/Spring'
  level: 'Undergraduate' | 'Graduate'
  year: number
  semesterNumber: number // 1-10 for undergraduate, 11+ for graduate
  flowType: 'C' | 'E' | 'S' | 'D' | 'P' | 'F' | 'L' | 'M' | 'G' // Course flow designation
  prerequisites: string[]
  description: string
  topics: string[]
  instructor: string
  enrollment: number
  capacity: number
  rating: number
  difficulty: number
  category: string
  lab: boolean
  schedule: {
    days: string[]
    time: string
    location: string
  }
  syllabus?: string
  textbooks: string[]
}

// Course Flow Types:
// C - Core courses (required for all ECE students)
// E - Electronics and Circuits
// S - Signal Processing and Communications  
// D - Digital Systems and Computer Engineering
// P - Power Systems
// F - Fields and Waves
// L - Laboratory courses
// M - Mathematics and Theory
// G - Graduate level courses

export const eceCoursesDatabase: Course[] = [
  // First Year - Semester 1 (Fall)
  {
    id: 'ece-c101',
    code: 'ECE C101',
    title: 'Introduction to Electrical and Computer Engineering',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 1,
    semesterNumber: 1,
    flowType: 'C',
    prerequisites: [],
    description: 'Introduction to the electrical and computer engineering profession. Overview of electrical engineering subdisciplines including circuits, electronics, electromagnetics, power systems, control systems, communications, and computer engineering.',
    topics: [
      'Engineering problem solving',
      'Basic circuit analysis',
      'Introduction to programming',
      'Digital logic fundamentals',
      'Career paths in ECE'
    ],
    instructor: 'Dr. Sarah Johnson',
    enrollment: 185,
    capacity: 200,
    rating: 4.2,
    difficulty: 2.8,
    category: 'Core',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '10:00 AM - 10:50 AM',
      location: 'ECE Building Room 101'
    },
    textbooks: [
      'Introduction to Electric Circuits by Dorf & Svoboda',
      'Engineering Problem Solving with MATLAB by Etter'
    ]
  },

  // First Year - Semester 1 (Fall/Spring)
  {
    id: 'ece-c110',
    code: 'ECE C110',
    title: 'Circuit Analysis I',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 1,
    semesterNumber: 1,
    flowType: 'C',
    prerequisites: ['MATH 151', 'PHYS 201'],
    description: 'Fundamental principles of linear circuit analysis. Kirchhoff\'s laws, nodal and mesh analysis, network theorems, first and second-order transient analysis, sinusoidal steady-state analysis, AC power, and three-phase circuits.',
    topics: [
      'Ohm\'s Law and Kirchhoff\'s Laws',
      'Nodal and Mesh Analysis',
      'Network Theorems',
      'Transient Analysis',
      'AC Circuit Analysis',
      'Three-Phase Power Systems'
    ],
    instructor: 'Dr. Michael Chen',
    enrollment: 220,
    capacity: 240,
    rating: 4.1,
    difficulty: 3.5,
    category: 'Core',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '11:00 AM - 12:15 PM',
      location: 'ECE Building Room 205'
    },
    textbooks: [
      'Fundamentals of Electric Circuits by Alexander & Sadiku',
      'Electric Circuits by Nilsson & Riedel'
    ]
  },

  // First Year - Semester 2 (Fall/Spring)
  {
    id: 'ece-d120',
    code: 'ECE D120',
    title: 'Introduction to Computing',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 1,
    semesterNumber: 2,
    flowType: 'D',
    prerequisites: [],
    description: 'Introduction to computational thinking and programming concepts. Covers programming fundamentals, data structures, algorithms, and software development practices using modern programming languages.',
    topics: [
      'Programming fundamentals',
      'Data types and structures',
      'Control flow and functions',
      'Object-oriented programming',
      'Algorithm design',
      'Software engineering principles'
    ],
    instructor: 'Prof. Lisa Wang',
    enrollment: 195,
    capacity: 210,
    rating: 4.4,
    difficulty: 3.2,
    category: 'Computer Engineering',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '2:00 PM - 2:50 PM',
      location: 'Computer Lab Building Room 150'
    },
    textbooks: [
      'Introduction to Programming with C++ by Liang',
      'Problem Solving with C++ by Savitch'
    ]
  },

  // Second Year - Semester 3 (Spring)
  {
    id: 'ece-c210',
    code: 'ECE C210',
    title: 'Circuit Analysis II',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 2,
    semesterNumber: 3,
    flowType: 'C',
    prerequisites: ['ECE C110', 'MATH 152'],
    description: 'Advanced circuit analysis techniques including Laplace transform methods, two-port networks, frequency response, Bode plots, resonance, and passive and active filter design.',
    topics: [
      'Laplace Transform Analysis',
      'Two-Port Networks',
      'Frequency Response',
      'Bode Plots',
      'Resonance and Q Factor',
      'Active and Passive Filters'
    ],
    instructor: 'Dr. Robert Martinez',
    enrollment: 165,
    capacity: 180,
    rating: 3.9,
    difficulty: 4.1,
    category: 'Core',
    lab: false,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '9:00 AM - 9:50 AM',
      location: 'ECE Building Room 302'
    },
    textbooks: [
      'Engineering Circuit Analysis by Hayt & Kemmerly',
      'Linear Circuit Analysis by DeCarlo & Lin'
    ]
  },

  // Second Year - Semester 3 (Fall/Spring)
  {
    id: 'ece-d220',
    code: 'ECE D220',
    title: 'Computer Systems & Programming',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 2,
    semesterNumber: 3,
    flowType: 'D',
    prerequisites: ['ECE D120'],
    description: 'Computer organization, assembly language programming, system-level programming, memory hierarchy, I/O systems, and introduction to operating systems concepts.',
    topics: [
      'Computer Architecture Basics',
      'Assembly Language Programming',
      'Memory Management',
      'I/O and Interrupts',
      'System Programming',
      'Operating Systems Concepts'
    ],
    instructor: 'Dr. James Liu',
    enrollment: 140,
    capacity: 160,
    rating: 4.0,
    difficulty: 3.8,
    category: 'Computer Engineering',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '1:00 PM - 2:15 PM',
      location: 'Computer Lab Building Room 220'
    },
    textbooks: [
      'Computer Systems: A Programmer\'s Perspective by Bryant & O\'Hallaron',
      'Computer Organization and Design by Patterson & Hennessy'
    ]
  },

  // Second Year - Semester 4 (Fall/Spring)
  {
    id: 'ece-e240',
    code: 'ECE E240',
    title: 'Electronic Circuits',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 2,
    semesterNumber: 4,
    flowType: 'E',
    prerequisites: ['ECE C110', 'PHYS 202'],
    description: 'Semiconductor devices and electronic circuits. Diodes, bipolar junction transistors, MOSFETs, small-signal analysis, amplifier circuits, operational amplifiers, and digital logic families.',
    topics: [
      'Semiconductor Physics',
      'Diode Circuits and Applications',
      'BJT and MOSFET Analysis',
      'Small-Signal Models',
      'Amplifier Design',
      'Operational Amplifiers',
      'Digital Logic Families'
    ],
    instructor: 'Prof. Emily Zhang',
    enrollment: 175,
    capacity: 190,
    rating: 4.3,
    difficulty: 3.9,
    category: 'Electronics',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday'],
      time: '10:00 AM - 11:15 AM',
      location: 'Electronics Lab Building Room 125'
    },
    textbooks: [
      'Microelectronic Circuits by Sedra & Smith',
      'Electronic Devices and Circuit Theory by Boylestad & Nashelsky'
    ]
  },

  // Third Year - Semester 5 (Fall)
  {
    id: 'ece-s310',
    code: 'ECE S310',
    title: 'Digital Signal Processing',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 3,
    semesterNumber: 5,
    flowType: 'S',
    prerequisites: ['ECE C210', 'MATH 254'],
    description: 'Discrete-time signals and systems, Z-transforms, discrete Fourier transforms, FIR and IIR filter design, digital filter implementation, and DSP applications.',
    topics: [
      'Discrete-Time Signals and Systems',
      'Z-Transform Analysis',
      'Discrete Fourier Transform',
      'FFT Algorithms',
      'Digital Filter Design',
      'FIR and IIR Filters',
      'DSP Implementation'
    ],
    instructor: 'Dr. Kevin Park',
    enrollment: 95,
    capacity: 110,
    rating: 4.1,
    difficulty: 4.2,
    category: 'Signal Processing',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '9:30 AM - 10:45 AM',
      location: 'DSP Lab Room 340'
    },
    textbooks: [
      'Digital Signal Processing by Proakis & Manolakis',
      'Discrete-Time Signal Processing by Oppenheim & Schafer'
    ]
  },

  // Third Year - Semester 6 (Spring)
  {
    id: 'ece-f330',
    code: 'ECE F330',
    title: 'Electromagnetic Fields',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 3,
    semesterNumber: 6,
    flowType: 'F',
    prerequisites: ['PHYS 202', 'MATH 254'],
    description: 'Vector analysis, electrostatics, magnetostatics, time-varying fields, Maxwell\'s equations, plane wave propagation, transmission lines, and electromagnetic radiation.',
    topics: [
      'Vector Calculus Review',
      'Electrostatic Fields',
      'Magnetostatic Fields',
      'Time-Varying Fields',
      'Maxwell\'s Equations',
      'Plane Wave Propagation',
      'Transmission Lines'
    ],
    instructor: 'Dr. Maria Rodriguez',
    enrollment: 85,
    capacity: 100,
    rating: 3.8,
    difficulty: 4.5,
    category: 'Fields and Waves',
    lab: false,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '11:00 AM - 11:50 AM',
      location: 'ECE Building Room 405'
    },
    textbooks: [
      'Engineering Electromagnetics by Hayt & Buck',
      'Elements of Electromagnetics by Sadiku'
    ]
  },

  // Third Year - Semester 5 (Fall)
  {
    id: 'ece-e340',
    code: 'ECE E340',
    title: 'Analog Integrated Circuits',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 3,
    semesterNumber: 5,
    flowType: 'E',
    prerequisites: ['ECE E240'],
    description: 'Advanced analog circuit design including differential amplifiers, current mirrors, operational amplifier design, frequency response, stability, and analog integrated circuit layout.',
    topics: [
      'Differential Amplifiers',
      'Current Mirrors and References',
      'Op-Amp Design and Analysis',
      'Frequency Response and Compensation',
      'Stability Analysis',
      'IC Layout Considerations'
    ],
    instructor: 'Prof. David Kim',
    enrollment: 75,
    capacity: 90,
    rating: 4.2,
    difficulty: 4.0,
    category: 'Electronics',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '2:00 PM - 3:15 PM',
      location: 'Analog IC Lab Room 235'
    },
    textbooks: [
      'Analysis and Design of Analog Integrated Circuits by Gray & Meyer',
      'Design of Analog CMOS Integrated Circuits by Razavi'
    ]
  },

  // Third Year - Semester 5/6 (Fall/Spring)
  {
    id: 'ece-d350',
    code: 'ECE D350',
    title: 'Digital Systems Design',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 3,
    semesterNumber: 5,
    flowType: 'D',
    prerequisites: ['ECE D120', 'ECE E240'],
    description: 'Advanced digital design including combinational and sequential logic design, finite state machines, computer arithmetic, memory systems, and introduction to VHDL/Verilog.',
    topics: [
      'Advanced Combinational Logic',
      'Sequential Logic Design',
      'Finite State Machines',
      'Computer Arithmetic',
      'Memory System Design',
      'HDL Programming (VHDL/Verilog)',
      'FPGA Implementation'
    ],
    instructor: 'Dr. Thomas Anderson',
    enrollment: 120,
    capacity: 135,
    rating: 4.0,
    difficulty: 3.7,
    category: 'Computer Engineering',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday'],
      time: '3:00 PM - 4:15 PM',
      location: 'Digital Design Lab Room 180'
    },
    textbooks: [
      'Digital Design and Computer Architecture by Harris & Harris',
      'Contemporary Logic Design by Katz & Borriello'
    ]
  },

  // Fourth Year - Semester 8 (Spring)
  {
    id: 'ece-c410',
    code: 'ECE C410',
    title: 'Control Systems',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 4,
    semesterNumber: 8,
    flowType: 'C',
    prerequisites: ['ECE C210', 'MATH 254'],
    description: 'Linear control systems analysis and design. Transfer functions, block diagrams, time response, stability analysis, root locus, frequency response methods, and PID control.',
    topics: [
      'System Modeling and Transfer Functions',
      'Block Diagrams and Signal Flow Graphs',
      'Time Response Analysis',
      'Stability Criteria',
      'Root Locus Method',
      'Frequency Response Design',
      'PID Controller Design'
    ],
    instructor: 'Dr. Jennifer Brown',
    enrollment: 90,
    capacity: 105,
    rating: 4.1,
    difficulty: 3.9,
    category: 'Control Systems',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '1:00 PM - 1:50 PM',
      location: 'Control Systems Lab Room 315'
    },
    textbooks: [
      'Modern Control Engineering by Ogata',
      'Control Systems Engineering by Nise'
    ]
  },

  // Fourth Year - Semester 7 (Fall)
  {
    id: 'ece-s420',
    code: 'ECE S420',
    title: 'Communication Systems',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 4,
    semesterNumber: 7,
    flowType: 'S',
    prerequisites: ['ECE S310'],
    description: 'Analog and digital communication systems. Amplitude and frequency modulation, digital modulation techniques, channel coding, multiple access methods, and wireless communication principles.',
    topics: [
      'Analog Modulation (AM, FM, PM)',
      'Digital Modulation (PSK, QAM, FSK)',
      'Channel Coding and Error Correction',
      'Multiple Access Techniques',
      'Wireless Channel Models',
      'Communication System Design'
    ],
    instructor: 'Prof. Steven Wilson',
    enrollment: 80,
    capacity: 95,
    rating: 4.3,
    difficulty: 4.1,
    category: 'Communications',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '10:00 AM - 11:15 AM',
      location: 'Communications Lab Room 425'
    },
    textbooks: [
      'Communication Systems by Haykin',
      'Digital Communications by Proakis & Salehi'
    ]
  },

  // Fourth Year - Semester 8 (Spring)
  {
    id: 'ece-d430',
    code: 'ECE D430',
    title: 'Computer Architecture',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 4,
    semesterNumber: 8,
    flowType: 'D',
    prerequisites: ['ECE D350'],
    description: 'Advanced computer architecture concepts including instruction set design, pipelining, memory hierarchy, cache design, superscalar processors, and parallel processing architectures.',
    topics: [
      'Instruction Set Architecture',
      'Processor Pipelining',
      'Memory Hierarchy Design',
      'Cache Memory Systems',
      'Superscalar Processors',
      'Parallel Processing',
      'Performance Analysis'
    ],
    instructor: 'Dr. Alex Chen',
    enrollment: 70,
    capacity: 85,
    rating: 4.0,
    difficulty: 4.2,
    category: 'Computer Engineering',
    lab: false,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '2:00 PM - 2:50 PM',
      location: 'ECE Building Room 450'
    },
    textbooks: [
      'Computer Architecture: A Quantitative Approach by Hennessy & Patterson',
      'Computer Organization and Architecture by Stallings'
    ]
  },

  // Fourth Year - Semester 7 (Fall)
  {
    id: 'ece-p440',
    code: 'ECE P440',
    title: 'Power Electronics',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 4,
    semesterNumber: 7,
    flowType: 'P',
    prerequisites: ['ECE E240'],
    description: 'Power semiconductor devices, DC-DC converters, AC-DC rectifiers, DC-AC inverters, AC-AC converters, power factor correction, and applications in renewable energy systems.',
    topics: [
      'Power Semiconductor Devices',
      'DC-DC Converter Topologies',
      'Rectifier Circuits',
      'Inverter Design',
      'Power Factor Correction',
      'Renewable Energy Applications',
      'Motor Drive Systems'
    ],
    instructor: 'Dr. Rebecca Taylor',
    enrollment: 65,
    capacity: 80,
    rating: 4.2,
    difficulty: 3.8,
    category: 'Power Systems',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '3:30 PM - 4:45 PM',
      location: 'Power Electronics Lab Room 275'
    },
    textbooks: [
      'Power Electronics: Circuits, Devices, and Applications by Rashid',
      'Power Electronics Handbook by Rashid'
    ]
  },

  // Graduate Courses - Semester 11+ (Spring)
  {
    id: 'ece-g510',
    code: 'ECE G510',
    title: 'Advanced Digital Signal Processing',
    credits: 3,
    semester: 'Spring',
    level: 'Graduate',
    year: 1,
    semesterNumber: 11,
    flowType: 'G',
    prerequisites: ['ECE S310', 'Graduate Standing'],
    description: 'Advanced topics in digital signal processing including multi-rate systems, adaptive filtering, spectral estimation, wavelets, and modern DSP architectures for real-time applications.',
    topics: [
      'Multi-rate Signal Processing',
      'Adaptive Filter Theory',
      'Spectral Estimation Methods',
      'Wavelet Transform Theory',
      'Time-Frequency Analysis',
      'Modern DSP Architectures'
    ],
    instructor: 'Dr. Patricia Lee',
    enrollment: 25,
    capacity: 30,
    rating: 4.4,
    difficulty: 4.6,
    category: 'Signal Processing',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday'],
      time: '4:00 PM - 5:15 PM',
      location: 'Graduate DSP Lab Room 520'
    },
    textbooks: [
      'Multirate Systems and Filter Banks by Vaidyanathan',
      'Adaptive Filter Theory by Haykin'
    ]
  },

  // Graduate Courses - Semester 11+ (Fall)
  {
    id: 'ece-g520',
    code: 'ECE G520',
    title: 'Machine Learning for Engineers',
    credits: 3,
    semester: 'Fall',
    level: 'Graduate',
    year: 1,
    semesterNumber: 11,
    flowType: 'G',
    prerequisites: ['ECE S310', 'MATH 415', 'Graduate Standing'],
    description: 'Machine learning algorithms and applications in engineering. Supervised and unsupervised learning, neural networks, deep learning, reinforcement learning, and applications in signal processing and control.',
    topics: [
      'Supervised Learning Algorithms',
      'Unsupervised Learning Methods',
      'Neural Networks and Deep Learning',
      'Reinforcement Learning',
      'Feature Selection and Dimensionality Reduction',
      'ML Applications in Engineering'
    ],
    instructor: 'Prof. Andrew Zhang',
    enrollment: 35,
    capacity: 40,
    rating: 4.5,
    difficulty: 4.3,
    category: 'Machine Learning',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '5:30 PM - 6:45 PM',
      location: 'ML Research Lab Room 485'
    },
    textbooks: [
      'Pattern Recognition and Machine Learning by Bishop',
      'The Elements of Statistical Learning by Hastie, Tibshirani & Friedman'
    ]
  },

  // Graduate Courses - Semester 12+ (Spring)
  {
    id: 'ece-g530',
    code: 'ECE G530',
    title: 'Wireless Communication Systems',
    credits: 3,
    semester: 'Spring',
    level: 'Graduate',
    year: 1,
    semesterNumber: 12,
    flowType: 'G',
    prerequisites: ['ECE S420', 'Graduate Standing'],
    description: 'Advanced wireless communication systems including MIMO systems, OFDM, channel coding, multiple access techniques, cellular systems, and 5G/6G technologies.',
    topics: [
      'MIMO System Design',
      'OFDM and Multi-carrier Modulation',
      'Advanced Channel Coding',
      'Cellular Network Architecture',
      '5G/6G Technologies',
      'Massive MIMO and Beamforming'
    ],
    instructor: 'Dr. Michelle Garcia',
    enrollment: 28,
    capacity: 35,
    rating: 4.3,
    difficulty: 4.4,
    category: 'Communications',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '3:00 PM - 3:50 PM',
      location: 'Wireless Research Lab Room 530'
    },
    textbooks: [
      'Wireless Communications by Goldsmith',
      'MIMO-OFDM Wireless Communications with MATLAB by Cho'
    ]
  }
]

// Utility functions for course filtering and searching
export const getCoursesByCategory = (category: string): Course[] => {
  return eceCoursesDatabase.filter(course => course.category === category)
}

export const getCoursesByLevel = (level: 'Undergraduate' | 'Graduate'): Course[] => {
  return eceCoursesDatabase.filter(course => course.level === level)
}

export const getCoursesByFlowType = (flowType: string): Course[] => {
  return eceCoursesDatabase.filter(course => course.flowType === flowType)
}

export const getCoursesBySemester = (semesterNumber: number): Course[] => {
  return eceCoursesDatabase.filter(course => course.semesterNumber === semesterNumber)
}

export const searchCourses = (query: string): Course[] => {
  const searchTerm = query.toLowerCase()
  return eceCoursesDatabase.filter(course => 
    course.title.toLowerCase().includes(searchTerm) ||
    course.description.toLowerCase().includes(searchTerm) ||
    course.topics.some(topic => topic.toLowerCase().includes(searchTerm)) ||
    course.code.toLowerCase().includes(searchTerm)
  )
}

export const getCoursesRequiredAsSemester = (semester: number): Course[] => {
  return eceCoursesDatabase.filter(course => course.semesterNumber === semester)
}

// Extract unique categories from the course database
export const courseCategories = Array.from(
  new Set(eceCoursesDatabase.map(course => course.category))
).sort()

// Extract unique flow types for filtering
export const flowTypes = Array.from(
  new Set(eceCoursesDatabase.map(course => course.flowType))
).sort()

// Course flow type descriptions
export const flowTypeDescriptions = {
  'C': 'Core - Required for all ECE students',
  'E': 'Electronics and Circuits',
  'S': 'Signal Processing and Communications',
  'D': 'Digital Systems and Computer Engineering', 
  'P': 'Power Systems',
  'F': 'Fields and Waves',
  'L': 'Laboratory courses',
  'M': 'Mathematics and Theory',
  'G': 'Graduate level courses'
}

export default eceCoursesDatabase