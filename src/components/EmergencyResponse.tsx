import React, { useState } from 'react';
import { Bell, Phone, MapPin, Clock, Users, Zap } from 'lucide-react';
import { Incident, Tourist, EmergencyContact } from '../types';

interface EmergencyResponseProps {
  incidents: Incident[];
  tourists: Tourist[];
}

function EmergencyResponse({ incidents, tourists }: EmergencyResponseProps) {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [emergencyContacts] = useState<EmergencyContact[]>([
    {
      id: '1',
      name: 'Emergency team',
      role: 'Primary Response',
      phone: '7075519474',
      email: 'dispatch@emergency.gov',
      available: true
    },
    {
      id: '2',
      name: 'Tourist Police Unit',
      role: 'Tourist Safety',
      phone: '100',
      email: 'tourist.police@city.gov',
      available: true
    },
    {
      id: '3',
      name: 'Medical Response Team',
      role: 'Medical Emergency',
      phone: '108',
      email: 'medical@emergency.gov',
      available: true
    },
    {
      id: '4',
      name: 'rishi',
      role: 'Diplomatic Support',
      phone: '7815906526',
      email: 'embassy@diplomatic.gov',
      available: false
    }
  ]);

  const activeIncidents = incidents.filter(i => i.status === 'active' || i.status === 'responding');
  const criticalIncidents = incidents.filter(i => i.severity === 'critical');

  const initiateEmergencyResponse = (incident: Incident) => {
    alert(`Emergency response initiated for: ${incident.title}`);
  };

  const contactEmergencyService = (contact: EmergencyContact) => {
    alert(`Contacting ${contact.name} at ${contact.phone}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Emergency Response Center</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">Emergency System Active</span>
          </div>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Bell className="h-4 w-4" />
            <span>Emergency Alert</span>
          </button>
        </div>
      </div>

      {/* Emergency Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-red-900 bg-opacity-50 border border-red-500 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-400">{criticalIncidents.length}</div>
              <div className="text-sm text-red-300">Critical Incidents</div>
            </div>
            <Zap className="h-8 w-8 text-red-400" />
          </div>
        </div>

        <div className="bg-orange-900 bg-opacity-50 border border-orange-500 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-orange-400">{activeIncidents.length}</div>
              <div className="text-sm text-orange-300">Active Responses</div>
            </div>
            <Bell className="h-8 w-8 text-orange-400" />
          </div>
        </div>

        <div className="bg-blue-900 bg-opacity-50 border border-blue-500 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-400">{tourists.filter(t => t.safetyStatus === 'danger').length}</div>
              <div className="text-sm text-blue-300">Tourists at Risk</div>
            </div>
            <Users className="h-8 w-8 text-blue-400" />
          </div>
        </div>

        <div className="bg-green-900 bg-opacity-50 border border-green-500 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-green-400">4</div>
              <div className="text-sm text-green-300">Response Teams</div>
            </div>
            <Phone className="h-8 w-8 text-green-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Incidents */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold flex items-center">
            <Bell className="h-5 w-5 mr-2 text-red-400" />
            Active Emergency Incidents
          </h3>
          
          {activeIncidents.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center">
              <Bell className="h-16 w-16 mx-auto mb-4 text-gray-400 opacity-50" />
              <p className="text-gray-400">No active emergency incidents</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeIncidents.map((incident) => {
                const tourist = tourists.find(t => t.id === incident.touristId);
                const severityColor = incident.severity === 'critical' ? 'border-red-500 bg-red-900 bg-opacity-20' :
                                    incident.severity === 'high' ? 'border-orange-500 bg-orange-900 bg-opacity-20' :
                                    'border-yellow-500 bg-yellow-900 bg-opacity-20';
                
                return (
                  <div
                    key={incident.id}
                    className={`rounded-lg p-4 border cursor-pointer transition-all hover:bg-opacity-30 ${severityColor} ${
                      selectedIncident?.id === incident.id ? 'ring-2 ring-blue-400' : ''
                    }`}
                    onClick={() => setSelectedIncident(incident)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold">{incident.title}</h4>
                      <span className={`px-2 py-1 rounded text-xs ${
                        incident.severity === 'critical' ? 'bg-red-600 text-white' :
                        incident.severity === 'high' ? 'bg-orange-600 text-white' :
                        'bg-yellow-600 text-white'
                      }`}>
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
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          initiateEmergencyResponse(incident);
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs transition-colors"
                      >
                        Emergency Response
                      </button>
                    </div>
                    
                    {incident.responders.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-600">
                        <div className="text-xs text-gray-400">
                          Responders: {incident.responders.join(', ')}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Emergency Contacts & Response Tools */}
        <div className="space-y-6">
          {/* Emergency Contacts */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Phone className="h-5 w-5 mr-2 text-green-400" />
              Emergency Contacts
            </h3>
            
            <div className="space-y-3">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.id}
                  className={`p-3 rounded border transition-all ${
                    contact.available 
                      ? 'border-green-500 bg-green-900 bg-opacity-20' 
                      : 'border-gray-500 bg-gray-700 bg-opacity-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-medium">{contact.name}</div>
                      <div className="text-sm text-gray-400">{contact.role}</div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      contact.available ? 'bg-green-500' : 'bg-gray-500'
                    }`}></div>
                  </div>
                  
                  <div className="text-sm text-gray-300 mb-2">{contact.phone}</div>
                  
                  <button
                    onClick={() => contactEmergencyService(contact)}
                    disabled={!contact.available}
                    className={`w-full py-2 px-3 rounded text-sm transition-colors ${
                      contact.available
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {contact.available ? 'Contact Now' : 'Unavailable'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Response Actions */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-yellow-400" />
              Quick Actions
            </h3>
            
            <div className="space-y-2">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded transition-colors">
                Mass Emergency Alert
              </button>
              <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded transition-colors">
                Evacuate Area
              </button>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded transition-colors">
                Medical Emergency
              </button>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded transition-colors">
                Embassy Notification
              </button>
            </div>
          </div>

          {/* Selected Incident Details */}
          {selectedIncident && (
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Incident Details</h3>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium">{selectedIncident.title}</h4>
                  <p className="text-sm text-gray-400">{selectedIncident.description}</p>
                </div>
                
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="capitalize">{selectedIncident.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Severity:</span>
                    <span className="capitalize">{selectedIncident.severity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Reported:</span>
                    <span>{new Date(selectedIncident.reportedAt).toLocaleString()}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => initiateEmergencyResponse(selectedIncident)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition-colors"
                >
                  Escalate Response
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmergencyResponse;