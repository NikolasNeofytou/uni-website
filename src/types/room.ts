export interface Equipment {
  id: string;
  name: string;
  type: 'projection' | 'audio' | 'computing' | 'lab' | 'accessibility';
  description: string;
}

export interface AccessibilityFeature {
  id: string;
  name: string;
  description: string;
}

export interface Entrance {
  id: string;
  name: string;
  type: 'main' | 'secondary' | 'emergency' | 'accessible';
  description: string;
}

export interface Building {
  id: string;
  name: string;
  abbreviation: string;
  address: string;
  floors: number;
  coordinates: { lat: number; lng: number };
  entrances: Entrance[];
  description: string;
  image?: string;
}

export type RoomType = 
  | 'lecture_hall' 
  | 'classroom' 
  | 'seminar_room' 
  | 'lab' 
  | 'office' 
  | 'study_room' 
  | 'meeting_room' 
  | 'library' 
  | 'cafeteria' 
  | 'administrative';

export interface Room {
  id: string;
  number: string;
  building: Building;
  floor: number;
  name: string;
  type: RoomType;
  capacity: number;
  equipment: Equipment[];
  accessibility: AccessibilityFeature[];
  coordinates: { x: number; y: number };
  description: string;
  image?: string;
  responsiblePerson?: {
    name: string;
    email: string;
    phone?: string;
  };
}

export interface RoomFilters {
  building?: string;
  type?: RoomType;
  floor?: number;
  minCapacity?: number;
  maxCapacity?: number;
  hasEquipment?: string[];
  accessible?: boolean;
}