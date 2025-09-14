import React from 'react';
import PatientDashboard from './PatientDashboard';
import DoctorDashboard from './DoctorDashboard';
import InsuranceDashboard from './InsuranceDashboard';
import AdminDashboard from './AdminDashboard';
import PatientRecordsWidget from './PatientRecordsWidget';
import InsuranceClaimsWidget from './InsuranceClaimsWidget';
import VerificationProgressWidget from './VerificationProgressWidget';
import PatientArrivalStatsWidget from './PatientArrivalStatsWidget';

const MainDashboard = ({ user, statistics }) => {
  // Render role-specific dashboard
  switch (user?.role) {
    case 'Patient':
      return <PatientDashboard user={user} statistics={statistics} />;
    case 'Doctor':
      return <DoctorDashboard user={user} statistics={statistics} />;
    case 'Insurance':
      return <InsuranceDashboard user={user} statistics={statistics} />;
    case 'Admin':
      return <AdminDashboard user={user} statistics={statistics} />;
    default:
      // Default dashboard for unknown roles
      return (
        <div className="space-y-6">
          {/* Top Row Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <PatientRecordsWidget statistics={statistics} />
            <InsuranceClaimsWidget statistics={statistics} />
            <VerificationProgressWidget statistics={statistics} />
          </div>

          {/* Bottom Row - Patient Arrival Stats */}
          <PatientArrivalStatsWidget />
        </div>
      );
  }
};

export default MainDashboard;
