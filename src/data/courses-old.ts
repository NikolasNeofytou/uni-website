// Real ECE (Electrical and Computer Engineering) Course Database
// Based on standard ECE curriculum from top universities

export interface Course {
  id: string
  code: string
  title: string
  credits: number
  semester: 'Fall' | 'Spring' | 'Summer' | 'Fall/Spring'
  level: 'Undergraduate' | 'Graduate'
  year: number
  semesterNumber: number // 1-10 for undergraduate, 11+ for graduate
  flowType: 'C' | 'H' | 'Y' | 'L' | 'D' | 'T' | 'S' | 'Z' | 'E' | 'O' | 'I' | 'F' | 'M' | 'G' // Course flow designation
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

export const eceCoursesDatabase: Course[] = [
  // First Year Courses
  {
    id: 'ece-101',
    code: 'ECE 101',
    title: 'Introduction to Electrical and Computer Engineering',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 1,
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
  {
    id: 'ece-110',
    code: 'ECE 110',
    title: 'Circuit Analysis I',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 1,
    prerequisites: ['MATH 151', 'PHYS 201'],
    description: 'Fundamental principles of linear circuit analysis. Kirchhoff\'s laws, nodal and mesh analysis, network theorems, first and second-order transient analysis, sinusoidal steady-state analysis, AC power, and three-phase circuits.',
    topics: [
      'Ohm\'s Law and Kirchhoff\'s Laws',
      'Node voltage and mesh current methods',
      'Thevenin and Norton equivalent circuits',
      'Capacitors and inductors',
      'First and second-order circuits',
      'Sinusoidal steady-state analysis',
      'Phasor analysis',
      'AC power calculations'
    ],
    instructor: 'Dr. Michael Chen',
    enrollment: 165,
    capacity: 180,
    rating: 4.0,
    difficulty: 3.5,
    category: 'Core',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '9:00 AM - 9:50 AM',
      location: 'ECE Building Room 201'
    },
    textbooks: [
      'Fundamentals of Electric Circuits by Alexander & Sadiku',
      'Electric Circuits by Nilsson & Riedel'
    ]
  },
  {
    id: 'ece-120',
    code: 'ECE 120',
    title: 'Introduction to Computing',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 1,
    prerequisites: [],
    description: 'Introduction to programming and computing systems. Problem-solving using high-level programming language, basic data structures, and algorithm development. Introduction to computer systems and digital logic.',
    topics: [
      'Programming fundamentals in C/C++',
      'Variables, control structures, functions',
      'Arrays and pointers',
      'Basic data structures',
      'Algorithm analysis',
      'Number systems and digital logic',
      'Computer architecture basics'
    ],
    instructor: 'Dr. Lisa Wang',
    enrollment: 175,
    capacity: 200,
    rating: 4.3,
    difficulty: 3.2,
    category: 'Core',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '2:00 PM - 3:20 PM',
      location: 'Computer Lab A'
    },
    textbooks: [
      'C Programming: A Modern Approach by King',
      'Computer Systems: A Programmer\'s Perspective by Bryant & O\'Hallaron'
    ]
  },

  // Second Year Courses
  {
    id: 'ece-210',
    code: 'ECE 210',
    title: 'Circuit Analysis II',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 2,
    prerequisites: ['ECE 110', 'MATH 285'],
    description: 'Advanced circuit analysis techniques including Laplace transform methods, frequency response, Bode plots, two-port networks, and introduction to filter design.',
    topics: [
      'Laplace transform in circuit analysis',
      'Transfer functions and frequency response',
      'Bode magnitude and phase plots',
      'Two-port network parameters',
      'Filter design fundamentals',
      'Operational amplifier circuits'
    ],
    instructor: 'Dr. Robert Martinez',
    enrollment: 145,
    capacity: 160,
    rating: 3.9,
    difficulty: 3.8,
    category: 'Core',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '11:00 AM - 11:50 AM',
      location: 'ECE Building Room 202'
    },
    textbooks: [
      'Electric Circuits by Nilsson & Riedel',
      'Linear Circuit Analysis by DeCarlo & Lin'
    ]
  },
  {
    id: 'ece-220',
    code: 'ECE 220',
    title: 'Computer Systems & Programming',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 2,
    prerequisites: ['ECE 120'],
    description: 'Computer systems programming in C and assembly language. Memory management, system calls, debugging, and performance optimization. Introduction to computer architecture and assembly language programming.',
    topics: [
      'Advanced C programming',
      'Memory management and pointers',
      'Assembly language programming',
      'System calls and I/O',
      'Debugging and profiling tools',
      'Computer architecture principles',
      'Performance optimization'
    ],
    instructor: 'Dr. Jennifer Liu',
    enrollment: 155,
    capacity: 180,
    rating: 4.1,
    difficulty: 3.6,
    category: 'Core',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '3:30 PM - 4:50 PM',
      location: 'Computer Lab B'
    },
    textbooks: [
      'Computer Systems: A Programmer\'s Perspective by Bryant & O\'Hallaron',
      'The C Programming Language by Kernighan & Ritchie'
    ]
  },
  {
    id: 'ece-240',
    code: 'ECE 240',
    title: 'Electronic Circuits',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 2,
    prerequisites: ['ECE 110', 'PHYS 202'],
    description: 'Analysis and design of electronic circuits using diodes, bipolar junction transistors, and MOSFETs. Small-signal analysis, frequency response, and basic amplifier design.',
    topics: [
      'Semiconductor physics and diodes',
      'Bipolar junction transistors (BJTs)',
      'MOSFET operation and characteristics',
      'Small-signal equivalent circuits',
      'Single-stage amplifiers',
      'Frequency response analysis',
      'Biasing circuits'
    ],
    instructor: 'Dr. David Kim',
    enrollment: 135,
    capacity: 150,
    rating: 4.0,
    difficulty: 4.1,
    category: 'Electronics',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '1:00 PM - 1:50 PM',
      location: 'Electronics Lab 1'
    },
    textbooks: [
      'Microelectronic Circuits by Sedra & Smith',
      'Electronic Devices and Circuit Theory by Boylestad & Nashelsky'
    ]
  },

  // Third Year Courses
  {
    id: 'ece-310',
    code: 'ECE 310',
    title: 'Digital Signal Processing',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 3,
    prerequisites: ['ECE 210', 'MATH 285'],
    description: 'Discrete-time signals and systems, z-transforms, digital filter design, DFT and FFT algorithms, and applications in communications and multimedia processing.',
    topics: [
      'Discrete-time signals and systems',
      'Z-transform and system analysis',
      'Digital filter design (FIR/IIR)',
      'Discrete Fourier Transform (DFT)',
      'Fast Fourier Transform (FFT)',
      'Sampling and quantization',
      'Digital filter implementation'
    ],
    instructor: 'Dr. Amanda Rodriguez',
    enrollment: 85,
    capacity: 100,
    rating: 4.2,
    difficulty: 3.9,
    category: 'Signal Processing',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '9:30 AM - 10:50 AM',
      location: 'DSP Lab'
    },
    textbooks: [
      'Digital Signal Processing: Principles, Algorithms, and Applications by Proakis & Manolakis',
      'Discrete-Time Signal Processing by Oppenheim & Schafer'
    ]
  },
  {
    id: 'ece-330',
    code: 'ECE 330',
    title: 'Electromagnetic Fields',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 3,
    prerequisites: ['PHYS 202', 'MATH 285'],
    description: 'Vector analysis, electrostatics, magnetostatics, Maxwell\'s equations, electromagnetic waves, and transmission lines. Applications to antennas and microwave engineering.',
    topics: [
      'Vector calculus and coordinate systems',
      'Electrostatic fields and potential',
      'Magnetic fields and forces',
      'Maxwell\'s equations',
      'Electromagnetic wave propagation',
      'Transmission lines',
      'Antenna fundamentals'
    ],
    instructor: 'Dr. Thomas Anderson',
    enrollment: 75,
    capacity: 90,
    rating: 3.7,
    difficulty: 4.3,
    category: 'Electromagnetics',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '2:00 PM - 2:50 PM',
      location: 'ECE Building Room 301'
    },
    textbooks: [
      'Engineering Electromagnetics by Hayt & Buck',
      'Elements of Electromagnetics by Sadiku'
    ]
  },
  {
    id: 'ece-340',
    code: 'ECE 340',
    title: 'Analog Integrated Circuits',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 3,
    prerequisites: ['ECE 240'],
    description: 'Design and analysis of analog integrated circuits including operational amplifiers, current mirrors, differential pairs, and voltage regulators using CMOS and bipolar technologies.',
    topics: [
      'IC fabrication and device modeling',
      'Current mirrors and active loads',
      'Differential amplifiers',
      'Operational amplifier design',
      'Frequency compensation',
      'Voltage and current references',
      'Power management circuits'
    ],
    instructor: 'Dr. Emily Chang',
    enrollment: 65,
    capacity: 80,
    rating: 4.3,
    difficulty: 4.2,
    category: 'Electronics',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '11:00 AM - 12:20 PM',
      location: 'Analog IC Lab'
    },
    textbooks: [
      'Analysis and Design of Analog Integrated Circuits by Gray et al.',
      'CMOS Analog Circuit Design by Allen & Holberg'
    ]
  },
  {
    id: 'ece-350',
    code: 'ECE 350',
    title: 'Digital Systems Design',
    credits: 4,
    semester: 'Fall/Spring',
    level: 'Undergraduate',
    year: 3,
    prerequisites: ['ECE 220'],
    description: 'Design of digital systems using HDL languages. Combinational and sequential logic design, finite state machines, and implementation using FPGAs and ASICs.',
    topics: [
      'Combinational logic design',
      'Sequential logic and state machines',
      'Hardware Description Languages (Verilog/VHDL)',
      'FPGA architecture and programming',
      'Timing analysis and constraints',
      'Memory systems design',
      'Digital system testing and verification'
    ],
    instructor: 'Dr. Mark Thompson',
    enrollment: 95,
    capacity: 120,
    rating: 4.1,
    difficulty: 3.7,
    category: 'Digital Systems',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '3:00 PM - 3:50 PM',
      location: 'Digital Design Lab'
    },
    textbooks: [
      'Digital Design: Principles and Practices by Wakerly',
      'HDL Chip Design by Smith'
    ]
  },

  // Fourth Year Courses
  {
    id: 'ece-410',
    code: 'ECE 410',
    title: 'Control Systems',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 4,
    prerequisites: ['ECE 210', 'MATH 285'],
    description: 'Analysis and design of feedback control systems. Root locus, frequency response methods, state-space analysis, and digital control systems.',
    topics: [
      'Mathematical modeling of dynamic systems',
      'Transfer functions and block diagrams',
      'Stability analysis and Routh criterion',
      'Root locus design',
      'Frequency response and Bode plots',
      'PID controller design',
      'State-space methods',
      'Digital control systems'
    ],
    instructor: 'Dr. Rachel Green',
    enrollment: 70,
    capacity: 85,
    rating: 4.0,
    difficulty: 3.8,
    category: 'Control Systems',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '1:00 PM - 2:20 PM',
      location: 'Control Systems Lab'
    },
    textbooks: [
      'Modern Control Engineering by Ogata',
      'Control Systems Engineering by Nise'
    ]
  },
  {
    id: 'ece-420',
    code: 'ECE 420',
    title: 'Communication Systems',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 4,
    prerequisites: ['ECE 310'],
    description: 'Principles of analog and digital communications including modulation techniques, channel coding, and wireless communication systems.',
    topics: [
      'Amplitude and frequency modulation',
      'Digital modulation (PSK, QAM, FSK)',
      'Channel coding and error correction',
      'Multiple access techniques',
      'Wireless channel modeling',
      'OFDM and spread spectrum',
      'Communication system performance'
    ],
    instructor: 'Dr. Kevin Lee',
    enrollment: 80,
    capacity: 95,
    rating: 4.2,
    difficulty: 4.0,
    category: 'Communications',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '10:00 AM - 10:50 AM',
      location: 'Communications Lab'
    },
    textbooks: [
      'Contemporary Communication Systems Using MATLAB by Proakis & Salehi',
      'Communication Systems by Haykin'
    ]
  },
  {
    id: 'ece-430',
    code: 'ECE 430',
    title: 'Computer Architecture',
    credits: 3,
    semester: 'Spring',
    level: 'Undergraduate',
    year: 4,
    prerequisites: ['ECE 350'],
    description: 'Design principles of modern computer architectures including pipelining, memory hierarchy, parallel processing, and performance evaluation.',
    topics: [
      'Instruction set architecture',
      'Pipelining and hazards',
      'Cache memory and virtual memory',
      'Branch prediction',
      'Superscalar and VLIW processors',
      'Parallel processing architectures',
      'Performance analysis and optimization'
    ],
    instructor: 'Dr. Steven Park',
    enrollment: 85,
    capacity: 100,
    rating: 4.1,
    difficulty: 3.9,
    category: 'Computer Systems',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '2:30 PM - 3:50 PM',
      location: 'Computer Architecture Lab'
    },
    textbooks: [
      'Computer Architecture: A Quantitative Approach by Hennessy & Patterson',
      'Computer Organization and Design by Patterson & Hennessy'
    ]
  },
  {
    id: 'ece-440',
    code: 'ECE 440',
    title: 'Power Electronics',
    credits: 3,
    semester: 'Fall',
    level: 'Undergraduate',
    year: 4,
    prerequisites: ['ECE 240'],
    description: 'Analysis and design of power electronic circuits including DC-DC converters, inverters, and motor drives. Applications in renewable energy systems.',
    topics: [
      'Power semiconductor devices',
      'DC-DC converter topologies',
      'PWM techniques and control',
      'AC-DC and DC-AC converters',
      'Three-phase power conversion',
      'Motor drives and control',
      'Renewable energy applications'
    ],
    instructor: 'Dr. Maria Gonzalez',
    enrollment: 55,
    capacity: 70,
    rating: 4.3,
    difficulty: 4.1,
    category: 'Power Systems',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      time: '1:00 PM - 1:50 PM',
      location: 'Power Electronics Lab'
    },
    textbooks: [
      'Power Electronics: Circuits, Devices, and Applications by Rashid',
      'Fundamentals of Power Electronics by Erickson & Maksimovic'
    ]
  },

  // Graduate Courses
  {
    id: 'ece-510',
    code: 'ECE 510',
    title: 'Advanced Digital Signal Processing',
    credits: 3,
    semester: 'Spring',
    level: 'Graduate',
    year: 1,
    prerequisites: ['ECE 310'],
    description: 'Advanced topics in digital signal processing including adaptive filtering, multirate systems, wavelets, and spectral estimation.',
    topics: [
      'Adaptive filtering algorithms',
      'Multirate signal processing',
      'Wavelet transforms',
      'Spectral estimation methods',
      'Array signal processing',
      'Time-frequency analysis',
      'Machine learning for signal processing'
    ],
    instructor: 'Dr. James Wilson',
    enrollment: 25,
    capacity: 30,
    rating: 4.4,
    difficulty: 4.5,
    category: 'Signal Processing',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '4:00 PM - 5:20 PM',
      location: 'Advanced DSP Lab'
    },
    textbooks: [
      'Adaptive Filter Theory by Haykin',
      'Multirate Digital Signal Processing by Crochiere & Rabiner'
    ]
  },
  {
    id: 'ece-520',
    code: 'ECE 520',
    title: 'Machine Learning for Engineers',
    credits: 3,
    semester: 'Fall',
    level: 'Graduate',
    year: 1,
    prerequisites: ['ECE 310', 'MATH 415'],
    description: 'Machine learning algorithms and their applications in engineering. Supervised and unsupervised learning, neural networks, and deep learning.',
    topics: [
      'Linear regression and classification',
      'Support vector machines',
      'Neural networks and backpropagation',
      'Convolutional neural networks',
      'Recurrent neural networks',
      'Unsupervised learning and clustering',
      'Reinforcement learning basics'
    ],
    instructor: 'Dr. Anna Patel',
    enrollment: 35,
    capacity: 40,
    rating: 4.5,
    difficulty: 4.2,
    category: 'Machine Learning',
    lab: true,
    schedule: {
      days: ['Monday', 'Wednesday'],
      time: '5:30 PM - 6:50 PM',
      location: 'ML/AI Lab'
    },
    textbooks: [
      'Pattern Recognition and Machine Learning by Bishop',
      'Deep Learning by Goodfellow, Bengio, and Courville'
    ]
  },
  {
    id: 'ece-530',
    code: 'ECE 530',
    title: 'Wireless Communication Systems',
    credits: 3,
    semester: 'Spring',
    level: 'Graduate',
    year: 1,
    prerequisites: ['ECE 420'],
    description: 'Advanced wireless communication systems including MIMO, OFDM, cellular networks, and 5G technologies.',
    topics: [
      'Wireless channel characterization',
      'MIMO systems and space-time coding',
      'OFDM and multicarrier systems',
      'Cellular network architectures',
      '5G and beyond technologies',
      'Massive MIMO systems',
      'Millimeter wave communications'
    ],
    instructor: 'Dr. Michael Zhang',
    enrollment: 28,
    capacity: 35,
    rating: 4.3,
    difficulty: 4.4,
    category: 'Communications',
    lab: true,
    schedule: {
      days: ['Tuesday', 'Thursday'],
      time: '7:00 PM - 8:20 PM',
      location: 'Wireless Communications Lab'
    },
    textbooks: [
      'Wireless Communications by Molisch',
      'Fundamentals of Wireless Communication by Tse & Viswanath'
    ]
  }
]

// Course categories for filtering and organization
export const courseCategories = [
  'Core',
  'Electronics',
  'Signal Processing',
  'Communications',
  'Computer Systems',
  'Digital Systems',
  'Control Systems',
  'Power Systems',
  'Electromagnetics',
  'Machine Learning'
]

// Semester options
export const semesters = ['Fall', 'Spring', 'Summer', 'Fall/Spring']

// Academic levels
export const academicLevels = ['Undergraduate', 'Graduate']

// Helper functions for course data
export const getCoursesByLevel = (level: 'Undergraduate' | 'Graduate') => {
  return eceCoursesDatabase.filter(course => course.level === level)
}

export const getCoursesByCategory = (category: string) => {
  return eceCoursesDatabase.filter(course => course.category === category)
}

export const getCoursesByYear = (year: number) => {
  return eceCoursesDatabase.filter(course => course.year === year)
}

export const getCourseById = (id: string) => {
  return eceCoursesDatabase.find(course => course.id === id)
}

export const searchCourses = (query: string) => {
  const lowercaseQuery = query.toLowerCase()
  return eceCoursesDatabase.filter(course => 
    course.title.toLowerCase().includes(lowercaseQuery) ||
    course.code.toLowerCase().includes(lowercaseQuery) ||
    course.description.toLowerCase().includes(lowercaseQuery) ||
    course.topics.some(topic => topic.toLowerCase().includes(lowercaseQuery))
  )
}