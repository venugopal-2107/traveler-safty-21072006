import React, { useState, useEffect } from 'react';
import { Shield, Users, AlertTriangle, MapPin, Activity, Bell, Settings, Search, Smartphone } from 'lucide-react';
import Dashboard from './components/Dashboard';
import TouristRegistration from './components/TouristRegistration';
import IncidentManagement from './components/IncidentManagement';
import GeofenceManager from './components/GeofenceManager';
import AIMonitoring from './components/AIMonitoring';
import EmergencyResponse from './components/EmergencyResponse';
import SOSShakeDetector from './components/SOSShakeDetector';
import { Tourist, Incident, GeofenceZone, AIAlert } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [geofences, setGeofences] = useState<GeofenceZone[]>([]);
  const [aiAlerts, setAiAlerts] = useState<AIAlert[]>([]);
  const [notifications, setNotifications] = useState(0);

  const handleSOSTriggered = () => {
    // Create a new critical incident when SOS is triggered
    const sosIncident: Incident = {
      id: (incidents.length + 1).toString(),
      title: 'SOS Alert - Mobile Shake Detection',
      description: 'Emergency SOS triggered via mobile shake detection',
      severity: 'critical',
      status: 'active',
      location: { lat: 40.7128 + Math.random() * 0.01, lng: -74.0060 + Math.random() * 0.01 },
      reportedAt: new Date().toISOString(),
      responders: ['Emergency Unit 1', 'Mobile Response Team']
    };
    
    setIncidents(prev => [...prev, sosIncident]);
    setNotifications(prev => prev + 1);
  };

  useEffect(() => {
    // Initialize with mock data
    const mockTourists: Tourist[] = [
      {
        id: '1',
        name: 'venu gopal',
        blockchainId: '0x7a4b...8f2c',
        nationality: 'indian',
        checkinTime: new Date().toISOString(),
        location: { lat: 40.7128, lng: -74.0060 },
        safetyStatus: 'safe',
        emergencyContact: '91-9951577891'
      },
      {
        id: '2',
        name: 'Anusha',
        blockchainId: '0x3e8f...1a9d',
        nationality: 'Indian',
        checkinTime: new Date(Date.now() - 3600000).toISOString(),
        location: { lat: 40.7589, lng: -73.9851 },
        safetyStatus: 'warning',
        emergencyContact: '91-7075519474'
      },
      {
        id: '3',
        name: 'Yuki Tanaka',
        blockchainId: '0x9b2d...4e7f',
        nationality: 'Japan',
        checkinTime: new Date(Date.now() - 7200000).toISOString(),
        location: { lat: 40.7488, lng: -73.9857 },
        safetyStatus: 'danger',
        emergencyContact: '+81-90-1234-5678'
      }
    ];

    const mockIncidents: Incident[] = [
      {
        id: '1',
        title: 'Tourist Lost in oxygen park',
        description: 'Tourist reported missing near Bethesda Fountain',
        severity: 'high',
        status: 'active',
        location: { lat: 40.7794, lng: -73.9632 },
        reportedAt: new Date().toISOString(),
        touristId: '3',
        responders: ['Unit 12', 'Unit 5']
      },
      {
        id: '2',
        title: 'Medical Emergency - Times Square',
        description: 'Tourist experiencing chest pain',
        severity: 'critical',
        status: 'responding',
        location: { lat: 40.7580, lng: -73.9855 },
        reportedAt: new Date(Date.now() - 900000).toISOString(),
        touristId: '2',
        responders: ['Ambulance 7', 'NYPD Unit 14']
      }
    ];

    const mockGeofences: GeofenceZone[] = [
      {
        id: '1',
        name: 'Times Square Safe Zone',
        center: { lat: 40.7580, lng: -73.9855 },
        radius: 500,
        type: 'safe',
        active: true
      },
      {
        id: '2',
        name: 'Construction Warning Area',
        center: { lat: 40.7505, lng: -73.9934 },
        radius: 200,
        type: 'warning',
        active: true
      },
      {
        id: '3',
        name: 'High Crime Alert Zone',
        center: { lat: 40.7282, lng: -73.9942 },
        radius: 300,
        type: 'danger',
        active: true
      }
    ];

    const mockAIAlerts: AIAlert[] = [
      {
        id: '1',
        type: 'suspicious_behavior',
        confidence: 0.87,
        description: 'Unusual crowd gathering detected',
        location: { lat: 40.7614, lng: -73.9776 },
        timestamp: new Date().toISOString(),
        cameraId: 'CAM_005',
        status: 'active'
      },
      {
        id: '2',
        type: 'abandoned_object',
        confidence: 0.92,
        description: 'Unattended bag detected for 15+ minutes',
        location: { lat: 40.7505, lng: -73.9934 },
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        cameraId: 'CAM_012',
        status: 'investigating'
      }
    ];

    setTourists(mockTourists);
    setIncidents(mockIncidents);
    setGeofences(mockGeofences);
    setAiAlerts(mockAIAlerts);
    setNotifications(mockIncidents.length + mockAIAlerts.filter(a => a.status === 'active').length);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'registration', label: 'Tourist Registration', icon: Users },
    { id: 'incidents', label: 'Incident Management', icon: AlertTriangle },
    { id: 'geofences', label: 'Geofence Manager', icon: MapPin },
    { id: 'ai-monitoring', label: 'AI Monitoring', icon: Shield },
    { id: 'emergency', label: 'Emergency Response', icon: Bell },
    { id: 'sos-mobile', label: 'Mobile SOS', icon: Smartphone }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard tourists={tourists} incidents={incidents} aiAlerts={aiAlerts} />;
      case 'registration':
        return <TouristRegistration tourists={tourists} setTourists={setTourists} />;
      case 'incidents':
        return <IncidentManagement incidents={incidents} setIncidents={setIncidents} tourists={tourists} />;
      case 'geofences':
        return <GeofenceManager geofences={geofences} setGeofences={setGeofences} />;
      case 'ai-monitoring':
        return <AIMonitoring aiAlerts={aiAlerts} setAiAlerts={setAiAlerts} />;
      case 'emergency':
        return <EmergencyResponse incidents={incidents} tourists={tourists} />;
      case 'sos-mobile':
        return <SOSShakeDetector onSOSTriggered={handleSOSTriggered} />;
      default:
        return <Dashboard tourists={tourists} incidents={incidents} aiAlerts={aiAlerts} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-blue-400" />
            <div>
              <h1 className="text-xl font-bold">Smart Tourist Safety System</h1>
              <p className="text-sm text-gray-400">AI-Powered Monitoring & Response</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search tourists, incidents..."
                className="bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            
            <div className="relative">
              <Bell className="h-6 w-6 text-gray-400" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </div>
            
            <Settings className="h-6 w-6 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-gray-800 h-screen sticky top-0">
          <div className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        activeTab === item.id
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;