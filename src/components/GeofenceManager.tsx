import React, { useState } from 'react';
import { MapPin, Plus, Edit, Trash2, Shield } from 'lucide-react';
import { GeofenceZone } from '../types';

interface GeofenceManagerProps {
  geofences: GeofenceZone[];
  setGeofences: React.Dispatch<React.SetStateAction<GeofenceZone[]>>;
}

function GeofenceManager({ geofences, setGeofences }: GeofenceManagerProps) {
  const [selectedGeofence, setSelectedGeofence] = useState<GeofenceZone | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGeofence, setNewGeofence] = useState({
    name: '',
    center: { lat: 40.7128, lng: -74.0060 },
    radius: 500,
    type: 'safe' as const,
    description: ''
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'safe': return 'text-green-400 bg-green-900 border-green-500';
      case 'warning': return 'text-yellow-400 bg-yellow-900 border-yellow-500';
      case 'danger': return 'text-red-400 bg-red-900 border-red-500';
      default: return 'text-gray-400 bg-gray-900 border-gray-500';
    }
  };

  const handleCreateGeofence = () => {
    const geofence: GeofenceZone = {
      id: (geofences.length + 1).toString(),
      name: newGeofence.name,
      center: newGeofence.center,
      radius: newGeofence.radius,
      type: newGeofence.type,
      active: true,
      description: newGeofence.description
    };

    setGeofences(prev => [...prev, geofence]);
    setShowCreateModal(false);
    setNewGeofence({
      name: '',
      center: { lat: 40.7128, lng: -74.0060 },
      radius: 500,
      type: 'safe',
      description: ''
    });
  };

  const toggleGeofenceStatus = (id: string) => {
    setGeofences(prev =>
      prev.map(geofence =>
        geofence.id === id ? { ...geofence, active: !geofence.active } : geofence
      )
    );
  };

  const deleteGeofence = (id: string) => {
    setGeofences(prev => prev.filter(geofence => geofence.id !== id));
    if (selectedGeofence?.id === id) {
      setSelectedGeofence(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Geofence Manager</h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Create Geofence</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Geofences List */}
        <div className="lg:col-span-2 space-y-4">
          {geofences.map((geofence) => (
            <div
              key={geofence.id}
              className={`bg-gray-800 rounded-lg p-4 border cursor-pointer transition-all hover:bg-gray-700 ${
                selectedGeofence?.id === geofence.id ? 'ring-2 ring-blue-400' : ''
              }`}
              onClick={() => setSelectedGeofence(geofence)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${geofence.active ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                  <h3 className="font-semibold">{geofence.name}</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs border ${getTypeColor(geofence.type)}`}>
                    {geofence.type.toUpperCase()}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleGeofenceStatus(geofence.id);
                    }}
                    className={`px-2 py-1 rounded text-xs transition-colors ${
                      geofence.active 
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-600 hover:bg-gray-700 text-white'
                    }`}
                  >
                    {geofence.active ? 'Active' : 'Inactive'}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {geofence.center.lat.toFixed(4)}, {geofence.center.lng.toFixed(4)}
                  </div>
                  <div>Radius: {geofence.radius}m</div>
                </div>
                <div className="flex space-x-2">
                  <Edit className="h-4 w-4 text-gray-400 hover:text-white cursor-pointer" />
                  <Trash2 
                    className="h-4 w-4 text-gray-400 hover:text-red-400 cursor-pointer" 
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteGeofence(geofence.id);
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Geofence Details */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Shield className="h-5 w-5 mr-2 text-blue-400" />
            Geofence Details
          </h3>
          
          {selectedGeofence ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg">{selectedGeofence.name}</h4>
                {selectedGeofence.description && (
                  <p className="text-gray-400 text-sm mt-1">{selectedGeofence.description}</p>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className={`px-2 py-1 rounded text-xs border ${getTypeColor(selectedGeofence.type)}`}>
                    {selectedGeofence.type.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={selectedGeofence.active ? 'text-green-400' : 'text-gray-400'}>
                    {selectedGeofence.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Radius:</span>
                  <span>{selectedGeofence.radius} meters</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Center:</span>
                  <span className="text-right">
                    {selectedGeofence.center.lat.toFixed(6)}<br/>
                    {selectedGeofence.center.lng.toFixed(6)}
                  </span>
                </div>
              </div>
              
              <div className="pt-4 space-y-2">
                <button
                  onClick={() => toggleGeofenceStatus(selectedGeofence.id)}
                  className={`w-full py-2 px-4 rounded transition-colors ${
                    selectedGeofence.active
                      ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {selectedGeofence.active ? 'Deactivate' : 'Activate'}
                </button>
                
                <button
                  onClick={() => deleteGeofence(selectedGeofence.id)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition-colors"
                >
                  Delete Geofence
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-8">
              <MapPin className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Select a geofence to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Map Placeholder */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Interactive Geofence Map</h3>
        <div className="bg-gray-700 rounded-lg h-96 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <MapPin className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>Interactive map showing all geofenced areas</p>
            <p className="text-sm mt-2">Click on map to create new geofence zones</p>
          </div>
        </div>
      </div>

      {/* Create Geofence Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Create New Geofence</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={newGeofence.name}
                  onChange={(e) => setNewGeofence(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Geofence name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Type
                </label>
                <select
                  value={newGeofence.type}
                  onChange={(e) => setNewGeofence(prev => ({ ...prev, type: e.target.value as any }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="safe">Safe Zone</option>
                  <option value="warning">Warning Zone</option>
                  <option value="danger">Danger Zone</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Radius (meters)
                </label>
                <input
                  type="number"
                  value={newGeofence.radius}
                  onChange={(e) => setNewGeofence(prev => ({ ...prev, radius: parseInt(e.target.value) }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  min="50"
                  max="5000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  value={newGeofence.description}
                  onChange={(e) => setNewGeofence(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  rows={2}
                  placeholder="Brief description"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateGeofence}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GeofenceManager;