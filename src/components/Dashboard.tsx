import React, { useState, useEffect } from 'react';
import { Users, AlertTriangle, Shield, MapPin, TrendingUp, Clock, Smartphone } from 'lucide-react';
import { Tourist, Incident, AIAlert } from '../types';
import StatsCard from './shared/StatsCard';
import MapView from './shared/MapView';
import RecentActivity from './shared/RecentActivity';

interface DashboardProps {
  tourists: Tourist[];
  incidents: Incident[];
  aiAlerts: AIAlert[];
}

function Dashboard({ tourists, incidents, aiAlerts }: DashboardProps) {
  const [activeIncidents, setActiveIncidents] = useState(0);
  const [criticalAlerts, setCriticalAlerts] = useState(0);
  const [safetyScore, setSafetyScore] = useState(0);

  useEffect(() => {
    setActiveIncidents(incidents.filter(i => i.status === 'active' || i.status === 'responding').length);
    setCriticalAlerts(aiAlerts.filter(a => a.status === 'active' && a.confidence > 0.8).length);
    
    // Calculate safety score based on various factors
    const totalTourists = tourists.length;
    const safeTourists = tourists.filter(t => t.safetyStatus === 'safe').length;
    const score = totalTourists > 0 ? Math.round((safeTourists / totalTourists) * 100) : 100;
    setSafetyScore(score);
  }, [tourists, incidents, aiAlerts]);

  const safetyStatusCounts = {
    safe: tourists.filter(t => t.safetyStatus === 'safe').length,
    warning: tourists.filter(t => t.safetyStatus === 'warning').length,
    danger: tourists.filter(t => t.safetyStatus === 'danger').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Safety Monitoring Dashboard</h2>
        <div className="text-sm text-gray-400">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Tourists"
          value={tourists.length}
          icon={Users}
          color="blue"
          trend="+12%"
        />
        <StatsCard
          title="Active Incidents"
          value={activeIncidents}
          icon={AlertTriangle}
          color="red"
          trend={activeIncidents > 0 ? 'High Alert' : 'All Clear'}
        />
        <StatsCard
          title="AI Alerts"
          value={criticalAlerts}
          icon={Shield}
          color="yellow"
          trend={`${aiAlerts.length} total`}
        />
        <StatsCard
          title="Safety Score"
          value={`${safetyScore}%`}
          icon={TrendingUp}
          color="green"
          trend={safetyScore > 90 ? 'Excellent' : safetyScore > 70 ? 'Good' : 'Needs Attention'}
        />
      </div>

      {/* Safety Status Overview */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="h-5 w-5 mr-2 text-blue-400" />
          Tourist Safety Status
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-green-600 bg-opacity-20 border border-green-500 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{safetyStatusCounts.safe}</div>
            <div className="text-sm text-green-300">Safe</div>
          </div>
          <div className="bg-yellow-600 bg-opacity-20 border border-yellow-500 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400">{safetyStatusCounts.warning}</div>
            <div className="text-sm text-yellow-300">Warning</div>
          </div>
          <div className="bg-red-600 bg-opacity-20 border border-red-500 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-400">{safetyStatusCounts.danger}</div>
            <div className="text-sm text-red-300">Danger</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map View */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-blue-400" />
            Live Tourist Locations
          </h3>
          <MapView tourists={tourists} incidents={incidents} />
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2 text-blue-400" />
            Recent Activity
          </h3>
          <RecentActivity incidents={incidents} aiAlerts={aiAlerts} />
        </div>
      </div>

      {/* Mobile SOS Feature Highlight */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-lg p-6 border border-blue-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-600 rounded-full p-3">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Mobile SOS Feature</h3>
              <p className="text-blue-200">Shake your phone to trigger emergency alerts instantly</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-400">24/7</div>
            <div className="text-sm text-blue-300">Always Active</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2 text-blue-200">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Motion Detection Active</span>
          </div>
          <div className="flex items-center space-x-2 text-blue-200">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>GPS Location Tracking</span>
          </div>
          <div className="flex items-center space-x-2 text-blue-200">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Instant Emergency Response</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;