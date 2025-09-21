export interface Tourist {
  id: string;
  name: string;
  blockchainId: string;
  nationality: string;
  checkinTime: string;
  location: Location;
  safetyStatus: 'safe' | 'warning' | 'danger';
  emergencyContact: string;
  biometricHash?: string;
  healthInfo?: string;
  travelInsurance?: string;
}

export interface Location {
  lat: number;
  lng: number;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'reported' | 'active' | 'responding' | 'resolved';
  location: Location;
  reportedAt: string;
  touristId?: string;
  responders: string[];
  updates?: IncidentUpdate[];
}

export interface IncidentUpdate {
  id: string;
  message: string;
  timestamp: string;
  author: string;
}

export interface GeofenceZone {
  id: string;
  name: string;
  center: Location;
  radius: number;
  type: 'safe' | 'warning' | 'danger';
  active: boolean;
  description?: string;
}

export interface AIAlert {
  id: string;
  type: 'suspicious_behavior' | 'abandoned_object' | 'crowd_density' | 'unauthorized_access';
  confidence: number;
  description: string;
  location: Location;
  timestamp: string;
  cameraId: string;
  status: 'active' | 'investigating' | 'resolved' | 'false_positive';
  imageUrl?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  available: boolean;
}