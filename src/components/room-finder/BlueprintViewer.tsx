'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  FloorPlan, 
  Wall, 
  PathfindingNode, 
  RoomBoundary, 
  NavigationRoute,
  Point,
  Landmark 
} from '@/types/blueprint';
import { 
  getFloorPlan, 
  getRoomBoundary, 
  getNodesOnFloor, 
  getLandmarksOnFloor 
} from '@/data/blueprints';
import { Room } from '@/types/room';
import { rooms } from '@/data/rooms';
import { pathfinder } from '@/utils/pathfinding';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Navigation, 
  MapPin, 
  Route,
  AlertTriangle,
  Info
} from 'lucide-react';

interface BlueprintViewerProps {
  buildingId: string;
  floor: number;
  selectedRoom?: string;
  navigationRoute?: NavigationRoute;
  onRoomSelect?: (roomId: string) => void;
  onNavigationRequest?: (fromRoom: string, toRoom: string) => void;
  className?: string;
}

interface ViewportState {
  zoom: number;
  panX: number;
  panY: number;
  rotation: number;
}

const BlueprintViewer: React.FC<BlueprintViewerProps> = ({
  buildingId,
  floor,
  selectedRoom,
  navigationRoute,
  onRoomSelect,
  onNavigationRequest,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewport, setViewport] = useState<ViewportState>({
    zoom: 1.0,
    panX: 0,
    panY: 0,
    rotation: 0
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<Point>({ x: 0, y: 0 });
  const [showLabels, setShowLabels] = useState(true);
  const [showPathfinding, setShowPathfinding] = useState(false);
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);

  const floorPlan = getFloorPlan(buildingId, floor);
  const pathfindingNodes = getNodesOnFloor(buildingId, floor);
  const landmarks = getLandmarksOnFloor(buildingId, floor);

  useEffect(() => {
    if (floorPlan) {
      drawBlueprint();
    }
  }, [floorPlan, viewport, selectedRoom, navigationRoute, showLabels, showPathfinding, hoveredRoom]);

  const drawBlueprint = () => {
    const canvas = canvasRef.current;
    if (!canvas || !floorPlan) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Save context for transformations
    ctx.save();
    
    // Apply viewport transformations
    ctx.translate(canvas.width / 2 + viewport.panX, canvas.height / 2 + viewport.panY);
    ctx.scale(viewport.zoom, viewport.zoom);
    ctx.rotate(viewport.rotation);
    ctx.translate(-floorPlan.dimensions.width * floorPlan.scale / 2, -floorPlan.dimensions.height * floorPlan.scale / 2);

    // Draw background
    drawBackground(ctx);
    
    // Draw walls
    drawWalls(ctx);
    
    // Draw rooms
    drawRooms(ctx);
    
    // Draw pathfinding nodes (if enabled)
    if (showPathfinding) {
      drawPathfindingNodes(ctx);
    }
    
    // Draw navigation route
    if (navigationRoute) {
      drawNavigationRoute(ctx);
    }
    
    // Draw utilities and landmarks
    drawUtilities(ctx);
    drawLandmarks(ctx);
    
    // Draw room labels (if enabled)
    if (showLabels) {
      drawRoomLabels(ctx);
    }

    ctx.restore();
  };

  const drawBackground = (ctx: CanvasRenderingContext2D) => {
    if (!floorPlan) return;
    
    // Floor background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, floorPlan.dimensions.width * floorPlan.scale, floorPlan.dimensions.height * floorPlan.scale);
    
    // Grid lines for reference
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 0.5;
    
    const gridSize = 5 * floorPlan.scale; // 5 meter grid
    
    for (let x = 0; x <= floorPlan.dimensions.width * floorPlan.scale; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, floorPlan.dimensions.height * floorPlan.scale);
      ctx.stroke();
    }
    
    for (let y = 0; y <= floorPlan.dimensions.height * floorPlan.scale; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(floorPlan.dimensions.width * floorPlan.scale, y);
      ctx.stroke();
    }
  };

  const drawWalls = (ctx: CanvasRenderingContext2D) => {
    if (!floorPlan) return;

    floorPlan.walls.forEach(wall => {
      ctx.strokeStyle = getWallColor(wall);
      ctx.lineWidth = wall.thickness * floorPlan.scale;
      ctx.lineCap = 'round';
      
      ctx.beginPath();
      ctx.moveTo(wall.start.x * floorPlan.scale, wall.start.y * floorPlan.scale);
      ctx.lineTo(wall.end.x * floorPlan.scale, wall.end.y * floorPlan.scale);
      ctx.stroke();
    });
  };

  const drawRooms = (ctx: CanvasRenderingContext2D) => {
    const floorRooms = rooms.filter(room => 
      room.building.id === buildingId && room.floor === floor
    );

    floorRooms.forEach(room => {
      const boundary = getRoomBoundary(room.id);
      if (!boundary || !floorPlan) return;

      // Room fill
      ctx.fillStyle = getRoomFillColor(room);
      ctx.strokeStyle = getRoomStrokeColor(room);
      ctx.lineWidth = 2;

      ctx.beginPath();
      boundary.points.forEach((point, index) => {
        const x = point.x * floorPlan.scale;
        const y = point.y * floorPlan.scale;
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw doors
      boundary.doors.forEach(door => {
        drawDoor(ctx, door.position, door.width, door.type);
      });

      // Draw windows
      boundary.windows.forEach(window => {
        drawWindow(ctx, window.position, window.dimensions);
      });
    });
  };

  const drawPathfindingNodes = (ctx: CanvasRenderingContext2D) => {
    if (!floorPlan) return;

    pathfindingNodes.forEach(node => {
      const x = node.position.x * floorPlan.scale;
      const y = node.position.y * floorPlan.scale;
      
      // Node circle
      ctx.fillStyle = getNodeColor(node);
      ctx.strokeStyle = '#1e40af';
      ctx.lineWidth = 1;
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      
      // Draw connections
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      
      node.connections.forEach(connection => {
        const connectedNode = pathfindingNodes.find(n => n.id === connection.nodeId);
        if (connectedNode && connectedNode.floor === floor) {
          const connX = connectedNode.position.x * floorPlan.scale;
          const connY = connectedNode.position.y * floorPlan.scale;
          
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(connX, connY);
          ctx.stroke();
        }
      });
      
      ctx.setLineDash([]);
    });
  };

  const drawNavigationRoute = (ctx: CanvasRenderingContext2D) => {
    if (!navigationRoute || !floorPlan) return;

    // Draw route path
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.setLineDash([]);

    navigationRoute.segments.forEach((segment, index) => {
      if (segment.from.floor === floor && segment.to.floor === floor) {
        const fromX = segment.from.position.x * floorPlan.scale;
        const fromY = segment.from.position.y * floorPlan.scale;
        const toX = segment.to.position.x * floorPlan.scale;
        const toY = segment.to.position.y * floorPlan.scale;

        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.stroke();

        // Draw direction arrows
        drawArrow(ctx, { x: fromX, y: fromY }, { x: toX, y: toY });
      }
    });
  };

  const drawUtilities = (ctx: CanvasRenderingContext2D) => {
    if (!floorPlan) return;

    floorPlan.utilities.forEach(utility => {
      const x = utility.position.x * floorPlan.scale;
      const y = utility.position.y * floorPlan.scale;
      
      ctx.fillStyle = getUtilityColor(utility.type);
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 1;
      
      // Draw utility icon
      ctx.fillRect(x - 3, y - 3, 6, 6);
      ctx.strokeRect(x - 3, y - 3, 6, 6);
    });
  };

  const drawLandmarks = (ctx: CanvasRenderingContext2D) => {
    if (!floorPlan) return;

    landmarks.forEach(landmark => {
      if (!landmark.visible) return;
      
      const x = landmark.position.x * floorPlan.scale;
      const y = landmark.position.y * floorPlan.scale;
      
      // Landmark marker
      ctx.fillStyle = '#8b5cf6';
      ctx.strokeStyle = '#5b21b6';
      ctx.lineWidth = 2;
      
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
    });
  };

  const drawRoomLabels = (ctx: CanvasRenderingContext2D) => {
    const floorRooms = rooms.filter(room => 
      room.building.id === buildingId && room.floor === floor
    );

    ctx.fillStyle = '#1f2937';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';

    floorRooms.forEach(room => {
      const boundary = getRoomBoundary(room.id);
      if (!boundary || !floorPlan) return;

      const x = boundary.center.x * floorPlan.scale;
      const y = boundary.center.y * floorPlan.scale;
      
      ctx.fillText(room.number, x, y - 5);
      ctx.fillText(room.name.substring(0, 20), x, y + 10);
    });
  };

  const drawDoor = (ctx: CanvasRenderingContext2D, position: Point, width: number, type: string) => {
    if (!floorPlan) return;
    
    const x = position.x * floorPlan.scale;
    const y = position.y * floorPlan.scale;
    const doorWidth = width * floorPlan.scale;
    
    ctx.strokeStyle = type === 'emergency' ? '#ef4444' : '#059669';
    ctx.lineWidth = 3;
    
    ctx.beginPath();
    ctx.moveTo(x - doorWidth/2, y);
    ctx.lineTo(x + doorWidth/2, y);
    ctx.stroke();
  };

  const drawWindow = (ctx: CanvasRenderingContext2D, position: Point, dimensions: { width: number; height: number }) => {
    if (!floorPlan) return;
    
    const x = position.x * floorPlan.scale;
    const y = position.y * floorPlan.scale;
    const width = dimensions.width * floorPlan.scale;
    const height = dimensions.height * floorPlan.scale;
    
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - width/2, y - height/2, width, height);
  };

  const drawArrow = (ctx: CanvasRenderingContext2D, from: Point, to: Point) => {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const length = 10;
    
    const arrowX = from.x + (to.x - from.x) * 0.7;
    const arrowY = from.y + (to.y - from.y) * 0.7;
    
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    ctx.moveTo(arrowX, arrowY);
    ctx.lineTo(
      arrowX - length * Math.cos(angle - Math.PI / 6),
      arrowY - length * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(arrowX, arrowY);
    ctx.lineTo(
      arrowX - length * Math.cos(angle + Math.PI / 6),
      arrowY - length * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  };

  // Color helper functions
  const getWallColor = (wall: Wall): string => {
    switch (wall.type) {
      case 'exterior': return '#374151';
      case 'structural': return '#1f2937';
      case 'interior': return '#6b7280';
      default: return '#9ca3af';
    }
  };

  const getRoomFillColor = (room: Room): string => {
    if (room.id === selectedRoom) return '#dbeafe';
    if (room.id === hoveredRoom) return '#f3f4f6';
    
    switch (room.type) {
      case 'lecture_hall': return '#eff6ff';
      case 'classroom': return '#f0fdf4';
      case 'lab': return '#fff7ed';
      case 'office': return '#f9fafb';
      case 'library': return '#f0f9ff';
      case 'cafeteria': return '#fdf2f8';
      default: return '#ffffff';
    }
  };

  const getRoomStrokeColor = (room: Room): string => {
    if (room.id === selectedRoom) return '#2563eb';
    if (room.id === hoveredRoom) return '#6b7280';
    return '#d1d5db';
  };

  const getNodeColor = (node: PathfindingNode): string => {
    switch (node.type) {
      case 'entrance': return '#10b981';
      case 'stairs': return '#f59e0b';
      case 'elevator': return '#8b5cf6';
      case 'intersection': return '#3b82f6';
      case 'room': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getUtilityColor = (type: string): string => {
    switch (type) {
      case 'restroom': return '#06b6d4';
      case 'water_fountain': return '#0ea5e9';
      case 'electrical': return '#eab308';
      case 'network': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  // Event handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - viewport.panX, y: e.clientY - viewport.panY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setViewport(prev => ({
        ...prev,
        panX: e.clientX - dragStart.x,
        panY: e.clientY - dragStart.y
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomDelta = e.deltaY > 0 ? 0.9 : 1.1;
    setViewport(prev => ({
      ...prev,
      zoom: Math.max(0.1, Math.min(3, prev.zoom * zoomDelta))
    }));
  };

  const handleZoomIn = () => {
    setViewport(prev => ({ ...prev, zoom: Math.min(3, prev.zoom * 1.2) }));
  };

  const handleZoomOut = () => {
    setViewport(prev => ({ ...prev, zoom: Math.max(0.1, prev.zoom * 0.8) }));
  };

  const handleReset = () => {
    setViewport({ zoom: 1.0, panX: 0, panY: 0, rotation: 0 });
  };

  return (
    <div className={`relative bg-gray-100 border border-gray-300 rounded-lg overflow-hidden ${className}`}>
      {/* Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        <button
          onClick={handleZoomIn}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          onClick={handleReset}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Reset View"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Options */}
      <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
        <button
          onClick={() => setShowLabels(!showLabels)}
          className={`p-2 rounded-lg shadow-md transition-colors ${
            showLabels ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'
          }`}
          title="Toggle Labels"
        >
          <Info className="h-4 w-4" />
        </button>
        <button
          onClick={() => setShowPathfinding(!showPathfinding)}
          className={`p-2 rounded-lg shadow-md transition-colors ${
            showPathfinding ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'
          }`}
          title="Show Pathfinding"
        >
          <Route className="h-4 w-4" />
        </button>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="w-full h-full cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />

      {/* Floor info */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md px-3 py-2">
        <div className="text-sm font-medium text-gray-900">
          {floorPlan?.name || `Floor ${floor}`}
        </div>
        <div className="text-xs text-gray-600">
          Zoom: {Math.round(viewport.zoom * 100)}%
        </div>
      </div>
    </div>
  );
};

export default BlueprintViewer;