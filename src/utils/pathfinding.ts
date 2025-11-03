import { 
  PathfindingNode, 
  NavigationRoute, 
  RouteSegment, 
  Point 
} from '@/types/blueprint';
import { 
  buildingBlueprints, 
  getPathfindingNode, 
  getBuildingBlueprint 
} from '@/data/blueprints';
import { Room } from '@/types/room';
import { rooms } from '@/data/rooms';

interface PathfindingResult {
  path: PathfindingNode[];
  distance: number;
  estimatedTime: number;
  accessible: boolean;
}

interface DijkstraNode {
  id: string;
  distance: number;
  estimatedTime: number;
  accessible: boolean;
  previous: string | null;
  visited: boolean;
}

export class PathfindingEngine {
  private nodes: Map<string, PathfindingNode>;
  
  constructor() {
    this.nodes = new Map();
    this.initializeNodes();
  }

  private initializeNodes(): void {
    buildingBlueprints.forEach(blueprint => {
      blueprint.pathfindingNodes.forEach(node => {
        this.nodes.set(node.id, node);
      });
    });
  }

  /**
   * Find the optimal route between two rooms using Dijkstra's algorithm
   */
  public findRoute(
    fromRoomId: string, 
    toRoomId: string, 
    accessibleOnly: boolean = false
  ): NavigationRoute | null {
    
    const fromRoom = rooms.find(r => r.id === fromRoomId);
    const toRoom = rooms.find(r => r.id === toRoomId);
    
    if (!fromRoom || !toRoom) {
      console.error('Room not found:', { fromRoomId, toRoomId });
      return null;
    }

    // Find nearest pathfinding nodes to the rooms
    const fromNode = this.findNearestNode(fromRoom);
    const toNode = this.findNearestNode(toRoom);
    
    if (!fromNode || !toNode) {
      console.error('Pathfinding nodes not found for rooms');
      return null;
    }

    // Run Dijkstra's algorithm
    const pathResult = this.dijkstra(fromNode.id, toNode.id, accessibleOnly);
    
    if (!pathResult) {
      return null;
    }

    // Convert path to route segments
    const segments = this.createRouteSegments(pathResult.path);
    const instructions = this.generateInstructions(segments, fromRoom, toRoom);

    return {
      id: `route-${fromRoomId}-${toRoomId}-${Date.now()}`,
      fromRoomId,
      toRoomId,
      segments,
      totalDistance: pathResult.distance,
      estimatedTime: pathResult.estimatedTime,
      accessible: pathResult.accessible,
      difficulty: this.calculateDifficulty(segments),
      instructions
    };
  }

  /**
   * Find multiple alternative routes with different priorities
   */
  public findAlternativeRoutes(
    fromRoomId: string, 
    toRoomId: string
  ): NavigationRoute[] {
    const routes: NavigationRoute[] = [];
    
    // Primary route (shortest)
    const primaryRoute = this.findRoute(fromRoomId, toRoomId, false);
    if (primaryRoute) {
      routes.push(primaryRoute);
    }

    // Accessible route
    const accessibleRoute = this.findRoute(fromRoomId, toRoomId, true);
    if (accessibleRoute && accessibleRoute.id !== primaryRoute?.id) {
      routes.push(accessibleRoute);
    }

    // TODO: Add elevator-only route, stairs-only route, etc.
    
    return routes;
  }

  private dijkstra(
    startNodeId: string, 
    endNodeId: string, 
    accessibleOnly: boolean
  ): PathfindingResult | null {
    
    const dijkstraNodes: Map<string, DijkstraNode> = new Map();
    const unvisited: Set<string> = new Set();

    // Initialize all nodes
    this.nodes.forEach((node, nodeId) => {
      dijkstraNodes.set(nodeId, {
        id: nodeId,
        distance: nodeId === startNodeId ? 0 : Infinity,
        estimatedTime: nodeId === startNodeId ? 0 : Infinity,
        accessible: node.accessible,
        previous: null,
        visited: false
      });
      unvisited.add(nodeId);
    });

    while (unvisited.size > 0) {
      // Find unvisited node with minimum distance
      let currentNodeId: string | null = null;
      let minDistance = Infinity;
      
      unvisited.forEach((nodeId) => {
        const node = dijkstraNodes.get(nodeId)!;
        if (node.distance < minDistance) {
          minDistance = node.distance;
          currentNodeId = nodeId;
        }
      });

      if (currentNodeId === null || minDistance === Infinity) {
        break; // No path exists
      }

      const currentDijkstraNode = dijkstraNodes.get(currentNodeId)!;
      const currentPathNode = this.nodes.get(currentNodeId)!;
      
      unvisited.delete(currentNodeId);
      currentDijkstraNode.visited = true;

      // If we reached the destination
      if (currentNodeId === endNodeId) {
        break;
      }

      // Check all connections from current node
      currentPathNode.connections.forEach(connection => {
        if (accessibleOnly && !connection.accessible) {
          return; // Skip inaccessible connections
        }

        const neighborNode = dijkstraNodes.get(connection.nodeId);
        if (!neighborNode || neighborNode.visited) {
          return;
        }

        const newDistance = currentDijkstraNode.distance + connection.distance;
        const newTime = currentDijkstraNode.estimatedTime + connection.estimatedTime;

        if (newDistance < neighborNode.distance) {
          neighborNode.distance = newDistance;
          neighborNode.estimatedTime = newTime;
          neighborNode.previous = currentNodeId;
        }
      });
    }

    // Reconstruct path
    const path: PathfindingNode[] = [];
    let currentId: string | null = endNodeId;
    let totalAccessible = true;

    while (currentId !== null) {
      const pathNode = this.nodes.get(currentId)!;
      path.unshift(pathNode);
      
      if (!pathNode.accessible) {
        totalAccessible = false;
      }
      
      const dijkstraNode: DijkstraNode = dijkstraNodes.get(currentId)!;
      currentId = dijkstraNode.previous;
    }

    const endDijkstraNode = dijkstraNodes.get(endNodeId)!;
    
    if (endDijkstraNode.distance === Infinity) {
      return null; // No path found
    }

    return {
      path,
      distance: endDijkstraNode.distance,
      estimatedTime: endDijkstraNode.estimatedTime,
      accessible: totalAccessible
    };
  }

  private findNearestNode(room: Room): PathfindingNode | null {
    const blueprint = getBuildingBlueprint(room.building.id);
    if (!blueprint) return null;

    // Try different node ID patterns for the room
    const possibleNodeIds = [
      `node-${room.id}`,
      `node-${room.building.id}-${room.id}`,
      `node-${room.building.id}-${room.number.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
    ];

    for (const nodeId of possibleNodeIds) {
      const roomNode = blueprint.pathfindingNodes.find(node => node.id === nodeId);
      if (roomNode) return roomNode;
    }

    // If no dedicated node, find closest intersection or hallway node on the same floor
    const floorNodes = blueprint.pathfindingNodes.filter(
      node => node.floor === room.floor && 
      (node.type === 'intersection' || node.type === 'hallway')
    );

    if (floorNodes.length === 0) return null;

    // Find the closest node by distance
    let closestNode = floorNodes[0];
    let closestDistance = this.calculateDistance(
      { x: room.coordinates.x, y: room.coordinates.y },
      closestNode.position
    );

    floorNodes.forEach(node => {
      const distance = this.calculateDistance(
        { x: room.coordinates.x, y: room.coordinates.y },
        node.position
      );
      if (distance < closestDistance) {
        closestDistance = distance;
        closestNode = node;
      }
    });

    return closestNode;
  }

  private createRouteSegments(path: PathfindingNode[]): RouteSegment[] {
    const segments: RouteSegment[] = [];

    for (let i = 0; i < path.length - 1; i++) {
      const fromNode = path[i];
      const toNode = path[i + 1];
      
      // Find the connection between these nodes
      const connection = fromNode.connections.find(c => c.nodeId === toNode.id);
      
      if (connection) {
        segments.push({
          from: fromNode,
          to: toNode,
          distance: connection.distance,
          estimatedTime: connection.estimatedTime,
          type: connection.type,
          accessible: connection.accessible,
          instructions: this.generateSegmentInstructions(fromNode, toNode, connection.type)
        });
      }
    }

    return segments;
  }

  private generateSegmentInstructions(
    fromNode: PathfindingNode, 
    toNode: PathfindingNode, 
    type: 'walk' | 'stairs' | 'elevator'
  ): string {
    
    switch (type) {
      case 'walk':
        if (fromNode.type === 'entrance' && toNode.type === 'intersection') {
          return 'Enter the building and proceed to the main hallway';
        }
        if (fromNode.type === 'intersection' && toNode.type === 'room') {
          return `Walk to room entrance`;
        }
        if (fromNode.type === 'room' && toNode.type === 'intersection') {
          return 'Exit room and return to hallway';
        }
        return `Walk ${Math.round(fromNode.connections.find(c => c.nodeId === toNode.id)?.distance || 0)}m along the hallway`;
        
      case 'stairs':
        if (toNode.floor > fromNode.floor) {
          return `Take stairs up to floor ${toNode.floor}`;
        } else {
          return `Take stairs down to floor ${toNode.floor}`;
        }
        
      case 'elevator':
        if (toNode.floor > fromNode.floor) {
          return `Take elevator up to floor ${toNode.floor}`;
        } else if (toNode.floor < fromNode.floor) {
          return `Take elevator down to floor ${toNode.floor}`;
        } else {
          return 'Take elevator';
        }
        
      default:
        return 'Continue forward';
    }
  }

  private generateInstructions(
    segments: RouteSegment[], 
    fromRoom: Room, 
    toRoom: Room
  ): string[] {
    const instructions: string[] = [];
    
    instructions.push(`Starting from ${fromRoom.name} (${fromRoom.number})`);
    
    segments.forEach((segment, index) => {
      instructions.push(`${index + 1}. ${segment.instructions}`);
    });
    
    instructions.push(`Arrive at ${toRoom.name} (${toRoom.number})`);
    
    return instructions;
  }

  private calculateDifficulty(segments: RouteSegment[]): 'easy' | 'moderate' | 'difficult' {
    let difficultyScore = 0;
    
    segments.forEach(segment => {
      switch (segment.type) {
        case 'walk':
          difficultyScore += 1;
          break;
        case 'elevator':
          difficultyScore += 2;
          break;
        case 'stairs':
          difficultyScore += 3;
          break;
      }
      
      if (!segment.accessible) {
        difficultyScore += 2;
      }
    });

    if (difficultyScore <= 3) return 'easy';
    if (difficultyScore <= 6) return 'moderate';
    return 'difficult';
  }

  private calculateDistance(point1: Point, point2: Point): number {
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  /**
   * Get emergency evacuation routes from any room
   */
  public getEvacuationRoutes(roomId: string): NavigationRoute[] {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return [];

    const blueprint = getBuildingBlueprint(room.building.id);
    if (!blueprint) return [];

    const emergencyInfo = blueprint.emergencyInfo.find(e => e.floor === room.floor);
    if (!emergencyInfo) return [];

    // Find all emergency exits on the same floor or accessible floors
    const emergencyNodes = blueprint.pathfindingNodes.filter(node => 
      node.type === 'entrance' && 
      (node.floor === room.floor || node.accessible)
    );

    const evacuationRoutes: NavigationRoute[] = [];
    
    emergencyNodes.forEach(exitNode => {
      // Create a mock "exit room" for pathfinding
      const mockExitRoom: Room = {
        ...room,
        id: `exit-${exitNode.id}`,
        name: 'Emergency Exit',
        coordinates: exitNode.position
      };

      const route = this.findRoute(roomId, mockExitRoom.id);
      if (route) {
        route.instructions.push('Exit the building and proceed to the assembly point');
        evacuationRoutes.push(route);
      }
    });

    return evacuationRoutes;
  }

  /**
   * Find all rooms within a certain walking distance
   */
  public findNearbyRooms(roomId: string, maxDistance: number): Room[] {
    const targetRoom = rooms.find(r => r.id === roomId);
    if (!targetRoom) return [];

    const nearbyRooms: Room[] = [];

    rooms.forEach(room => {
      if (room.id === roomId || room.building.id !== targetRoom.building.id) {
        return; // Skip same room or different building
      }

      const route = this.findRoute(roomId, room.id);
      if (route && route.totalDistance <= maxDistance) {
        nearbyRooms.push(room);
      }
    });

    return nearbyRooms.sort((a, b) => {
      const routeA = this.findRoute(roomId, a.id);
      const routeB = this.findRoute(roomId, b.id);
      return (routeA?.totalDistance || Infinity) - (routeB?.totalDistance || Infinity);
    });
  }
}

// Create singleton instance
export const pathfinder = new PathfindingEngine();