export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  description: string;
  shortDescription: string;
  features: string[];
  location: string;
  hours: string;
  capacity?: number;
  images: string[];
  virtualTour?: string;
  amenities: string[];
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };
}

export type FacilityCategory = 
  | 'Academic'
  | 'Residential' 
  | 'Recreation'
  | 'Dining'
  | 'Services'
  | 'Research';

export const facilityCategories: { [key in FacilityCategory]: { name: string; icon: string; color: string } } = {
  Academic: { name: 'Academic Buildings', icon: 'GraduationCap', color: 'blue' },
  Residential: { name: 'Student Housing', icon: 'Home', color: 'green' },
  Recreation: { name: 'Recreation & Sports', icon: 'Zap', color: 'orange' },
  Dining: { name: 'Dining Services', icon: 'UtensilsCrossed', color: 'red' },
  Services: { name: 'Campus Services', icon: 'Building2', color: 'purple' },
  Research: { name: 'Research Facilities', icon: 'Microscope', color: 'indigo' }
};

export const facilities: Facility[] = [
  // Academic Buildings
  {
    id: 'central-library',
    name: 'Central Library',
    category: 'Academic',
    shortDescription: 'State-of-the-art research library with over 2 million volumes',
    description: 'Our flagship Central Library is a modern learning hub that combines traditional research resources with cutting-edge technology. Featuring collaborative study spaces, quiet research areas, and specialized collections, it serves as the intellectual heart of our campus.',
    features: [
      'Over 2 million books and periodicals',
      '24/7 study spaces during exam periods',
      'Digital media lab with professional equipment',
      'Rare books and special collections',
      'Group study rooms with smart boards',
      'Silent study floors',
      'Research consultation services'
    ],
    location: 'Campus Center, Building A',
    hours: 'Mon-Thu: 7:00 AM - 12:00 AM, Fri: 7:00 AM - 9:00 PM, Sat-Sun: 9:00 AM - 9:00 PM',
    capacity: 1500,
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800'
    ],
    virtualTour: 'https://virtualtour.university.edu/library',
    amenities: ['WiFi', 'Printing Services', 'Cafe', 'Computer Lab', 'Study Rooms', 'Accessibility Features'],
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'library@university.edu',
      website: 'library.university.edu'
    }
  },
  {
    id: 'science-complex',
    name: 'Science & Engineering Complex',
    category: 'Academic',
    shortDescription: 'Modern laboratories and research facilities for STEM programs',
    description: 'The Science & Engineering Complex houses state-of-the-art laboratories, research facilities, and collaborative spaces designed to foster innovation and discovery. This LEED-certified building features advanced equipment and flexible learning environments.',
    features: [
      'Advanced chemistry and physics labs',
      'Engineering design studios',
      'Clean room facilities',
      'High-performance computing center',
      'Collaborative project spaces',
      '3D printing and fabrication lab',
      'Greenhouse and botanical research area'
    ],
    location: 'North Campus, Buildings C & D',
    hours: 'Mon-Fri: 6:00 AM - 11:00 PM, Sat-Sun: 8:00 AM - 8:00 PM',
    capacity: 800,
    images: [
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800',
      'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800',
      'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800'
    ],
    virtualTour: 'https://virtualtour.university.edu/science-complex',
    amenities: ['WiFi', 'Lab Equipment', 'Safety Showers', 'Climate Control', 'Security Access'],
    contact: {
      phone: '+1 (555) 123-4568',
      email: 'science@university.edu'
    }
  },
  {
    id: 'business-school',
    name: 'Business School Building',
    category: 'Academic',
    shortDescription: 'Executive-style classrooms and business simulation centers',
    description: 'The Business School Building features executive-style classrooms, case study rooms, and advanced business simulation centers. Designed to mirror real-world business environments, it provides students with practical learning experiences.',
    features: [
      'Tiered lecture halls with advanced AV systems',
      'MBA case study rooms',
      'Trading floor simulation lab',
      'Executive meeting rooms',
      'Career services center',
      'Student lounge and networking spaces',
      'Bloomberg financial terminals'
    ],
    location: 'South Campus, Building E',
    hours: 'Mon-Fri: 7:00 AM - 10:00 PM, Sat-Sun: 9:00 AM - 6:00 PM',
    capacity: 600,
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800'
    ],
    amenities: ['WiFi', 'Presentation Equipment', 'Video Conferencing', 'Printing Services', 'Cafe'],
    contact: {
      phone: '+1 (555) 123-4569',
      email: 'business@university.edu'
    }
  },

  // Residential Buildings
  {
    id: 'freshman-residence-hall',
    name: 'Freshman Residence Hall',
    category: 'Residential',
    shortDescription: 'Modern dormitory with suite-style living for first-year students',
    description: 'Our Freshman Residence Hall provides a supportive living environment for first-year students with suite-style rooms, common areas, and residential advisors. The building fosters community while providing comfortable living spaces.',
    features: [
      'Suite-style rooms with private bathrooms',
      'Common lounges on each floor',
      'Study rooms and quiet spaces',
      'Laundry facilities on every floor',
      'Residential advisor support',
      'Community kitchen facilities',
      '24/7 security and key card access'
    ],
    location: 'East Campus, Building F',
    hours: '24/7 resident access',
    capacity: 400,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e460b1e1?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ],
    amenities: ['WiFi', 'Laundry', 'Common Kitchen', 'Study Lounges', 'Security', 'Parking'],
    contact: {
      phone: '+1 (555) 123-4570',
      email: 'housing@university.edu'
    }
  },
  {
    id: 'graduate-apartments',
    name: 'Graduate Student Apartments',
    category: 'Residential',
    shortDescription: 'Independent living spaces for graduate students and families',
    description: 'The Graduate Student Apartments offer independent living options for graduate students, including family-friendly units. These modern apartments provide privacy while maintaining community connections.',
    features: [
      'One and two-bedroom apartments',
      'Fully equipped kitchens',
      'Private balconies or patios',
      'Family-friendly playground',
      'Community center and meeting rooms',
      'On-site parking',
      'Pet-friendly units available'
    ],
    location: 'West Campus, Building G',
    hours: '24/7 resident access',
    capacity: 200,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
      'https://images.unsplash.com/photo-1493663284031-b7e3aaa4c4bc?w=800'
    ],
    amenities: ['WiFi', 'Full Kitchen', 'Parking', 'Playground', 'Pet Policy', 'Community Center'],
    contact: {
      phone: '+1 (555) 123-4571',
      email: 'gradhousing@university.edu'
    }
  },

  // Recreation & Sports
  {
    id: 'fitness-center',
    name: 'University Fitness Center',
    category: 'Recreation',
    shortDescription: 'Complete fitness facility with modern equipment and group classes',
    description: 'The University Fitness Center is a comprehensive wellness facility featuring modern cardio and strength equipment, group fitness studios, and wellness programs. Open to all students, faculty, and staff.',
    features: [
      'State-of-the-art cardio equipment',
      'Free weights and strength machines',
      'Group fitness studio with classes',
      'Indoor rock climbing wall',
      'Locker rooms with day-use lockers',
      'Personal training services',
      'Wellness and nutrition counseling'
    ],
    location: 'Campus Recreation Center, Building H',
    hours: 'Mon-Fri: 5:30 AM - 11:00 PM, Sat-Sun: 7:00 AM - 10:00 PM',
    capacity: 300,
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
      'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800'
    ],
    amenities: ['Equipment', 'Lockers', 'Showers', 'Group Classes', 'Personal Training', 'Towel Service'],
    contact: {
      phone: '+1 (555) 123-4572',
      email: 'fitness@university.edu',
      website: 'recreation.university.edu'
    }
  },
  {
    id: 'sports-complex',
    name: 'Athletic Sports Complex',
    category: 'Recreation',
    shortDescription: 'Multi-sport facility with courts, fields, and spectator seating',
    description: 'The Athletic Sports Complex serves as home to our varsity teams and provides recreational opportunities for the campus community. Features multiple courts, fields, and modern training facilities.',
    features: [
      'Regulation basketball courts',
      'Indoor soccer and futsal courts',
      'Volleyball and badminton courts',
      'Sports medicine and training rooms',
      'Spectator seating for 2,000',
      'Equipment rental services',
      'Intramural sports programs'
    ],
    location: 'Athletic Campus, Building I',
    hours: 'Mon-Fri: 6:00 AM - 10:00 PM, Sat-Sun: 8:00 AM - 8:00 PM',
    capacity: 2000,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800'
    ],
    amenities: ['Courts', 'Equipment Rental', 'Training Rooms', 'Spectator Seating', 'Concessions'],
    contact: {
      phone: '+1 (555) 123-4573',
      email: 'athletics@university.edu'
    }
  },

  // Dining Services
  {
    id: 'main-dining-hall',
    name: 'Main Dining Hall',
    category: 'Dining',
    shortDescription: 'All-you-care-to-eat dining with diverse cuisine options',
    description: 'The Main Dining Hall offers unlimited dining with fresh, locally-sourced ingredients and diverse cuisine options. Features multiple stations including international foods, vegetarian/vegan options, and comfort foods.',
    features: [
      'All-you-care-to-eat meal plans',
      'International cuisine stations',
      'Fresh salad and soup bar',
      'Vegetarian and vegan options',
      'Halal and kosher meals available',
      'Grab-and-go options',
      'Allergen-free preparation areas'
    ],
    location: 'Student Union, Level 1',
    hours: 'Breakfast: 7:00-10:00 AM, Lunch: 11:00 AM-2:00 PM, Dinner: 5:00-9:00 PM',
    capacity: 500,
    images: [
      'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800'
    ],
    amenities: ['Multiple Stations', 'Dietary Options', 'Seating Areas', 'Takeout Available'],
    contact: {
      phone: '+1 (555) 123-4574',
      email: 'dining@university.edu'
    }
  },
  {
    id: 'campus-cafe',
    name: 'Campus Café & Coffee Shop',
    category: 'Dining',
    shortDescription: 'Cozy café with coffee, pastries, and light meals',
    description: 'A popular gathering spot for students and faculty, our Campus Café serves premium coffee, fresh pastries, sandwiches, and light meals. Features comfortable seating and free WiFi for studying or socializing.',
    features: [
      'Specialty coffee and espresso drinks',
      'Fresh-baked pastries and desserts',
      'Gourmet sandwiches and wraps',
      'Healthy smoothies and juices',
      'Comfortable seating areas',
      'Free WiFi and charging stations',
      'Outdoor patio seating'
    ],
    location: 'Library Building, Ground Floor',
    hours: 'Mon-Fri: 7:00 AM - 9:00 PM, Sat-Sun: 8:00 AM - 8:00 PM',
    capacity: 150,
    images: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800'
    ],
    amenities: ['WiFi', 'Charging Stations', 'Outdoor Seating', 'Study Space', 'Takeout'],
    contact: {
      phone: '+1 (555) 123-4575',
      email: 'cafe@university.edu'
    }
  },

  // Campus Services
  {
    id: 'health-center',
    name: 'Student Health Center',
    category: 'Services',
    shortDescription: 'Comprehensive healthcare services for students',
    description: 'The Student Health Center provides comprehensive healthcare services including primary care, mental health counseling, preventive care, and emergency services. Staffed by licensed healthcare professionals.',
    features: [
      'Primary care and urgent care',
      'Mental health counseling',
      'Preventive care and vaccinations',
      'Pharmacy services',
      'Health education programs',
      'Confidential STD testing',
      '24/7 nurse helpline'
    ],
    location: 'Health Services Building, Campus Center',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM, Emergency services 24/7',
    images: [
      'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800',
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800'
    ],
    amenities: ['Medical Services', 'Pharmacy', 'Counseling', 'Emergency Care', 'Health Education'],
    contact: {
      phone: '+1 (555) 123-4576',
      email: 'health@university.edu',
      website: 'health.university.edu'
    }
  },
  {
    id: 'student-services',
    name: 'Student Services Center',
    category: 'Services',
    shortDescription: 'One-stop center for academic and administrative services',
    description: 'The Student Services Center provides convenient access to academic advising, financial aid, registrar services, and student support programs. Designed to streamline student administrative needs.',
    features: [
      'Academic advising and planning',
      'Financial aid and scholarships',
      'Registrar and transcript services',
      'Career counseling and job placement',
      'Student disability services',
      'International student support',
      'Online services portal'
    ],
    location: 'Administration Building, First Floor',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM, Extended hours during registration',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'
    ],
    amenities: ['Advising Services', 'Computer Access', 'Private Meeting Rooms', 'Information Desk'],
    contact: {
      phone: '+1 (555) 123-4577',
      email: 'services@university.edu'
    }
  },

  // Research Facilities
  {
    id: 'research-labs',
    name: 'Advanced Research Laboratories',
    category: 'Research',
    shortDescription: 'Cutting-edge research facilities for faculty and graduate students',
    description: 'State-of-the-art research laboratories supporting interdisciplinary research across multiple departments. Features specialized equipment and collaborative spaces for groundbreaking research.',
    features: [
      'Specialized research equipment',
      'Clean room facilities',
      'Collaborative research spaces',
      'Data analysis and computing resources',
      'Research animal facilities (IACUC approved)',
      'Shared instrumentation core',
      'Graduate student research areas'
    ],
    location: 'Research Campus, Buildings J & K',
    hours: '24/7 access with authorization',
    images: [
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800',
      'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800',
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800'
    ],
    amenities: ['Research Equipment', 'Computing Resources', 'Safety Systems', 'Collaboration Spaces'],
    contact: {
      phone: '+1 (555) 123-4578',
      email: 'research@university.edu'
    }
  }
];

// Helper functions for facility data
export const getFacilitiesByCategory = (category: FacilityCategory): Facility[] => {
  return facilities.filter(facility => facility.category === category);
};

export const getFacilityById = (id: string): Facility | undefined => {
  return facilities.find(facility => facility.id === id);
};

export const searchFacilities = (query: string): Facility[] => {
  const lowercaseQuery = query.toLowerCase();
  return facilities.filter(facility => 
    facility.name.toLowerCase().includes(lowercaseQuery) ||
    facility.description.toLowerCase().includes(lowercaseQuery) ||
    facility.features.some(feature => feature.toLowerCase().includes(lowercaseQuery)) ||
    facility.amenities.some(amenity => amenity.toLowerCase().includes(lowercaseQuery))
  );
};

export const getAllCategories = (): FacilityCategory[] => {
  return Object.keys(facilityCategories) as FacilityCategory[];
};