import React, { useState } from 'react';
import { Project, Assignment, User, DataSet } from '../../types/cvat';

interface ManagerDashboardProps {
  user?: any;
  onLogout?: () => void;
}

const ManagerDashboard: React.FC<ManagerDashboardProps> = ({ user, onLogout }) => {
  // Mock data cho manager dashboard
  const myProjects: Project[] = [
    {
      project_id: 1,
      name: 'AI Vision Recognition',
      data_type: 'image',
      status: 'active',
      manager_id: 1,
      datasets: [
        { dataset_id: 1, project_id: 1, name: 'Training Images', created_at: '2024-01-15T00:00:00Z' },
        { dataset_id: 3, project_id: 1, name: 'Validation Set', created_at: '2024-01-20T00:00:00Z' }
      ]
    },
    {
      project_id: 2,
      name: 'OCR Document Processing',
      data_type: 'text',
      status: 'active',
      manager_id: 1,
      datasets: [
        { dataset_id: 2, project_id: 2, name: 'Document Scans', created_at: '2024-01-10T00:00:00Z' }
      ]
    }
  ];

  const myAssignments: Assignment[] = [
    {
      assignment_id: 1,
      project_id: 1,
      dataset_id: 1,
      annotator_id: 2,
      reviewer_id: 3,
      status: 'in_progress',
      project: myProjects[0],
      annotator: { user_id: 2, username: 'annotator1', full_name: 'Nguyễn Văn A', email: 'annotator1@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' }
    },
    {
      assignment_id: 2,
      project_id: 2,
      dataset_id: 2,
      annotator_id: 4,
      reviewer_id: 3,
      status: 'completed',
      project: myProjects[1],
      annotator: { user_id: 4, username: 'annotator2', full_name: 'Lê Văn C', email: 'annotator2@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' }
    }
  ];

  const teamMembers: User[] = [
    { user_id: 2, username: 'annotator1', full_name: 'Nguyễn Văn A', email: 'annotator1@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
    { user_id: 3, username: 'reviewer1', full_name: 'Trần Thị B', email: 'reviewer1@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' },
    { user_id: 4, username: 'annotator2', full_name: 'Lê Văn C', email: 'annotator2@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'completed': return '#3b82f6';
      case 'in_progress': return '#f59e0b';
      case 'pending': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ 
      padding: '32px',
      minHeight: '100%',
      background: 'transparent'
    }}>
      {/* Welcome Header */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            boxShadow: '0 12px 24px rgba(59, 130, 246, 0.3)'
          }}>
            👨‍💼
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '32px',
              fontWeight: '700',
              color: '#f8fafc',
              marginBottom: '8px'
            }}>
              Manager Dashboard
            </h1>
            <p style={{
              margin: 0,
              fontSize: '18px',
              color: '#94a3b8'
            }}>
              Quản lý dự án và team của bạn
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginBottom: '4px' }}>
            {myProjects.length}
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Dự án của tôi</div>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginBottom: '4px' }}>
            {myAssignments.length}
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Phân công</div>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginBottom: '4px' }}>
            {teamMembers.length}
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Thành viên team</div>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginBottom: '4px' }}>
            {myProjects.reduce((sum, p) => sum + (p.datasets?.length || 0), 0)}
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Datasets</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '24px'
      }}>
        {/* My Projects */}
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <h3 style={{
            margin: '0 0 20px 0',
            fontSize: '18px',
            fontWeight: '600',
            color: '#f8fafc'
          }}>
            📁 Dự án của tôi
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {myProjects.map((project) => (
              <div
                key={project.project_id}
                style={{
                  padding: '16px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderRadius: '12px',
                  border: '1px solid rgba(71, 85, 105, 0.3)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(15, 23, 42, 0.8)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(15, 23, 42, 0.6)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: project.data_type === 'image' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(6, 182, 212, 0.2)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px'
                  }}>
                    {project.data_type === 'image' ? '🖼️' : '📝'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      margin: 0,
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#f8fafc'
                    }}>
                      {project.name}
                    </h4>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      {project.data_type} • {project.datasets?.length || 0} datasets
                    </div>
                  </div>
                  <div style={{
                    padding: '4px 12px',
                    background: `${getStatusColor(project.status)}20`,
                    borderRadius: '16px',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: getStatusColor(project.status)
                  }}>
                    {project.status}
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{
                    padding: '6px 12px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '6px',
                    color: '#60a5fa',
                    fontSize: '11px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}>
                    👁️ Xem chi tiết
                  </button>
                  <button style={{
                    padding: '6px 12px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '6px',
                    color: '#10b981',
                    fontSize: '11px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}>
                    📋 Phân công
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team & Assignments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Team Members */}
          <div style={{
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(71, 85, 105, 0.3)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
          }}>
            <h3 style={{
              margin: '0 0 16px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: '#f8fafc'
            }}>
              👥 Team Members
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {teamMembers.map((member) => (
                <div
                  key={member.user_id}
                  style={{
                    padding: '8px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <div style={{
                    width: '24px',
                    height: '24px',
                    background: member.role_id === 3 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px'
                  }}>
                    {member.role_id === 3 ? '✏️' : '👁️'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#f8fafc' }}>
                      {member.full_name}
                    </div>
                    <div style={{ fontSize: '10px', color: '#94a3b8' }}>
                      {member.role_id === 3 ? 'Annotator' : 'Reviewer'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Assignments */}
          <div style={{
            background: 'rgba(30, 41, 59, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(71, 85, 105, 0.3)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
          }}>
            <h3 style={{
              margin: '0 0 16px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: '#f8fafc'
            }}>
              📋 Phân công gần đây
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {myAssignments.map((assignment) => (
                <div
                  key={assignment.assignment_id}
                  style={{
                    padding: '12px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    borderRadius: '8px'
                  }}
                >
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#f8fafc',
                    marginBottom: '4px'
                  }}>
                    Assignment #{assignment.assignment_id}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '8px' }}>
                    {assignment.project?.name}
                  </div>
                  <div style={{
                    padding: '4px 8px',
                    background: `${getStatusColor(assignment.status)}20`,
                    borderRadius: '12px',
                    fontSize: '10px',
                    fontWeight: '600',
                    color: getStatusColor(assignment.status),
                    display: 'inline-block'
                  }}>
                    {assignment.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;