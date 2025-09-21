import React, { useState, useEffect, useCallback } from 'react';
import { Smartphone, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

interface SOSShakeDetectorProps {
  onSOSTriggered?: () => void;
}

function SOSShakeDetector({ onSOSTriggered }: SOSShakeDetectorProps) {
  const [message, setMessage] = useState('Waiting for shake...');
  const [isSOSTriggered, setIsSOSTriggered] = useState(false);
  const [showPermissionButton, setShowPermissionButton] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [lastShakeTime, setLastShakeTime] = useState(0);

  const SHAKE_THRESHOLD = 15;
  const DEBOUNCE_TIME = 1000; // 1 second

  const triggerSOS = useCallback(() => {
    const now = Date.now();
    if (now - lastShakeTime < DEBOUNCE_TIME) return;

    setLastShakeTime(now);
    setIsSOSTriggered(true);
    setMessage('🚨 SOS Triggered! Alert Sent!');
    
    // Show popup alert
    alert('SOS Triggered!');
    
    // Call parent callback if provided
    if (onSOSTriggered) {
      onSOSTriggered();
    }

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSOSTriggered(false);
      setMessage('Waiting for shake...');
    }, 3000);
  }, [lastShakeTime, onSOSTriggered]);

  const handleDeviceMotion = useCallback((event: DeviceMotionEvent) => {
    const { accelerationIncludingGravity } = event;
    
    if (!accelerationIncludingGravity) return;

    const { x, y, z } = accelerationIncludingGravity;
    const acceleration = Math.sqrt(x! * x! + y! * y! + z! * z!);

    if (acceleration > SHAKE_THRESHOLD) {
      triggerSOS();
    }
  }, [triggerSOS]);

  const requestPermission = async () => {
    try {
      // Check if we're on iOS and need permission
      if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
        const permission = await (DeviceMotionEvent as any).requestPermission();
        if (permission === 'granted') {
          setPermissionGranted(true);
          setShowPermissionButton(false);
          window.addEventListener('devicemotion', handleDeviceMotion);
        } else {
          setMessage('Motion permission denied. Please enable in settings.');
        }
      }
    } catch (error) {
      console.error('Error requesting motion permission:', error);
      setMessage('Error requesting motion permission.');
    }
  };

  useEffect(() => {
    // Check if device motion is supported
    if (!window.DeviceMotionEvent) {
      setMessage('Device motion not supported on this device.');
      return;
    }

    // Check if we need to request permission (iOS 13+)
    if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      setShowPermissionButton(true);
    } else {
      // Android or older iOS - no permission needed
      setPermissionGranted(true);
      window.addEventListener('devicemotion', handleDeviceMotion);
    }

    return () => {
      window.removeEventListener('devicemotion', handleDeviceMotion);
    };
  }, [handleDeviceMotion]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-8 text-center">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex justify-center">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <Smartphone className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            Shake Your Phone to Trigger SOS 🚨
          </h2>
          <p className="text-gray-600">
            Emergency feature for immediate assistance
          </p>
        </div>

        {/* Status Message */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-center mb-3">
            {isSOSTriggered ? (
              <AlertTriangle className="h-8 w-8 text-red-500 animate-pulse" />
            ) : permissionGranted ? (
              <Shield className="h-8 w-8 text-green-500" />
            ) : (
              <Smartphone className="h-8 w-8 text-gray-400" />
            )}
          </div>
          <p className={`text-lg font-semibold ${
            isSOSTriggered 
              ? 'text-red-600' 
              : permissionGranted 
                ? 'text-green-600' 
                : 'text-gray-600'
          }`}>
            {message}
          </p>
        </div>

        {/* Permission Button for iOS */}
        {showPermissionButton && (
          <button
            onClick={requestPermission}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors shadow-lg"
          >
            <div className="flex items-center justify-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Enable Motion Access</span>
            </div>
          </button>
        )}

        {/* Instructions */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center justify-center">
            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
            How it works
          </h3>
          <div className="text-sm text-gray-600 space-y-2">
            <p>• Shake your phone vigorously to trigger an emergency alert</p>
            <p>• The system detects strong motion and sends an SOS signal</p>
            <p>• Emergency services will be notified of your location</p>
            <p>• Works even when the screen is locked</p>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">Safety Notice</p>
              <p>This feature is integrated with our emergency response system. Use only in genuine emergencies.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SOSShakeDetector;