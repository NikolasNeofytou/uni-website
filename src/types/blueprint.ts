export interface Point {
  x: number;
  y: number;
}

export interface Path {
  start: Point;
  end: Point;
  length: number;
  type: 'hallway' | 'stairs' | 'elevator' | 'entrance';
  accessible: boolean;
  description?: string;
}

export interface FloorPlan {
  id: string;
  buildingId: string;
  floor: number;
  name: string;
  dimensions: { width: number; height: number }; // in meters
  scale: number; // pixels per meter for rendering
  backgroundImage?: string;
  walls: Wall[];
  paths: Path[];
  entrances: EntrancePoint[];
  exits: ExitPoint[];
  elevators: ElevatorPoint[];
  stairs: StairwayPoint[];
  utilities: UtilityPoint[];
}

export interface Wall {
  id: string;
  start: Point;
  end: Point;
  type: 'exterior' | 'interior' | 'structural' | 'partition';
  thickness: number;
  material?: string;
}

export interface EntrancePoint {
  id: string;
  position: Point;
  type: 'main' | 'secondary' | 'emergency' | 'accessible';
  connectedTo?: string; // Connected floor or building
  direction: 'north' | 'south' | 'east' | 'west';
  width: number;
  accessible: boolean;
}

export interface ExitPoint {
  id: string;
  position: Point;
  type: 'emergency' | 'fire' | 'normal';
  connectedTo?: string;
  direction: 'north' | 'south' | 'east' | 'west';
  width: number;
}

export interface ElevatorPoint {
  id: string;
  position: Point;
  floors: number[];
  capacity: number;
  accessible: boolean;
  dimensions: { width: number; height: number };
}

export interface StairwayPoint {
  id: string;
  position: Point;
  floors: number[];
  type: 'main' | 'emergency' | 'service';
  accessible: boolean;
  direction: 'up' | 'down' | 'both';
  width: number;
}

export interface UtilityPoint {
  id: string;
  position: Point;
  type: 'restroom' | 'water_fountain' | 'electrical' | 'network' | 'hvac';
  accessible?: boolean;
  description: string;
}

export interface RoomBoundary {
  id: string;
  roomId: string;
  points: Point[];
  area: number; // in square meters
  perimeter: number; // in meters
  center: Point;
  doors: DoorPoint[];
  windows: WindowPoint[];
}

export interface DoorPoint {
  id: string;
  position: Point;
  type: 'main' | 'secondary' | 'emergency';
  direction: 'inward' | 'outward' | 'sliding';
  width: number;
  accessible: boolean;
  keycard?: boolean;
}

export interface WindowPoint {
  id: string;
  position: Point;
  dimensions: { width: number; height: number };
  type: 'standard' | 'emergency' | 'skylight';
}

export interface PathfindingNode {
  id: string;
  position: Point;
  floor: number;
  type: 'room' | 'hallway' | 'intersection' | 'entrance' | 'stairs' | 'elevator';
  connections: PathConnection[];
  accessible: boolean;
}

export interface PathConnection {
  nodeId: string;
  distance: number;
  type: 'walk' | 'stairs' | 'elevator';
  accessible: boolean;
  estimatedTime: number; // in seconds
}

export interface RouteSegment {
  from: PathfindingNode;
  to: PathfindingNode;
  distance: number;
  estimatedTime: number;
  type: 'walk' | 'stairs' | 'elevator';
  accessible: boolean;
  instructions: string;
}

export interface NavigationRoute {
  id: string;
  fromRoomId: string;
  toRoomId: string;
  segments: RouteSegment[];
  totalDistance: number;
  estimatedTime: number;
  accessible: boolean;
  difficulty: 'easy' | 'moderate' | 'difficult';
  instructions: string[];
}

export interface Landmark {
  id: string;
  position: Point;
  floor: number;
  name: string;
  type: 'monument' | 'artwork' | 'information' | 'service' | 'facility';
  description: string;
  image?: string;
  visible: boolean; // Can be used as visual reference
}

export interface EmergencyInfo {
  id: string;
  floor: number;
  evacuationRoutes: NavigationRoute[];
  assemblyPoints: Point[];
  emergencyContacts: {
    fire: string;
    medical: string;
    security: string;
  };
  aedLocations: Point[];
  fireExtinguishers: Point[];
}

export interface BuildingBlueprint {
  buildingId: string;
  name: string;
  floors: FloorPlan[];
  pathfindingNodes: PathfindingNode[];
  roomBoundaries: RoomBoundary[];
  landmarks: Landmark[];
  emergencyInfo: EmergencyInfo[];
  metadata: {
    created: Date;
    updated: Date;
    version: string;
    accuracy: number; // Percentage accuracy of measurements
  };
}