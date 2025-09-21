import React from 'react';
import { MapPin, AlertTriangle, Users } from 'lucide-react';
import { Tourist, Incident } from '../../types';

interface MapViewProps {
  tourists: Tourist[];
  incidents: Incident[];
}

function MapView({ tourists, incidents }: MapViewProps) {
  return (
    <div className="bg-gray-700 rounded-lg h-80 relative overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800"></div>
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      ></div>
      
      {/* Map Markers */}
      <div className="absolute inset-0 p-4">
        {/* Tourist Markers */}
        {tourists.map((tourist, index) => (
          <div
            key={tourist.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{
              left: `${20 + (index * 15) % 60}%`,
              top: `${20 + (index * 20) % 50}%`
            }}
          >
            <div className={`w-3 h-3 rounded-full border-2 border-white ${
              tourist.safetyStatus === 'safe' ? 'bg-green-500' :
              tourist.safetyStatus === 'warning' ? 'bg-yellow-500' :
              'bg-red-500'
            }`}>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  {tourist.name}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Incident Markers */}
        {incidents.map((incident, index) => (
          <div
            key={incident.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{
              left: `${30 + (index * 25) % 40}%`,
              top: `${60 + (index * 15) % 30}%`
            }}
          >
            <AlertTriangle className={`w-4 h-4 ${
              incident.severity === 'critical' ? 'text-red-500' :
              incident.severity === 'high' ? 'text-orange-500' :
              'text-yellow-500'
            }`} />
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                {incident.title}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-gray-800 bg-opacity-90 rounded p-2">
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Safe</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span>Warning</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span>Danger</span>
          </div>
          <div className="flex items-center space-x-1">
            <AlertTriangle className="w-3 h-3 text-orange-500" />
            <span>Incident</span>
          </div>
        </div>
      </div>
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-1">
        <button className="bg-gray-800 bg-opacity-90 text-white p-1 rounded hover:bg-gray-700 transition-colors">
          <MapPin className="w-4 h-4" />
        </button>
        <button className="bg-gray-800 bg-opacity-90 text-white p-1 rounded hover:bg-gray-700 transition-colors">
          <Users className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default MapView;