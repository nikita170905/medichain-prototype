import React from 'react';
import { User, FileText, Calendar, Shield } from 'lucide-react';

const PatientDashboard = ({ user, statistics }) => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-medical-green to-green-600 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <User className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
            <p className="text-green-100">Your medical records are securely stored on the blockchain</p>
            <div className="flex items-center space-x-2 mt-2">
              <Shield className="text-green-200" size={16} />
              <span className="text-sm text-green-100">Blockchain ID: {user?.blockchainId?.slice(0, 10)}...</span>
            </div>
          </div>
        </div>
      </div>

      {/* Patient-specific widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Records */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">My Medical Records</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">12</div>
            <div className="text-sm text-gray-500">Total Records</div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <div className="flex items-center justify-center space-x-2">
                <Shield className="text-green-600" size={16} />
                <span className="text-sm text-green-700 font-medium">All records verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Upcoming Appointments</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-800">Dr. Smith - Cardiology</div>
                <div className="text-sm text-gray-600">Tomorrow, 2:00 PM</div>
              </div>
              <div className="text-sm text-blue-600 font-medium">Confirmed</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-800">Dr. Johnson - General</div>
                <div className="text-sm text-gray-600">Next Week, 10:00 AM</div>
              </div>
              <div className="text-sm text-gray-600 font-medium">Pending</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <Shield className="text-green-600" size={16} />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800">Blood test results verified</div>
              <div className="text-xs text-gray-600">2 hours ago</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
            <FileText className="text-blue-600" size={16} />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800">Prescription updated</div>
              <div className="text-xs text-gray-600">1 day ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
