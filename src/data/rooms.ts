import { Equipment, AccessibilityFeature, Building, Room, RoomType } from '@/types/room';

// Sample Equipment Data
export const equipmentList: Equipment[] = [
  {
    id: 'proj-1',
    name: 'Digital Projector',
    type: 'projection',
    description: 'HD digital projector with HDMI/VGA connectivity'
  },
  {
    id: 'proj-2',
    name: 'Interactive Whiteboard',
    type: 'projection',
    description: 'Smart interactive whiteboard with touch capability'
  },
  {
    id: 'audio-1',
    name: 'Audio System',
    type: 'audio',
    description: 'Professional audio system with microphone support'
  },
  {
    id: 'audio-2',
    name: 'Wireless Microphones',
    type: 'audio',
    description: 'Wireless lapel and handheld microphones'
  },
  {
    id: 'comp-1',
    name: 'Computer Workstations',
    type: 'computing',
    description: 'Desktop computers for student use with latest software'
  },
  {
    id: 'comp-2',
    name: 'High-Performance Computing Cluster',
    type: 'computing',
    description: 'Parallel computing resources for advanced simulations'
  },
  {
    id: 'lab-1',
    name: 'Electronics Lab Equipment',
    type: 'lab',
    description: 'Oscilloscopes, function generators, and measurement tools'
  },
  {
    id: 'lab-2',
    name: 'Power Systems Lab Equipment',
    type: 'lab',
    description: 'Motor drives, power supplies, and electrical measurement instruments'
  },
  {
    id: 'lab-3',
    name: 'Communications Lab Equipment',
    type: 'lab',
    description: 'Signal analyzers, spectrum analyzers, and RF test equipment'
  },
  {
    id: 'lab-4',
    name: 'Robotics Equipment',
    type: 'lab',
    description: 'Robotic arms, sensors, and control systems'
  }
];

// Sample Accessibility Features
export const accessibilityFeatures: AccessibilityFeature[] = [
  {
    id: 'wheelchair',
    name: 'Wheelchair Accessible',
    description: 'Fully accessible entrance and interior space'
  },
  {
    id: 'elevator',
    name: 'Elevator Access',
    description: 'Accessible via elevator'
  },
  {
    id: 'hearing-loop',
    name: 'Hearing Loop System',
    description: 'Inductive loop system for hearing aid users'
  },
  {
    id: 'braille',
    name: 'Braille Signage',
    description: 'Room numbers and information available in Braille'
  },
  {
    id: 'adjustable-desk',
    name: 'Adjustable Desks',
    description: 'Height-adjustable desks for wheelchair users'
  }
];

// ECE NTUA Buildings
export const buildings: Building[] = [
  {
    id: 'main',
    name: 'Main ECE Building',
    abbreviation: 'MAIN',
    address: 'Iroon Polytechniou 9, Zografou 15773',
    floors: 5,
    coordinates: { lat: 37.9755, lng: 23.7348 },
    description: 'Main building housing lecture halls, administrative offices, and faculty offices',
    entrances: [
      {
        id: 'main-entrance',
        name: 'Main Entrance',
        type: 'main',
        description: 'Primary entrance with reception desk and security'
      },
      {
        id: 'accessible-entrance',
        name: 'Accessible Entrance',
        type: 'accessible',
        description: 'Wheelchair accessible entrance with ramp'
      }
    ]
  },
  {
    id: 'lab',
    name: 'Laboratory Building',
    abbreviation: 'LAB',
    address: 'Iroon Polytechniou 9, Zografou 15773',
    floors: 4,
    coordinates: { lat: 37.9750, lng: 23.7350 },
    description: 'Specialized laboratory facilities for hands-on engineering education',
    entrances: [
      {
        id: 'lab-entrance',
        name: 'Laboratory Entrance',
        type: 'main',
        description: 'Secure entrance for laboratory access with ID card reader'
      },
      {
        id: 'lab-emergency',
        name: 'Emergency Exit',
        type: 'emergency',
        description: 'Emergency exit with direct outdoor access'
      }
    ]
  },
  {
    id: 'library',
    name: 'ECE Library & Research Center',
    abbreviation: 'LIB',
    address: 'Iroon Polytechniou 9, Zografou 15773',
    floors: 3,
    coordinates: { lat: 37.9760, lng: 23.7345 },
    description: 'Academic library with study spaces, computer facilities, and research resources',
    entrances: [
      {
        id: 'library-entrance',
        name: 'Library Main Entrance',
        type: 'main',
        description: 'Main library entrance with security desk and access control'
      }
    ]
  },
  {
    id: 'research',
    name: 'Advanced Research Center',
    abbreviation: 'ARC',
    address: 'Iroon Polytechniou 9, Zografou 15773',
    floors: 6,
    coordinates: { lat: 37.9745, lng: 23.7355 },
    description: 'State-of-the-art research facilities for graduate students and faculty',
    entrances: [
      {
        id: 'research-entrance',
        name: 'Research Center Entrance',
        type: 'main',
        description: 'Secure research facility entrance with biometric access'
      }
    ]
  }
];

// Sample Room Data for ECE NTUA
export const rooms: Room[] = [
  // Main Building - Ground Floor (0)
  {
    id: 'main-lh-001',
    number: 'LH-001',
    building: buildings[0],
    floor: 0,
    name: 'Amphitheater Dimitrios N. Chorafas',
    type: 'lecture_hall',
    capacity: 300,
    equipment: [equipmentList[0], equipmentList[2], equipmentList[3]],
    accessibility: [accessibilityFeatures[0], accessibilityFeatures[2], accessibilityFeatures[3]],
    coordinates: { x: 50, y: 30 },
    description: 'Main amphitheater for large lectures, ceremonies, and major presentations',
    image: '/images/rooms/lh-001.jpg',
    responsiblePerson: {
      name: 'Maria Papadopoulos',
      email: 'm.papadopoulos@ece.ntua.gr',
      phone: '+30 210 772 2000'
    }
  },
  {
    id: 'main-lh-002',
    number: 'LH-002',
    building: buildings[0],
    floor: 0,
    name: 'Amphitheater Ioannis Stassinopoulos',
    type: 'lecture_hall',
    capacity: 200,
    equipment: [equipmentList[0], equipmentList[2]],
    accessibility: [accessibilityFeatures[0], accessibilityFeatures[2]],
    coordinates: { x: 70, y: 30 },
    description: 'Secondary amphitheater for core courses and departmental events'
  },
  {
    id: 'main-admin-001',
    number: 'ADM-001',
    building: buildings[0],
    floor: 0,
    name: 'Dean\'s Office',
    type: 'administrative',
    capacity: 10,
    equipment: [],
    accessibility: [accessibilityFeatures[0]],
    coordinates: { x: 20, y: 60 },
    description: 'Dean\'s office and administrative reception area',
    responsiblePerson: {
      name: 'Prof. Andreas Katsaggelos',
      email: 'dean@ece.ntua.gr',
      phone: '+30 210 772 2001'
    }
  },

  // Main Building - First Floor (1)
  {
    id: 'main-cr-101',
    number: 'CR-101',
    building: buildings[0],
    floor: 1,
    name: 'Digital Systems Classroom',
    type: 'classroom',
    capacity: 60,
    equipment: [equipmentList[0], equipmentList[4]],
    accessibility: [accessibilityFeatures[1], accessibilityFeatures[4]],
    coordinates: { x: 25, y: 45 },
    description: 'Classroom equipped for digital systems and logic design courses with computer workstations'
  },
  {
    id: 'main-cr-102',
    number: 'CR-102',
    building: buildings[0],
    floor: 1,
    name: 'Circuit Analysis Classroom',
    type: 'classroom',
    capacity: 50,
    equipment: [equipmentList[0], equipmentList[1]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 45, y: 45 },
    description: 'Interactive classroom for circuit analysis with smart whiteboard'
  },
  {
    id: 'main-cr-103',
    number: 'CR-103',
    building: buildings[0],
    floor: 1,
    name: 'Mathematics & Physics Classroom',
    type: 'classroom',
    capacity: 70,
    equipment: [equipmentList[0], equipmentList[2]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 65, y: 45 },
    description: 'Large classroom for foundational mathematics and physics courses'
  },

  // Main Building - Second Floor (2)
  {
    id: 'main-sr-201',
    number: 'SR-201',
    building: buildings[0],
    floor: 2,
    name: 'Advanced Topics Seminar Room',
    type: 'seminar_room',
    capacity: 25,
    equipment: [equipmentList[0], equipmentList[1]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 30, y: 20 },
    description: 'Intimate seminar room for graduate courses and research presentations'
  },
  {
    id: 'main-sr-202',
    number: 'SR-202',
    building: buildings[0],
    floor: 2,
    name: 'Faculty Meeting Room',
    type: 'meeting_room',
    capacity: 20,
    equipment: [equipmentList[0], equipmentList[2]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 50, y: 20 },
    description: 'Conference room for faculty meetings and committee sessions'
  },

  // Main Building - Third Floor (3) - Faculty Offices
  {
    id: 'main-of-301',
    number: 'OF-301',
    building: buildings[0],
    floor: 3,
    name: 'Prof. Nikolaos Dimitriou Office',
    type: 'office',
    capacity: 4,
    equipment: [],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 15, y: 60 },
    description: 'Faculty office - Computer Systems & Architecture',
    responsiblePerson: {
      name: 'Prof. Nikolaos Dimitriou',
      email: 'n.dimitriou@ece.ntua.gr',
      phone: '+30 210 772 2301'
    }
  },
  {
    id: 'main-of-302',
    number: 'OF-302',
    building: buildings[0],
    floor: 3,
    name: 'Prof. Maria Stavrakaki Office',
    type: 'office',
    capacity: 4,
    equipment: [],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 35, y: 60 },
    description: 'Faculty office - Communications & Signal Processing',
    responsiblePerson: {
      name: 'Prof. Maria Stavrakaki',
      email: 'm.stavrakaki@ece.ntua.gr',
      phone: '+30 210 772 2302'
    }
  },
  {
    id: 'main-of-303',
    number: 'OF-303',
    building: buildings[0],
    floor: 3,
    name: 'Prof. Dimitrios Soudris Office',
    type: 'office',
    capacity: 4,
    equipment: [],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 55, y: 60 },
    description: 'Faculty office - VLSI Design & Embedded Systems',
    responsiblePerson: {
      name: 'Prof. Dimitrios Soudris',
      email: 'd.soudris@ece.ntua.gr',
      phone: '+30 210 772 2303'
    }
  },

  // Laboratory Building - Ground Floor (0)
  {
    id: 'lab-el-001',
    number: 'EL-001',
    building: buildings[1],
    floor: 0,
    name: 'Electronics Fundamentals Lab',
    type: 'lab',
    capacity: 30,
    equipment: [equipmentList[6]],
    accessibility: [accessibilityFeatures[0], accessibilityFeatures[4]],
    coordinates: { x: 40, y: 25 },
    description: 'Basic electronics laboratory with oscilloscopes, function generators, and measurement tools',
    responsiblePerson: {
      name: 'Dr. Eleni Stavrou',
      email: 'e.stavrou@ece.ntua.gr',
      phone: '+30 210 772 3001'
    }
  },
  {
    id: 'lab-el-002',
    number: 'EL-002',
    building: buildings[1],
    floor: 0,
    name: 'Analog Circuit Design Lab',
    type: 'lab',
    capacity: 25,
    equipment: [equipmentList[6]],
    accessibility: [accessibilityFeatures[0]],
    coordinates: { x: 60, y: 25 },
    description: 'Advanced analog electronics lab with precision measurement equipment'
  },

  // Laboratory Building - First Floor (1)
  {
    id: 'lab-cs-101',
    number: 'CS-101',
    building: buildings[1],
    floor: 1,
    name: 'Computer Programming Lab',
    type: 'lab',
    capacity: 40,
    equipment: [equipmentList[4]],
    accessibility: [accessibilityFeatures[0], accessibilityFeatures[1], accessibilityFeatures[4]],
    coordinates: { x: 30, y: 40 },
    description: 'Computer laboratory for programming courses with latest development software'
  },
  {
    id: 'lab-cs-102',
    number: 'CS-102',
    building: buildings[1],
    floor: 1,
    name: 'High-Performance Computing Lab',
    type: 'lab',
    capacity: 20,
    equipment: [equipmentList[5]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 60, y: 40 },
    description: 'Advanced computing lab with parallel processing and GPU acceleration capabilities'
  },

  // Laboratory Building - Second Floor (2)
  {
    id: 'lab-comm-201',
    number: 'COMM-201',
    building: buildings[1],
    floor: 2,
    name: 'Communications & Signal Processing Lab',
    type: 'lab',
    capacity: 25,
    equipment: [equipmentList[8]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 30, y: 55 },
    description: 'Advanced laboratory for telecommunications and DSP experiments with RF test equipment'
  },
  {
    id: 'lab-power-201',
    number: 'PWR-201',
    building: buildings[1],
    floor: 2,
    name: 'Power Systems Laboratory',
    type: 'lab',
    capacity: 20,
    equipment: [equipmentList[7]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 55, y: 55 },
    description: 'High-voltage power systems lab with motor drives and electrical measurement instruments'
  },

  // Laboratory Building - Third Floor (3)
  {
    id: 'lab-robot-301',
    number: 'ROB-301',
    building: buildings[1],
    floor: 3,
    name: 'Robotics & Control Systems Lab',
    type: 'lab',
    capacity: 15,
    equipment: [equipmentList[9]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 40, y: 70 },
    description: 'Advanced robotics laboratory with robotic arms, sensors, and control systems'
  },

  // Library Building - Ground Floor (0)
  {
    id: 'lib-study-001',
    number: 'STUDY-001',
    building: buildings[2],
    floor: 0,
    name: 'Group Study Room A',
    type: 'study_room',
    capacity: 8,
    equipment: [equipmentList[0], equipmentList[1]],
    accessibility: [accessibilityFeatures[0], accessibilityFeatures[4]],
    coordinates: { x: 20, y: 30 },
    description: 'Group study room with whiteboard and presentation capabilities'
  },
  {
    id: 'lib-study-002',
    number: 'STUDY-002',
    building: buildings[2],
    floor: 0,
    name: 'Group Study Room B',
    type: 'study_room',
    capacity: 6,
    equipment: [equipmentList[1]],
    accessibility: [accessibilityFeatures[0]],
    coordinates: { x: 40, y: 30 },
    description: 'Smaller group study room for collaborative work'
  },
  {
    id: 'lib-cafe-001',
    number: 'CAFE-001',
    building: buildings[2],
    floor: 0,
    name: 'Library Café',
    type: 'cafeteria',
    capacity: 50,
    equipment: [],
    accessibility: [accessibilityFeatures[0]],
    coordinates: { x: 70, y: 30 },
    description: 'Relaxed café space for informal meetings and breaks'
  },

  // Library Building - First Floor (1)
  {
    id: 'lib-comp-101',
    number: 'COMP-101',
    building: buildings[2],
    floor: 1,
    name: 'Computer Access Lab',
    type: 'lab',
    capacity: 50,
    equipment: [equipmentList[4]],
    accessibility: [accessibilityFeatures[0], accessibilityFeatures[1], accessibilityFeatures[4]],
    coordinates: { x: 45, y: 35 },
    description: 'Open computer lab for student research, coursework, and internet access'
  },
  {
    id: 'lib-read-101',
    number: 'READ-101',
    building: buildings[2],
    floor: 1,
    name: 'Main Reading Room',
    type: 'library',
    capacity: 100,
    equipment: [],
    accessibility: [accessibilityFeatures[1], accessibilityFeatures[4]],
    coordinates: { x: 50, y: 50 },
    description: 'Quiet study space with extensive engineering book collection'
  },

  // Library Building - Second Floor (2)
  {
    id: 'lib-research-201',
    number: 'RES-201',
    building: buildings[2],
    floor: 2,
    name: 'Graduate Research Room',
    type: 'study_room',
    capacity: 12,
    equipment: [equipmentList[0]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 30, y: 65 },
    description: 'Dedicated research space for graduate students with presentation facilities'
  },
  {
    id: 'lib-archive-201',
    number: 'ARC-201',
    building: buildings[2],
    floor: 2,
    name: 'Digital Archives',
    type: 'library',
    capacity: 20,
    equipment: [equipmentList[4]],
    accessibility: [accessibilityFeatures[1]],
    coordinates: { x: 60, y: 65 },
    description: 'Digital archives with access to historical documents and research papers'
  }
];

// Helper Functions
export const getRoomsByBuilding = (buildingId: string): Room[] => {
  return rooms.filter(room => room.building.id === buildingId);
};

export const getRoomsByType = (type: RoomType): Room[] => {
  return rooms.filter(room => room.type === type);
};

export const getRoomsByFloor = (buildingId: string, floor: number): Room[] => {
  return rooms.filter(room => 
    room.building.id === buildingId && room.floor === floor
  );
};

export const searchRooms = (query: string): Room[] => {
  const lowerQuery = query.toLowerCase();
  return rooms.filter(room => 
    room.number.toLowerCase().includes(lowerQuery) ||
    room.name.toLowerCase().includes(lowerQuery) ||
    room.building.name.toLowerCase().includes(lowerQuery) ||
    room.building.abbreviation.toLowerCase().includes(lowerQuery) ||
    room.description.toLowerCase().includes(lowerQuery) ||
    (room.responsiblePerson?.name.toLowerCase().includes(lowerQuery))
  );
};

export const getRoomTypeLabel = (type: RoomType): string => {
  const labels = {
    lecture_hall: 'Lecture Hall',
    classroom: 'Classroom', 
    seminar_room: 'Seminar Room',
    lab: 'Laboratory',
    office: 'Office',
    study_room: 'Study Room',
    meeting_room: 'Meeting Room',
    library: 'Library',
    cafeteria: 'Cafeteria',
    administrative: 'Administrative'
  };
  return labels[type] || type;
};

export const getRoomTypeColor = (type: RoomType): string => {
  const colors = {
    lecture_hall: 'bg-blue-100 text-blue-800',
    classroom: 'bg-green-100 text-green-800',
    seminar_room: 'bg-purple-100 text-purple-800',
    lab: 'bg-orange-100 text-orange-800',
    office: 'bg-gray-100 text-gray-800',
    study_room: 'bg-indigo-100 text-indigo-800',
    meeting_room: 'bg-yellow-100 text-yellow-800',
    library: 'bg-cyan-100 text-cyan-800',
    cafeteria: 'bg-pink-100 text-pink-800',
    administrative: 'bg-red-100 text-red-800'
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
};

export const getPopularRooms = (): Room[] => {
  // Return commonly used rooms
  return [
    rooms[0], // Main Amphitheater
    rooms[1], // Secondary Amphitheater  
    rooms[11], // Computer Programming Lab
    rooms[5], // Digital Systems Classroom
    rooms[21], // Library Computer Lab
    rooms[13] // Communications Lab
  ];
};

export const filterRooms = (rooms: Room[], filters: any): Room[] => {
  return rooms.filter(room => {
    if (filters.building && room.building.id !== filters.building) return false;
    if (filters.type && room.type !== filters.type) return false;
    if (filters.floor !== undefined && room.floor !== filters.floor) return false;
    if (filters.minCapacity && room.capacity < filters.minCapacity) return false;
    if (filters.maxCapacity && room.capacity > filters.maxCapacity) return false;
    if (filters.accessible && !room.accessibility.some(a => a.id === 'wheelchair')) return false;
    
    return true;
  });
};