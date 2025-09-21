import React from 'react';
import { Clock, AlertTriangle, Shield, MapPin } from 'lucide-react';
import { Incident, AIAlert } from '../../types';

interface RecentActivityProps {
  incidents: Incident[];
  aiAlerts: AIAlert[];
}

function RecentActivity({ incidents, aiAlerts }: RecentActivityProps) {
  // Combine and sort activities by timestamp
  const activities = [
    ...incidents.map(incident => ({
      id: `incident-${incident.id}`,
      type: 'incident' as const,
      title: incident.title,
      description: incident.description,
      timestamp: incident.reportedAt,
      severity: incident.severity,
      location: incident.location
    })),
    ...aiAlerts.map(alert => ({
      id: `alert-${alert.id}`,
      type: 'ai-alert' as const,
      title: alert.type.replace('_', ' ').toUpperCase(),
      description: alert.description,
      timestamp: alert.timestamp,
      severity: alert.confidence > 0.8 ? 'high' : 'medium',
      location: alert.location
    }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
   .slice(0, 8);

  const getActivityIcon = (type: string, severity: string) => {
    if (type === 'incident') {
      return <AlertTriangle className={`w-4 h-4 ${
        severity === 'critical' ? 'text-red-400' :
        severity === 'high' ? 'text-orange-400' :
        'text-yellow-400'
      }`} />;
    } else {
      return <Shield className="w-4 h-4 text-blue-400" />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="space-y-3">
      {activities.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No recent activity</p>
        </div>
      ) : (
        activities.map((activity) => (
          <div key={activity.id} className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition-colors">
            <div className="flex items-start space-x-3">
              <div className="mt-1">
                {getActivityIcon(activity.type, activity.severity)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-white truncate">
                      {activity.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                      {activity.description}
                    </p>
                  </div>
                  
                  <div className="ml-2 flex-shrink-0">
                    <span className={`inline-flex items-center px-2 py-1 rounded text-xs ${
                      activity.severity === 'critical' || activity.severity === 'high' 
                        ? 'bg-red-900 text-red-200' 
                        : 'bg-yellow-900 text-yellow-200'
                    }`}>
                      {activity.type === 'ai-alert' ? 'AI' : activity.severity.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {getTimeAgo(activity.timestamp)}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {activity.location.lat.toFixed(4)}, {activity.location.lng.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default RecentActivity;