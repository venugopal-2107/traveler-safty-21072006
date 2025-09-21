import React, { useState } from 'react';
import { User, Shield, Camera, FileText, Save, QrCode } from 'lucide-react';
import { Tourist } from '../types';

interface TouristRegistrationProps {
  tourists: Tourist[];
  setTourists: React.Dispatch<React.SetStateAction<Tourist[]>>;
}

function TouristRegistration({ tourists, setTourists }: TouristRegistrationProps) {
  const [formData, setFormData] = useState({
    name: '',
    nationality: '',
    emergencyContact: '',
    healthInfo: '',
    travelInsurance: ''
  });
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [blockchainRegistration, setBlockchainRegistration] = useState(false);

  const generateBlockchainId = () => {
    const chars = '0123456789abcdef';
    let result = '0x';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleBiometricScan = () => {
    setBiometricScanning(true);
    // Simulate biometric scanning
    setTimeout(() => {
      setBiometricScanning(false);
      alert('Biometric data captured successfully!');
    }, 3000);
  };

  const handleBlockchainRegistration = () => {
    setBlockchainRegistration(true);
    // Simulate blockchain registration
    setTimeout(() => {
      setBlockchainRegistration(false);
      alert('Digital ID created on blockchain!');
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTourist: Tourist = {
      id: (tourists.length + 1).toString(),
      name: formData.name,
      blockchainId: generateBlockchainId(),
      nationality: formData.nationality,
      checkinTime: new Date().toISOString(),
      location: { lat: 40.7128 + Math.random() * 0.1, lng: -74.0060 + Math.random() * 0.1 },
      safetyStatus: 'safe',
      emergencyContact: formData.emergencyContact,
      healthInfo: formData.healthInfo,
      travelInsurance: formData.travelInsurance
    };

    setTourists(prev => [...prev, newTourist]);
    
    // Reset form
    setFormData({
      name: '',
      nationality: '',
      emergencyContact: '',
      healthInfo: '',
      travelInsurance: ''
    });

    alert('Tourist registered successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Tourist Registration</h2>
        <div className="text-sm text-gray-400">
          Secure blockchain-based identity registration
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Registration Form */}
        <div className="lg:col-span-2 bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <User className="h-5 w-5 mr-2 text-blue-400" />
            Tourist Information
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Nationality *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nationality}
                  onChange={(e) => setFormData(prev => ({ ...prev, nationality: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter nationality"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Emergency Contact *
              </label>
              <input
                type="text"
                required
                value={formData.emergencyContact}
                onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="+1-555-0123"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Health Information (Optional)
              </label>
              <textarea
                value={formData.healthInfo}
                onChange={(e) => setFormData(prev => ({ ...prev, healthInfo: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                rows={3}
                placeholder="Any medical conditions, allergies, medications..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Travel Insurance (Optional)
              </label>
              <input
                type="text"
                value={formData.travelInsurance}
                onChange={(e) => setFormData(prev => ({ ...prev, travelInsurance: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Insurance policy number"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Register Tourist
            </button>
          </form>
        </div>

        {/* Biometric & Blockchain */}
        <div className="space-y-6">
          {/* Biometric Scanning */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Camera className="h-5 w-5 mr-2 text-green-400" />
              Biometric Verification
            </h3>
            
            <div className="space-y-4">
              <div className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="mb-3">
                  {biometricScanning ? (
                    <div className="animate-pulse">
                      <Camera className="h-12 w-12 mx-auto text-green-400 mb-2" />
                      <div className="text-sm text-green-400">Scanning...</div>
                    </div>
                  ) : (
                    <>
                      <Camera className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                      <div className="text-sm text-gray-400">Ready to scan</div>
                    </>
                  )}
                </div>
                
                <button
                  onClick={handleBiometricScan}
                  disabled={biometricScanning}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  {biometricScanning ? 'Scanning...' : 'Start Biometric Scan'}
                </button>
              </div>
              
              <div className="text-xs text-gray-400">
                Captures facial recognition and fingerprint data for secure identification
              </div>
            </div>
          </div>

          {/* Blockchain Registration */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-blue-400" />
              Blockchain Digital ID
            </h3>
            
            <div className="space-y-4">
              <div className="bg-gray-700 rounded-lg p-4 text-center">
                <div className="mb-3">
                  {blockchainRegistration ? (
                    <div className="animate-spin">
                      <Shield className="h-12 w-12 mx-auto text-blue-400 mb-2" />
                      <div className="text-sm text-blue-400">Creating...</div>
                    </div>
                  ) : (
                    <>
                      <QrCode className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                      <div className="text-sm text-gray-400">Ready to create</div>
                    </>
                  )}
                </div>
                
                <button
                  onClick={handleBlockchainRegistration}
                  disabled={blockchainRegistration}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  {blockchainRegistration ? 'Creating ID...' : 'Create Digital ID'}
                </button>
              </div>
              
              <div className="text-xs text-gray-400">
                Creates immutable digital identity on blockchain for secure verification
              </div>
            </div>
          </div>

          {/* Recent Registrations */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-yellow-400" />
              Recent Registrations
            </h3>
            
            <div className="space-y-2">
              {tourists.slice(-3).reverse().map((tourist) => (
                <div key={tourist.id} className="bg-gray-700 rounded p-3">
                  <div className="text-sm font-medium">{tourist.name}</div>
                  <div className="text-xs text-gray-400">{tourist.nationality}</div>
                  <div className="text-xs text-blue-400 font-mono">{tourist.blockchainId}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TouristRegistration;