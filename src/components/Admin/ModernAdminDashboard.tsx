import React, { useState } from 'react';
import ModernAdminLayout from '../Layout/ModernAdminLayout';
import ModernDashboardPage from '../../pages/Modern/ModernDashboardPage';
import ModernUsersPage from '../../pages/Modern/ModernUsersPage';
import ModernProjectsPage from '../../pages/Modern/ModernProjectsPage';
import ModernAssignmentsPage from '../../pages/Modern/ModernAssignmentsPage';
import ModernLabelsPage from '../../pages/Modern/ModernLabelsPage';
import ModernReviewingPage from '../../pages/Modern/ModernReviewingPage';
import ModernPoliciesPage from '../../pages/Modern/ModernPoliciesPage';
import ModernAuditPage from '../../pages/Modern/ModernAuditPage';

interface ModernAdminDashboardProps {
  user: any;
  onLogout: () => void;
}

const ModernAdminDashboard: React.FC<ModernAdminDashboardProps> = ({ user, onLogout }) => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <ModernDashboardPage />;
      case 'users':
        return <ModernUsersPage />;
      case 'projects':
        return <ModernProjectsPage />;
      case 'assignments':
        return <ModernAssignmentsPage />;
      case 'labels':
        return <ModernLabelsPage />;
      case 'reviewing':
        return <ModernReviewingPage />;
      case 'policies':
        return <ModernPoliciesPage />;
      case 'audit':
        return <ModernAuditPage />;
      default:
        return <ModernDashboardPage />;
    }
  };

  return (
    <div style={{ 
      height: '100vh', 
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
    }}>
      <ModernAdminLayout 
        currentUser={user}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={onLogout}
      >
        <div style={{ 
          height: '100%', 
          overflow: 'auto',
          background: 'rgba(15, 23, 42, 0.95)'
        }}>
          {renderCurrentPage()}
        </div>
      </ModernAdminLayout>
    </div>
  );
};

export default ModernAdminDashboard;