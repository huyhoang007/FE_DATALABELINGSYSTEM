import React, { useState } from 'react';
import { DashboardStats, User, Project, Assignment } from '../../types/cvat';

interface AdminDashboardProps {
  user?: any;
  onLogout?: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  // Mock data cho admin dashboard
  const stats: DashboardStats = {
    total_users: 1234,
    active_projects: 56,
    completed_tasks: 2890,
    total_datasets: 128,
    pending_reviews: 45,
    quality_score: 94.5
  };

  const recentUsers: User[] = [
    {
      user_id: 1,
      username: 'annotator1',
      email: 'annotator1@example.com',
      full_name: 'Nguyễn Văn A',
      status: 'active',
      role_id: 3,
      created_at: '2024-01-23T10:30:00Z'
    },
    {
      user_id: 2,
      username: 'reviewer1',
      email: 'reviewer1@example.com',
      full_name: 'Trần Thị B',
      status: 'active',
      role_id: 4,
      created_at: '2024-01-23T09:15:00Z'
    }
  ];

  const recentProjects: Project[] = [
    {
      project_id: 1,
      name: 'AI Vision Recognition',
      data_type: 'image',
      status: 'active',
      manager_id: 1
    },
    {
      project_id: 2,
      name: 'OCR Document Processing',
      data_type: 'text',
      status: 'active',
      manager_id: 1
    }
  ];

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
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            boxShadow: '0 12px 24px rgba(239, 68, 68, 0.3)'
          }}>
            👑
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '32px',
              fontWeight: '700',
              color: '#f8fafc',
              marginBottom: '8px'
            }}>
              Admin Dashboard
            </h1>
            <p style={{
              margin: 0,
              fontSize: '18px',
              color: '#94a3b8'
            }}>
              Quản lý toàn bộ hệ thống Data Labeling
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(59, 130, 246, 0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              👥
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                {stats.total_users.toLocaleString()}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tổng người dùng</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(16, 185, 129, 0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              📁
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                {stats.active_projects}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>Dự án hoạt động</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(245, 158, 11, 0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              ✅
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                {stats.completed_tasks.toLocaleString()}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>Nhiệm vụ hoàn thành</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(139, 92, 246, 0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              ⭐
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                {stats.quality_score}%
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>Điểm chất lượng</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
      }}>
        {/* Recent Users */}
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
            👥 Người dùng mới
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentUsers.map((user) => (
              <div
                key={user.user_id}
                style={{
                  padding: '12px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {user.full_name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                    {user.full_name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                    @{user.username}
                  </div>
                </div>
                <div style={{
                  padding: '4px 8px',
                  background: 'rgba(16, 185, 129, 0.2)',
                  borderRadius: '12px',
                  fontSize: '10px',
                  color: '#10b981',
                  fontWeight: '500'
                }}>
                  {user.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Projects */}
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
            📁 Dự án gần đây
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentProjects.map((project) => (
              <div
                key={project.project_id}
                style={{
                  padding: '12px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  background: project.data_type === 'image' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(6, 182, 212, 0.2)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}>
                  {project.data_type === 'image' ? '🖼️' : '📝'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                    {project.name}
                  </div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                    {project.data_type}
                  </div>
                </div>
                <div style={{
                  padding: '4px 8px',
                  background: 'rgba(16, 185, 129, 0.2)',
                  borderRadius: '12px',
                  fontSize: '10px',
                  color: '#10b981',
                  fontWeight: '500'
                }}>
                  {project.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;