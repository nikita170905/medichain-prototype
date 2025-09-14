import React from 'react';
import { Stethoscope, Users, Calendar, FileText, Clock } from 'lucide-react';

const DoctorDashboard = ({ user, statistics }) => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Stethoscope className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Dr. {user?.name}</h1>
            <p className="text-blue-100">Medical Professional Dashboard</p>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-sm text-blue-100">License: MD-{Math.random().toString(36).substr(2, 8).toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Doctor-specific widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Patients */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">My Patients</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">45</div>
            <div className="text-sm text-gray-500">Active Patients</div>
            <div className="mt-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>New this week:</span>
                <span className="font-medium">3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Today's Schedule</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">8</div>
            <div className="text-sm text-gray-500">Appointments</div>
            <div className="mt-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Next:</span>
                <span className="font-medium">2:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Reviews */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Pending Reviews</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">12</div>
            <div className="text-sm text-gray-500">Reports to Review</div>
            <div className="mt-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Urgent:</span>
                <span className="font-medium text-red-600">2</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Patients</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-medical-green rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">JS</span>
              </div>
              <div>
                <div className="font-medium text-gray-800">John Smith</div>
                <div className="text-sm text-gray-600">Cardiology - Follow-up</div>
              </div>
            </div>
            <div className="text-sm text-gray-500">2 hours ago</div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-medical-green rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">MJ</span>
              </div>
              <div>
                <div className="font-medium text-gray-800">Mary Johnson</div>
                <div className="text-sm text-gray-600">General Medicine - New</div>
              </div>
            </div>
            <div className="text-sm text-gray-500">4 hours ago</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
