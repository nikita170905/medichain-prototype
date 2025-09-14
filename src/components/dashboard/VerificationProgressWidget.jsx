import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { FileText, Shield, CheckCircle } from 'lucide-react';

const VerificationProgressWidget = ({ statistics }) => {
  const { verifiedRecords, totalRecords, verificationProgress } = statistics;

  const data = [
    { name: 'Verified', value: verifiedRecords, color: '#22c55e' },
    { name: 'Pending', value: totalRecords - verifiedRecords, color: '#f59e0b' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <FileText className="text-medical-green" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">Verification Progress</h3>
        </div>
        <Shield className="text-blue-500" size={20} />
      </div>

      <div className="flex items-center justify-center mb-6">
        <div className="relative w-40 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
                startAngle={90}
                endAngle={450}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value} records`, 'Count']}
                labelStyle={{ color: '#374151' }}
              />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Center text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-gray-800">{verificationProgress}%</div>
            <div className="text-xs text-gray-500 text-center">Verified</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-600">{item.name}</span>
            </div>
            <span className="text-sm font-medium text-gray-800">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-green-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <CheckCircle className="text-green-600" size={16} />
          <span className="text-sm text-green-700 font-medium">
            {verifiedRecords} records cryptographically secured
          </span>
        </div>
      </div>
    </div>
  );
};

export default VerificationProgressWidget;
