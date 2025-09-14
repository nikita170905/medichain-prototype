import React from 'react';
import { Receipt, TrendingUp, TrendingDown, FileCheck, Clock } from 'lucide-react';

const InsuranceClaimsWidget = ({ statistics }) => {
  const { approvedClaims, pendingClaims, rejectedClaims, totalClaims } = statistics;

  const claimsData = [
    {
      type: 'Approved',
      count: approvedClaims,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-500',
      trend: 'up',
      change: 14
    },
    {
      type: 'Pending',
      count: pendingClaims,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-500',
      trend: 'down',
      change: 12
    },
    {
      type: 'Rejected',
      count: rejectedClaims,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-500',
      trend: 'down',
      change: 8
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Receipt className="text-medical-green" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">Insurance Claims</h3>
        </div>
        <div className="flex items-center space-x-1">
          <FileCheck className="text-blue-500" size={16} />
          <span className="text-xs text-blue-600 font-medium">Smart Contract</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {claimsData.map((claim, index) => (
          <div key={index} className={`p-3 rounded-lg ${claim.bgColor}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">{claim.type}</span>
              <div className="flex items-center space-x-1">
                {claim.trend === 'up' ? (
                  <TrendingUp className="text-green-500" size={14} />
                ) : (
                  <TrendingDown className="text-red-500" size={14} />
                )}
                <span className={`text-xs font-medium ${claim.color}`}>
                  {claim.change}% vs last month
                </span>
              </div>
            </div>
            
            <div className="text-xl font-bold text-gray-800 mb-1">{claim.count}</div>
            
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full ${
                  claim.type === 'Approved' ? 'bg-green-500' : 
                  claim.type === 'Pending' ? 'bg-orange-500' : 'bg-red-500'
                }`}
                style={{ 
                  width: `${(claim.count / Math.max(...claimsData.map(c => c.count))) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <FileCheck className="text-blue-500" size={16} />
          <span className="text-sm text-blue-700 font-medium">Smart Contracts Active</span>
        </div>
        <div className="text-xs text-blue-600 mt-1">
          All claims processed through blockchain smart contracts
        </div>
      </div>
    </div>
  );
};

export default InsuranceClaimsWidget;
