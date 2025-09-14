import React from 'react';
import { Users, TrendingUp, Shield, CheckCircle } from 'lucide-react';

const PatientRecordsWidget = ({ statistics }) => {
  const { totalPatients, verifiedPatients, verificationProgress } = statistics;

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Users className="text-medical-green" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">Patient Records</h3>
        </div>
        <div className="flex items-center space-x-1">
          <Shield className="text-blue-500" size={16} />
          <span className="text-xs text-blue-600 font-medium">Blockchain Verified</span>
        </div>
      </div>
      
      <div className="text-center mb-4">
        <div className="text-3xl font-bold text-gray-800 mb-1">{totalPatients}</div>
        <div className="text-sm text-gray-500">Total Patients</div>
      </div>

      {/* Verification Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Verified Records</span>
          <span>{verificationProgress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-medical-green h-2 rounded-full transition-all duration-500"
            style={{ width: `${verificationProgress}%` }}
          ></div>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CheckCircle className="text-green-500" size={16} />
            <span className="text-sm text-gray-600">Verified</span>
          </div>
          <span className="text-sm font-medium text-gray-800">{verifiedPatients}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-gray-300"></div>
            <span className="text-sm text-gray-600">Pending</span>
          </div>
          <span className="text-sm font-medium text-gray-800">{totalPatients - verifiedPatients}</span>
        </div>
      </div>

      {/* Blockchain Status */}
      <div className="mt-4 p-3 bg-green-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <Shield className="text-green-600" size={16} />
          <span className="text-sm text-green-700 font-medium">
            {verifiedPatients} patients cryptographically secured
          </span>
        </div>
      </div>
    </div>
  );
};

export default PatientRecordsWidget;
