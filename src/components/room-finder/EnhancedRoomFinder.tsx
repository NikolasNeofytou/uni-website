'use client';

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Navigation, 
  MapPin, 
  Clock, 
  Route,
  Building,
  Layers,
  AlertCircle,
  Users,
  Accessibility,
  Zap,
  Wifi,
  Car
} from 'lucide-react';
import BlueprintViewer from '@/components/room-finder/BlueprintViewer';
import { Room } from '@/types/room';
import { NavigationRoute } from '@/types/blueprint';
import { rooms, buildings, filterRooms, searchRooms } from '@/data/rooms';
import { pathfinder } from '@/utils/pathfinding';

interface RoomFinderState {
  searchQuery: string;
  selectedBuilding: string;
  selectedFloor: number;
  selectedRoom: string | null;
  navigationFrom: string | null;
  navigationTo: string | null;
  currentRoute: NavigationRoute | null;
  filteredRooms: Room[];
  showAccessibleOnly: boolean;
}

const EnhancedRoomFinder: React.FC = () => {
  const [state, setState] = useState<RoomFinderState>({
    searchQuery: '',
    selectedBuilding: 'main',
    selectedFloor: 0,
    selectedRoom: null,
    navigationFrom: null,
    navigationTo: null,
    currentRoute: null,
    filteredRooms: rooms,
    showAccessibleOnly: false
  });

  const [navigationOptions, setNavigationOptions] = useState<NavigationRoute[]>([]);
  const [isCalculatingRoute, setIsCalculatingRoute] = useState(false);

  useEffect(() => {
    updateFilteredRooms();
  }, [state.searchQuery, state.selectedBuilding, state.selectedFloor, state.showAccessibleOnly]);

  useEffect(() => {
    if (state.navigationFrom && state.navigationTo) {
      calculateNavigationRoutes();
    }
  }, [state.navigationFrom, state.navigationTo, state.showAccessibleOnly]);

  const updateFilteredRooms = () => {
    let filtered = rooms;

    if (state.searchQuery) {
      filtered = searchRooms(state.searchQuery);
    }

    if (state.selectedBuilding) {
      filtered = filtered.filter(room => room.building.id === state.selectedBuilding);
    }

    if (state.selectedFloor >= 0) {
      filtered = filtered.filter(room => room.floor === state.selectedFloor);
    }

    if (state.showAccessibleOnly) {
      filtered = filtered.filter(room => 
        room.accessibility.some(a => a.id === 'wheelchair')
      );
    }

    setState(prev => ({ ...prev, filteredRooms: filtered }));
  };

  const calculateNavigationRoutes = async () => {
    if (!state.navigationFrom || !state.navigationTo) return;

    setIsCalculatingRoute(true);
    
    try {
      const routes = pathfinder.findAlternativeRoutes(
        state.navigationFrom,
        state.navigationTo
      );
      
      setNavigationOptions(routes);
      
      if (routes.length > 0) {
        const primaryRoute = state.showAccessibleOnly 
          ? routes.find(r => r.accessible) || routes[0]
          : routes[0];
        
        setState(prev => ({ ...prev, currentRoute: primaryRoute }));
      }
    } catch (error) {
      console.error('Error calculating navigation routes:', error);
    } finally {
      setIsCalculatingRoute(false);
    }
  };

  const handleRoomSelect = (roomId: string) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return;

    setState(prev => ({
      ...prev,
      selectedRoom: roomId,
      selectedBuilding: room.building.id,
      selectedFloor: room.floor
    }));
  };

  const handleNavigationStart = (fromRoomId: string, toRoomId: string) => {
    setState(prev => ({
      ...prev,
      navigationFrom: fromRoomId,
      navigationTo: toRoomId,
      selectedRoom: toRoomId
    }));
  };

  const handleClearNavigation = () => {
    setState(prev => ({
      ...prev,
      navigationFrom: null,
      navigationTo: null,
      currentRoute: null
    }));
    setNavigationOptions([]);
  };

  const getSelectedRoom = (): Room | null => {
    return state.selectedRoom ? rooms.find(r => r.id === state.selectedRoom) || null : null;
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
  };

  const formatDistance = (meters: number): string => {
    return meters >= 1000 ? `${(meters / 1000).toFixed(1)}km` : `${Math.round(meters)}m`;
  };

  const selectedRoom = getSelectedRoom();

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
        {/* Search Header */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            ECE Building Navigator
          </h1>
          
          {/* Search Input */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search rooms, professors, or equipment..."
              value={state.searchQuery}
              onChange={(e) => setState(prev => ({ ...prev, searchQuery: e.target.value }))}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Building & Floor Selector */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <select
              value={state.selectedBuilding}
              onChange={(e) => setState(prev => ({ ...prev, selectedBuilding: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {buildings.map(building => (
                <option key={building.id} value={building.id}>
                  {building.abbreviation}
                </option>
              ))}
            </select>
            
            <select
              value={state.selectedFloor}
              onChange={(e) => setState(prev => ({ ...prev, selectedFloor: parseInt(e.target.value) }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {Array.from({ length: 5 }, (_, i) => (
                <option key={i} value={i}>Floor {i}</option>
              ))}
            </select>
          </div>

          {/* Accessibility Toggle */}
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={state.showAccessibleOnly}
              onChange={(e) => setState(prev => ({ ...prev, showAccessibleOnly: e.target.checked }))}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Accessible rooms only</span>
            <Accessibility className="h-4 w-4 text-blue-600" />
          </label>
        </div>

        {/* Room List */}
        <div className="flex-1 overflow-y-auto">
          {state.filteredRooms.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-400" />
              <p>No rooms found matching your criteria</p>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {state.filteredRooms.map(room => (
                <div
                  key={room.id}
                  onClick={() => handleRoomSelect(room.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    state.selectedRoom === room.id
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{room.number}</h3>
                      <p className="text-sm text-gray-600">{room.name}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      room.type === 'lab' ? 'bg-orange-100 text-orange-800' :
                      room.type === 'lecture_hall' ? 'bg-blue-100 text-blue-800' :
                      room.type === 'classroom' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {room.type.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span className="flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {room.capacity}
                    </span>
                    <span className="flex items-center">
                      <Building className="h-3 w-3 mr-1" />
                      {room.building.abbreviation} - Floor {room.floor}
                    </span>
                    {room.accessibility.length > 0 && (
                      <Accessibility className="h-3 w-3 text-blue-600" />
                    )}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="mt-3 flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setState(prev => ({ ...prev, navigationFrom: room.id }));
                      }}
                      className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      From Here
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setState(prev => ({ ...prev, navigationTo: room.id }));
                      }}
                      className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    >
                      To Here
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation Panel */}
        {(state.navigationFrom || state.navigationTo) && (
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Navigation</h3>
              <button
                onClick={handleClearNavigation}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Clear
              </button>
            </div>

            <div className="space-y-2 text-sm">
              {state.navigationFrom && (
                <div className="flex items-center text-blue-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  From: {rooms.find(r => r.id === state.navigationFrom)?.number}
                </div>
              )}
              {state.navigationTo && (
                <div className="flex items-center text-green-600">
                  <Navigation className="h-4 w-4 mr-2" />
                  To: {rooms.find(r => r.id === state.navigationTo)?.number}
                </div>
              )}
            </div>

            {isCalculatingRoute && (
              <div className="mt-3 text-center text-sm text-gray-500">
                Calculating route...
              </div>
            )}

            {state.currentRoute && (
              <div className="mt-3 p-3 bg-white rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">Best Route</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    state.currentRoute.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    state.currentRoute.difficulty === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {state.currentRoute.difficulty}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-600 mb-3">
                  <div className="flex items-center">
                    <Route className="h-3 w-3 mr-1" />
                    {formatDistance(state.currentRoute.totalDistance)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {formatTime(state.currentRoute.estimatedTime)}
                  </div>
                </div>

                {state.currentRoute.accessible && (
                  <div className="flex items-center text-blue-600 text-xs mb-2">
                    <Accessibility className="h-3 w-3 mr-1" />
                    Wheelchair accessible
                  </div>
                )}

                <div className="text-xs text-gray-600">
                  <p className="font-medium mb-1">Instructions:</p>
                  <ol className="space-y-1">
                    {state.currentRoute.instructions.slice(0, 3).map((instruction, index) => (
                      <li key={index}>{index + 1}. {instruction}</li>
                    ))}
                    {state.currentRoute.instructions.length > 3 && (
                      <li className="text-gray-500">... and {state.currentRoute.instructions.length - 3} more steps</li>
                    )}
                  </ol>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Blueprint Viewer */}
        <div className="flex-1">
          <BlueprintViewer
            buildingId={state.selectedBuilding}
            floor={state.selectedFloor}
            selectedRoom={state.selectedRoom || undefined}
            navigationRoute={state.currentRoute || undefined}
            onRoomSelect={handleRoomSelect}
            onNavigationRequest={handleNavigationStart}
            className="w-full h-full"
          />
        </div>

        {/* Room Details Panel */}
        {selectedRoom && (
          <div className="h-64 border-t border-gray-200 bg-white p-6 overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedRoom.number}</h2>
                <p className="text-lg text-gray-700">{selectedRoom.name}</p>
                <p className="text-sm text-gray-500">
                  {selectedRoom.building.name} - Floor {selectedRoom.floor}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                selectedRoom.type === 'lab' ? 'bg-orange-100 text-orange-800' :
                selectedRoom.type === 'lecture_hall' ? 'bg-blue-100 text-blue-800' :
                selectedRoom.type === 'classroom' ? 'bg-green-100 text-green-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {selectedRoom.type.replace('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Details</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    Capacity: {selectedRoom.capacity}
                  </div>
                  <p>{selectedRoom.description}</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Equipment</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  {selectedRoom.equipment.slice(0, 4).map(equipment => (
                    <div key={equipment.id} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                      {equipment.name}
                    </div>
                  ))}
                  {selectedRoom.equipment.length > 4 && (
                    <p className="text-xs text-gray-500">
                      +{selectedRoom.equipment.length - 4} more items
                    </p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Contact</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  {selectedRoom.responsiblePerson && (
                    <>
                      <p className="font-medium">{selectedRoom.responsiblePerson.name}</p>
                      <p>{selectedRoom.responsiblePerson.email}</p>
                      {selectedRoom.responsiblePerson.phone && (
                        <p>{selectedRoom.responsiblePerson.phone}</p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedRoomFinder;