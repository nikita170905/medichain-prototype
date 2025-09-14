import React from 'react';
import { Shield, DollarSign, FileCheck, TrendingUp, AlertTriangle } from 'lucide-react';

const InsuranceDashboard = ({ user, statistics }) => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Shield className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-purple-100">Insurance Provider Dashboard</p>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-sm text-purple-100">Provider ID: INS-{Math.random().toString(36).substr(2, 8).toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Insurance-specific widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Claims Overview */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileCheck className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Claims Overview</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Claims:</span>
              <span className="font-medium">{statistics.totalClaims}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Approved:</span>
              <span className="font-medium text-green-600">{statistics.approvedClaims}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pending:</span>
              <span className="font-medium text-orange-600">{statistics.pendingClaims}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rejected:</span>
              <span className="font-medium text-red-600">{statistics.rejectedClaims}</span>
            </div>
          </div>
        </div>

        {/* Financial Summary */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <DollarSign className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Financial Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">$2.4M</div>
              <div className="text-sm text-gray-500">Total Claims Paid</div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">This Month:</span>
              <span className="font-medium">$180K</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Savings:</span>
              <span className="font-medium text-green-600">$45K</span>
            </div>
          </div>
        </div>

        {/* Smart Contracts */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="text-medical-green" size={20} />
            <h3 className="text-lg font-semibold text-gray-800">Smart Contracts</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
              <span className="text-sm text-gray-700">Active Contracts:</span>
              <span className="text-sm font-medium text-green-600">24</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
              <span className="text-sm text-gray-700">Auto-Processed:</span>
              <span className="text-sm font-medium text-blue-600">18</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-orange-50 rounded-lg">
              <span className="text-sm text-gray-700">Manual Review:</span>
              <span className="text-sm font-medium text-orange-600">6</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Claims Activity */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Claims Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <FileCheck className="text-green-600" size={16} />
              <div>
                <div className="font-medium text-gray-800">Claim #CLM-12345678</div>
                <div className="text-sm text-gray-600">Auto-approved - $2,500</div>
              </div>
            </div>
            <div className="text-sm text-green-600 font-medium">Approved</div>
          </div>
          <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="text-orange-600" size={16} />
              <div>
                <div className="font-medium text-gray-800">Claim #CLM-87654321</div>
                <div className="text-sm text-gray-600">Pending review - $5,200</div>
              </div>
            </div>
            <div className="text-sm text-orange-600 font-medium">Pending</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsuranceDashboard;
