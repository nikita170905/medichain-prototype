import React from 'react';
import { Settings, Users, Shield, BarChart3, AlertCircle, TrendingUp } from 'lucide-react';

const AdminDashboard = ({ user, statistics }) => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Settings className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-300">System Administration & Monitoring</p>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-sm text-gray-300">Welcome, {user?.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin-specific widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* System Health */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">System Health</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">99.9%</div>
            <div className="text-sm text-gray-500">Uptime</div>
            <div className="mt-4 p-2 bg-green-50 rounded-lg">
              <div className="text-xs text-green-700 font-medium">All systems operational</div>
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Total Users</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">1,247</div>
            <div className="text-sm text-gray-500">Registered Users</div>
            <div className="mt-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Active today:</span>
                <span className="font-medium">89</span>
              </div>
            </div>
          </div>
        </div>

        {/* Blockchain Status */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Blockchain</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">{statistics.verificationProgress}%</div>
            <div className="text-sm text-gray-500">Records Verified</div>
            <div className="mt-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Total records:</span>
                <span className="font-medium">{statistics.totalRecords}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Alerts</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">3</div>
            <div className="text-sm text-gray-500">Active Alerts</div>
            <div className="mt-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Critical:</span>
                <span className="font-medium text-red-600">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent System Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <TrendingUp className="text-green-600" size={16} />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800">New user registration</div>
                <div className="text-xs text-gray-600">Dr. Sarah Wilson - 2 minutes ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <Shield className="text-blue-600" size={16} />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800">Blockchain sync completed</div>
                <div className="text-xs text-gray-600">15 minutes ago</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
              <AlertCircle className="text-orange-600" size={16} />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800">High memory usage detected</div>
                <div className="text-xs text-gray-600">1 hour ago</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Patients:</span>
              <span className="font-medium">{statistics.totalPatients}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Verified Records:</span>
              <span className="font-medium text-green-600">{statistics.verifiedRecords}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Claims Processed:</span>
              <span className="font-medium">{statistics.totalClaims}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">System Load:</span>
              <span className="font-medium text-green-600">23%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
