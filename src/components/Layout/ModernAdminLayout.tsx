import React, { useState } from 'react';

interface ModernAdminLayoutProps {
  children: React.ReactNode;
  currentUser?: any;
  currentPage?: string;
  onPageChange?: (page: string) => void;
  onLogout?: () => void;
}

const ModernAdminLayout: React.FC<ModernAdminLayoutProps> = ({ 
  children, 
  currentUser, 
  currentPage = 'dashboard',
  onPageChange,
  onLogout
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Chỉ các trang cần thiết theo ERD
  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', description: 'Tổng quan hệ thống' },
    { id: 'users', label: 'Quản lý người dùng', icon: '👥', description: 'Users & Roles' },
    { id: 'projects', label: 'Quản lý dự án', icon: '📁', description: 'Projects & Datasets' },
    { id: 'assignments', label: 'Phân công nhiệm vụ', icon: '📋', description: 'Task Assignments' },
    { id: 'labels', label: 'Quản lý nhãn', icon: '🏷️', description: 'Labels & Rules' },
    { id: 'reviewing', label: 'Kiểm duyệt', icon: '👁️', description: 'Review Process' },
    { id: 'policies', label: 'Chính sách', icon: '🛡️', description: 'Quality Policies' },
    { id: 'audit', label: 'Nhật ký hệ thống', icon: '📜', description: 'Activity Logs' },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Modern Dark Sidebar */}
      <div style={{
        width: sidebarOpen ? '320px' : '80px',
        background: 'rgba(30, 41, 59, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        color: '#f8fafc',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid rgba(71, 85, 105, 0.3)',
          background: 'rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="white"/>
              </svg>
            </div>
            {sidebarOpen && (
              <div>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: '18px', 
                  fontWeight: '600',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  ADMIN PANEL
                </h2>
                <p style={{ 
                  margin: '4px 0 0 0', 
                  fontSize: '12px', 
                  color: '#94a3b8',
                  fontWeight: '400'
                }}>
                  Data Labeling System
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: 'absolute',
            top: '24px',
            right: '-12px',
            width: '24px',
            height: '24px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            border: 'none',
            borderRadius: '50%',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
            zIndex: 20,
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(59, 130, 246, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
          }}
        >
          {sidebarOpen ? '‹' : '›'}
        </button>

        {/* Navigation Menu */}
        <div style={{ flex: 1, padding: '24px 0', overflowY: 'auto' }}>
          {adminMenuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onPageChange?.(item.id)}
              style={{
                margin: '8px 16px',
                padding: sidebarOpen ? '16px 20px' : '16px',
                cursor: 'pointer',
                backgroundColor: currentPage === item.id 
                  ? 'rgba(59, 130, 246, 0.2)' 
                  : 'transparent',
                border: currentPage === item.id 
                  ? '1px solid rgba(59, 130, 246, 0.3)' 
                  : '1px solid transparent',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                transition: 'all 0.2s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (currentPage !== item.id) {
                  e.currentTarget.style.backgroundColor = 'rgba(71, 85, 105, 0.3)';
                  e.currentTarget.style.borderColor = 'rgba(71, 85, 105, 0.5)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== item.id) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateX(0)';
                }
              }}
            >
              {/* Active indicator */}
              {currentPage === item.id && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '4px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
                  borderRadius: '0 4px 4px 0'
                }} />
              )}
              
              <div style={{
                fontSize: '20px',
                minWidth: '24px',
                textAlign: 'center'
              }}>
                {item.icon}
              </div>
              
              {sidebarOpen && (
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: currentPage === item.id ? '600' : '500',
                    color: currentPage === item.id ? '#60a5fa' : '#f8fafc',
                    marginBottom: '2px'
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: '#94a3b8',
                    fontWeight: '400'
                  }}>
                    {item.description}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* User Info & Logout */}
        <div style={{
          padding: '24px',
          borderTop: '1px solid rgba(71, 85, 105, 0.3)',
          background: 'rgba(15, 23, 42, 0.5)'
        }}>
          {sidebarOpen && currentUser && (
            <div style={{ marginBottom: '16px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: 'rgba(59, 130, 246, 0.1)',
                borderRadius: '8px',
                border: '1px solid rgba(59, 130, 246, 0.2)'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  {currentUser.first_name?.[0] || 'A'}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#f8fafc' }}>
                    {currentUser.first_name} {currentUser.last_name}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                    Administrator
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <button
            onClick={onLogout}
            style={{
              width: '100%',
              padding: sidebarOpen ? '12px 16px' : '12px',
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              color: '#fca5a5',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.3)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
              e.currentTarget.style.color = '#fca5a5';
            }}
          >
            <span>🚪</span>
            {sidebarOpen && <span>Đăng xuất</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        background: 'rgba(15, 23, 42, 0.95)',
        position: 'relative'
      }}>
        {/* Top Bar */}
        <div style={{
          height: '80px',
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderLeft: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '24px',
              fontWeight: '600',
              color: '#f8fafc',
              textTransform: 'capitalize'
            }}>
              {adminMenuItems.find(item => item.id === currentPage)?.label || 'Dashboard'}
            </h1>
            <p style={{
              margin: '4px 0 0 0',
              fontSize: '14px',
              color: '#94a3b8'
            }}>
              {adminMenuItems.find(item => item.id === currentPage)?.description || 'Tổng quan hệ thống'}
            </p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              padding: '8px 16px',
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#60a5fa',
              fontWeight: '500'
            }}>
              🟢 Online
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ 
          flex: 1, 
          overflow: 'auto',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)'
        }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default ModernAdminLayout;