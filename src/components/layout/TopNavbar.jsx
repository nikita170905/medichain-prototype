import React from 'react';
import { Menu, Bell, Settings, Download, FileText, User, LogOut } from 'lucide-react';

const TopNavbar = ({ onMenuClick, user, lastUpdate = 'Jan 2024-Oct 2024', onLogout }) => {
  const handleExport = () => {
    // Simulate CSV export
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Patient Name,Blockchain ID,Status,Diagnosis\n" +
      "John Doe,0x1234...5678,Active,Cardiology\n" +
      "Jane Smith,0x2345...6789,Discharged,General Medicine";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "medichain_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerateReport = () => {
    // Simulate report generation
    console.log('Generating blockchain verified report...');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-sm text-gray-500">Last Update: {lastUpdate}</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleExport}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors duration-200"
            aria-label="Export to CSV"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export to CSV</span>
          </button>
          
          <button 
            onClick={handleGenerateReport}
            className="flex items-center space-x-2 px-4 py-2 bg-medical-green hover:bg-medical-green-dark text-white rounded-lg font-medium transition-colors duration-200"
            aria-label="Generate Report"
          >
            <FileText size={16} />
            <span className="hidden sm:inline">Generate Report</span>
          </button>
          
          {/* Notifications and Profile */}
          <div className="flex items-center space-x-3">
            <button 
              className="p-2 text-gray-400 hover:text-gray-600 relative"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            
            <button 
              className="p-2 text-gray-400 hover:text-gray-600"
              aria-label="Settings"
            >
              <Settings size={20} />
            </button>
            
            {/* User Profile */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-medical-green rounded-full flex items-center justify-center">
                <User className="text-white" size={16} />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-gray-800">{user?.name || 'User'}</div>
                <div className="text-xs text-gray-500">{user?.role || 'Role'}</div>
              </div>
              <button
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                aria-label="Logout"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
