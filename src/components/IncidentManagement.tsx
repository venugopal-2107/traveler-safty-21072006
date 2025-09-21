import React, { useState } from 'react';
import { AlertTriangle, Plus, Eye, Clock, MapPin, Users } from 'lucide-react';
import { Incident, Tourist } from '../types';

interface IncidentManagementProps {
  incidents: Incident[];
  setIncidents: React.Dispatch<React.SetStateAction<Incident[]>>;
  tourists: Tourist[];
}

function IncidentManagement({ incidents, setIncidents, tourists }: IncidentManagementProps) {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newIncident, setNewIncident] = useState({
    title: '',
    description: '',
    severity: 'medium' as const,
    touristId: '',
    location: { lat: 40.7128, lng: -74.0060 }
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-900 border-red-500';
      case 'high': return 'text-orange-400 bg-orange-900 border-orange-500';
      case 'medium': return 'text-yellow-400 bg-yellow-900 border-yellow-500';
      case 'low': return 'text-green-400 bg-green-900 border-green-500';
      default: return 'text-gray-400 bg-gray-900 border-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500';
      case 'active': return 'bg-orange-500';
      case 'responding': return 'bg-blue-500';
      case 'resolved': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const handleCreateIncident = () => {
    const incident: Incident = {
      id: (incidents.length + 1).toString(),
      title: newIncident.title,
      description: newIncident.description,
      severity: newIncident.severity,
      status: 'reported',
      location: newIncident.location,
      reportedAt: new Date().toISOString(),
      touristId: newIncident.touristId || undefined,
      responders: []
    };

    setIncidents(prev => [...prev, incident]);
    setShowCreateModal(false);
    setNewIncident({
      title: '',
      description: '',
      severity: 'medium',
      touristId: '',
      location: { lat: 40.7128, lng: -74.0060 }
    });
  };

  const updateIncidentStatus = (incidentId: string, newStatus: Incident['status']) => {
    setIncidents(prev =>
      prev.map(incident =>
        incident.id === incidentId ? { ...incident, status: newStatus } : incident
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Incident Management</h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Report Incident</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incidents List */}
        <div className="lg:col-span-2 space-y-4">
          {incidents.map((incident) => {
            const tourist = tourists.find(t => t.id === incident.touristId);
            return (
              <div
                key={incident.id}
                className={`bg-gray-800 rounded-lg p-4 border cursor-pointer transition-all hover:bg-gray-700 ${
                  selectedIncident?.id === incident.id ? 'ring-2 ring-blue-400' : ''
                }`}
                onClick={() => setSelectedIncident(incident)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(incident.status)}`}></div>
                    <h3 className="font-semibold">{incident.title}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs border ${getSeverityColor(incident.severity)}`}>
                    {incident.severity.toUpperCase()}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-3">{incident.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(incident.reportedAt).toLocaleTimeString()}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {incident.location.lat.toFixed(4)}, {incident.location.lng.toFixed(4)}
                    </div>
                    {tourist && (
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {tourist.name}
                      </div>
                    )}
                  </div>
                  <span className="capitalize">{incident.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Incident Details */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Eye className="h-5 w-5 mr-2 text-blue-400" />
            Incident Details
          </h3>
          
          {selectedIncident ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg">{selectedIncident.title}</h4>
                <p className="text-gray-400 text-sm mt-1">{selectedIncident.description}</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Severity:</span>
                  <span className={`px-2 py-1 rounded text-xs border ${getSeverityColor(selectedIncident.severity)}`}>
                    {selectedIncident.severity.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className="capitalize">{selectedIncident.status}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Reported:</span>
                  <span>{new Date(selectedIncident.reportedAt).toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Location:</span>
                  <span className="text-right">
                    {selectedIncident.location.lat.toFixed(4)}<br/>
                    {selectedIncident.location.lng.toFixed(4)}
                  </span>
                </div>
              </div>
              
              {selectedIncident.touristId && (
                <div>
                  <span className="text-gray-400">Tourist:</span>
                  <div className="mt-1 bg-gray-700 rounded p-2">
                    {(() => {
                      const tourist = tourists.find(t => t.id === selectedIncident.touristId);
                      return tourist ? (
                        <div>
                          <div className="font-medium">{tourist.name}</div>
                          <div className="text-sm text-gray-400">{tourist.nationality}</div>
                          <div className="text-xs text-blue-400">{tourist.blockchainId}</div>
                        </div>
                      ) : (
                        <div className="text-gray-400">Tourist not found</div>
                      );
                    })()}
                  </div>
                </div>
              )}
              
              <div>
                <span className="text-gray-400 block mb-2">Update Status:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => updateIncidentStatus(selectedIncident.id, 'active')}
                    className="bg-orange-600 hover:bg-orange-700 text-white py-1 px-2 rounded text-sm transition-colors"
                  >
                    Active
                  </button>
                  <button
                    onClick={() => updateIncidentStatus(selectedIncident.id, 'responding')}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-2 rounded text-sm transition-colors"
                  >
                    Responding
                  </button>
                  <button
                    onClick={() => updateIncidentStatus(selectedIncident.id, 'resolved')}
                    className="bg-green-600 hover:bg-green-700 text-white py-1 px-2 rounded text-sm col-span-2 transition-colors"
                  >
                    Resolved
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-8">
              <AlertTriangle className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Select an incident to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Incident Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Report New Incident</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newIncident.title}
                  onChange={(e) => setNewIncident(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Brief incident title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  value={newIncident.description}
                  onChange={(e) => setNewIncident(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  rows={3}
                  placeholder="Detailed description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Severity
                </label>
                <select
                  value={newIncident.severity}
                  onChange={(e) => setNewIncident(prev => ({ ...prev, severity: e.target.value as any }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Related Tourist (Optional)
                </label>
                <select
                  value={newIncident.touristId}
                  onChange={(e) => setNewIncident(prev => ({ ...prev, touristId: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select tourist</option>
                  {tourists.map(tourist => (
                    <option key={tourist.id} value={tourist.id}>
                      {tourist.name} ({tourist.nationality})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateIncident}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition-colors"
                >
                  Create Incident
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default IncidentManagement;