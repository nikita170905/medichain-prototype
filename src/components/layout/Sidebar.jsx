import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Shield, 
  FileText, 
  Receipt, 
  Calendar, 
  BarChart3, 
  Phone,
  Settings,
  X,
  Search
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose, activePage, onNavigate }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', page: 'dashboard' },
    { icon: Users, label: 'Patients', page: 'patients' },
    { icon: UserCheck, label: 'Doctors', page: 'doctors' },
    { icon: Shield, label: 'Insurance', page: 'insurance' },
    { icon: FileText, label: 'Records', page: 'records' },
    { icon: Receipt, label: 'Claims', page: 'claims' },
    { icon: Calendar, label: 'Appointments', page: 'appointments' },
    { icon: BarChart3, label: 'Reports', page: 'reports' },
    { icon: Settings, label: 'Settings', page: 'settings' },
    { icon: Phone, label: 'Contacts', page: 'contacts' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-medical-green rounded-full flex items-center justify-center">
              <Shield className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gray-800">MediChain</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-green focus:border-transparent"
              aria-label="Search"
            />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-6 px-4">
          <div className="space-y-1">
            <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Main Menu
            </h3>
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  onNavigate(item.page);
                  onClose();
                }}
                className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors duration-200 ${
                  activePage === item.page
                    ? 'bg-green-50 text-medical-green font-medium'
                    : 'text-gray-600 hover:text-medical-green hover:bg-green-50'
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Blockchain Status */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-green-700 font-medium">Blockchain Connected</span>
            </div>
            <div className="text-xs text-green-600 mt-1">
              All data cryptographically secured
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
