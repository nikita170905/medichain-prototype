import React from 'react';
import { Toaster } from 'react-hot-toast';
import useAppStore from './store/useAppStore';
import LoginForm from './components/auth/LoginForm';
import BlockchainIdModal from './components/auth/BlockchainIdModal';
import Sidebar from './components/layout/Sidebar';
import TopNavbar from './components/layout/TopNavbar';
import MainDashboard from './components/dashboard/MainDashboard';
import PatientList from './components/patients/PatientList';
import PatientDetailsModal from './components/patients/PatientDetailsModal';

function App() {
  const {
    isAuthenticated,
    user,
    showBlockchainModal,
    sidebarOpen,
    activePage,
    selectedPatient,
    showPatientModal,
    login,
    signup,
    logout,
    closeBlockchainModal,
    setSidebarOpen,
    setActivePage,
    selectPatient,
    closePatientModal,
    getPatients,
    getStatistics
  } = useAppStore();

  const handleLogin = (email, password) => {
    return login(email, password);
  };

  const handleSignup = (userData) => {
    return signup(userData);
  };

  const handleLogout = () => {
    logout();
  };

  const handleContinueToDashboard = () => {
    closeBlockchainModal();
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <MainDashboard user={user} statistics={getStatistics()} />;
      case 'patients':
        return <PatientList patients={getPatients()} onViewPatient={selectPatient} />;
      case 'doctors':
        return <div className="p-6"><h2 className="text-2xl font-bold">Doctors Page - Coming Soon</h2></div>;
      case 'insurance':
        return <div className="p-6"><h2 className="text-2xl font-bold">Insurance Page - Coming Soon</h2></div>;
      case 'records':
        return <div className="p-6"><h2 className="text-2xl font-bold">Records Page - Coming Soon</h2></div>;
      case 'claims':
        return <div className="p-6"><h2 className="text-2xl font-bold">Claims Page - Coming Soon</h2></div>;
      case 'appointments':
        return <div className="p-6"><h2 className="text-2xl font-bold">Appointments Page - Coming Soon</h2></div>;
      case 'reports':
        return <div className="p-6"><h2 className="text-2xl font-bold">Reports Page - Coming Soon</h2></div>;
      case 'settings':
        return <div className="p-6"><h2 className="text-2xl font-bold">Settings Page - Coming Soon</h2></div>;
      case 'contacts':
        return <div className="p-6"><h2 className="text-2xl font-bold">Contacts Page - Coming Soon</h2></div>;
      default:
        return <MainDashboard statistics={getStatistics()} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <LoginForm onLogin={handleLogin} onSignup={handleSignup} />
        <Toaster position="top-right" />
      </>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster position="top-right" />
      
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        onNavigate={setActivePage}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <TopNavbar 
          onMenuClick={() => setSidebarOpen(true)}
          user={user}
          onLogout={handleLogout}
        />
        
        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          {renderPage()}
        </main>
      </div>

      {/* Blockchain ID Modal */}
      {showBlockchainModal && user?.blockchainId && (
        <BlockchainIdModal 
          blockchainId={user.blockchainId}
          onContinue={handleContinueToDashboard}
        />
      )}

      {/* Patient Details Modal */}
      {showPatientModal && selectedPatient && (
        <PatientDetailsModal 
          patient={selectedPatient}
          isOpen={showPatientModal}
          onClose={closePatientModal}
        />
      )}
    </div>
  );
}

export default App;
