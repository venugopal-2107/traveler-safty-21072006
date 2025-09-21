import React, { useState } from 'react';
import { Shield, Eye, Camera, Brain, AlertTriangle } from 'lucide-react';
import { AIAlert } from '../types';

interface AIMonitoringProps {
  aiAlerts: AIAlert[];
  setAiAlerts: React.Dispatch<React.SetStateAction<AIAlert[]>>;
}

function AIMonitoring({ aiAlerts, setAiAlerts }: AIMonitoringProps) {
  const [selectedAlert, setSelectedAlert] = useState<AIAlert | null>(null);
  const [activeCamera, setActiveCamera] = useState('CAM_001');

  const getAlertTypeColor = (type: string) => {
    switch (type) {
      case 'suspicious_behavior': return 'text-red-400 bg-red-900 border-red-500';
      case 'abandoned_object': return 'text-orange-400 bg-orange-900 border-orange-500';
      case 'crowd_density': return 'text-yellow-400 bg-yellow-900 border-yellow-500';
      case 'unauthorized_access': return 'text-purple-400 bg-purple-900 border-purple-500';
      default: return 'text-gray-400 bg-gray-900 border-gray-500';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-red-400';
    if (confidence >= 0.7) return 'text-orange-400';
    if (confidence >= 0.5) return 'text-yellow-400';
    return 'text-green-400';
  };

  const updateAlertStatus = (alertId: string, newStatus: AIAlert['status']) => {
    setAiAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, status: newStatus } : alert
      )
    );
  };

  const cameras = [
    'CAM_001', 'CAM_002', 'CAM_003', 'CAM_004', 'CAM_005',
    'CAM_006', 'CAM_007', 'CAM_008', 'CAM_009', 'CAM_010',
    'CAM_011', 'CAM_012'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">AI Surveillance Monitoring</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">AI System Online</span>
          </div>
          <div className="text-sm text-gray-400">
            {aiAlerts.filter(a => a.status === 'active').length} Active Alerts
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Camera Grid */}
        <div className="lg:col-span-3 space-y-6">
          {/* Camera Feeds */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Camera className="h-5 w-5 mr-2 text-blue-400" />
              Live Camera Feeds
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
              {cameras.slice(0, 6).map((camera) => (
                <div
                  key={camera}
                  className={`aspect-video bg-gray-700 rounded-lg flex items-center justify-center cursor-pointer transition-all ${
                    activeCamera === camera ? 'ring-2 ring-blue-400' : ''
                  }`}
                  onClick={() => setActiveCamera(camera)}
                >
                  <div className="text-center">
                    <Camera className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <div className="text-xs text-gray-400">{camera}</div>
                    <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1"></div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Main Camera View */}
            <div className="aspect-video bg-gray-700 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Eye className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <div className="text-lg font-semibold">{activeCamera}</div>
                <div className="text-sm text-gray-400">Live Feed - AI Analysis Active</div>
                <div className="flex items-center justify-center mt-2 space-x-2">
                  <Brain className="h-4 w-4 text-blue-400" />
                  <span className="text-xs text-blue-400">AI Processing</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Analysis Dashboard */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Brain className="h-5 w-5 mr-2 text-purple-400" />
              AI Analysis Dashboard
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-400">12</div>
                <div className="text-sm text-gray-400">Active Cameras</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">847</div>
                <div className="text-sm text-gray-400">Objects Tracked</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-yellow-400">{aiAlerts.length}</div>
                <div className="text-sm text-gray-400">Total Alerts</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-purple-400">96%</div>
                <div className="text-sm text-gray-400">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="space-y-6">
          {/* Active Alerts */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-red-400" />
              Active Alerts
            </h3>
            
            <div className="space-y-3">
              {aiAlerts.filter(alert => alert.status === 'active').map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded border cursor-pointer transition-all hover:bg-opacity-50 ${
                    getAlertTypeColor(alert.type)
                  } ${selectedAlert?.id === alert.id ? 'ring-2 ring-blue-400' : ''}`}
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium">
                      {alert.type.replace('_', ' ').toUpperCase()}
                    </span>
                    <span className={`text-xs font-bold ${getConfidenceColor(alert.confidence)}`}>
                      {Math.round(alert.confidence * 100)}%
                    </span>
                  </div>
                  <p className="text-sm">{alert.description}</p>
                  <div className="text-xs mt-2 opacity-75">
                    {alert.cameraId} • {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alert Details */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-blue-400" />
              Alert Details
            </h3>
            
            {selectedAlert ? (
              <div className="space-y-4">
                <div>
                  <span className={`px-2 py-1 rounded text-xs border ${getAlertTypeColor(selectedAlert.type)}`}>
                    {selectedAlert.type.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                
                <div>
                  <p className="text-sm">{selectedAlert.description}</p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Confidence:</span>
                    <span className={getConfidenceColor(selectedAlert.confidence)}>
                      {Math.round(selectedAlert.confidence * 100)}%
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-400">Camera:</span>
                    <span>{selectedAlert.cameraId}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-400">Time:</span>
                    <span>{new Date(selectedAlert.timestamp).toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location:</span>
                    <span className="text-right">
                      {selectedAlert.location.lat.toFixed(4)}<br/>
                      {selectedAlert.location.lng.toFixed(4)}
                    </span>
                  </div>
                </div>
                
                <div className="pt-4 space-y-2">
                  <button
                    onClick={() => updateAlertStatus(selectedAlert.id, 'investigating')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-sm transition-colors"
                  >
                    Start Investigation
                  </button>
                  
                  <button
                    onClick={() => updateAlertStatus(selectedAlert.id, 'false_positive')}
                    className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded text-sm transition-colors"
                  >
                    Mark as False Positive
                  </button>
                  
                  <button
                    onClick={() => updateAlertStatus(selectedAlert.id, 'resolved')}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded text-sm transition-colors"
                  >
                    Mark as Resolved
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-8">
                <Eye className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Select an alert to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIMonitoring;