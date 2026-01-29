import React from 'react';
import { DashboardStats } from '../../types/cvat';

const ModernDashboardPage: React.FC = () => {
  // Mock dashboard stats theo ERD
  const stats: DashboardStats = {
    total_users: 1234,
    active_projects: 56,
    completed_tasks: 2890,
    total_datasets: 128,
    pending_reviews: 45,
    quality_score: 94.5
  };

  const dashboardCards = [
    { 
      title: 'Tổng người dùng', 
      value: stats.total_users.toLocaleString(), 
      change: '+12%', 
      icon: '👥', 
      color: '#3b82f6' 
    },
    { 
      title: 'Dự án đang hoạt động', 
      value: stats.active_projects.toString(), 
      change: '+8%', 
      icon: '📁', 
      color: '#10b981' 
    },
    { 
      title: 'Nhiệm vụ hoàn thành', 
      value: stats.completed_tasks.toLocaleString(), 
      change: '+23%', 
      icon: '✅', 
      color: '#f59e0b' 
    },
    { 
      title: 'Tổng datasets', 
      value: stats.total_datasets.toString(), 
      change: '+15%', 
      icon: '💾', 
      color: '#8b5cf6' 
    },
    { 
      title: 'Chờ review', 
      value: stats.pending_reviews.toString(), 
      change: '-5%', 
      icon: '👁️', 
      color: '#ef4444' 
    },
    { 
      title: 'Điểm chất lượng', 
      value: `${stats.quality_score}%`, 
      change: '+2%', 
      icon: '⭐', 
      color: '#06b6d4' 
    }
  ];

  const recentActivities = [
    { user: 'Nguyễn Văn A', action: 'Hoàn thành gán nhãn', project: 'Dự án AI Vision', time: '5 phút trước', type: 'success' },
    { user: 'Trần Thị B', action: 'Tạo dự án mới', project: 'Nhận diện khuôn mặt', time: '15 phút trước', type: 'info' },
    { user: 'Lê Văn C', action: 'Cập nhật dataset', project: 'Phân loại hình ảnh', time: '30 phút trước', type: 'warning' },
    { user: 'Phạm Thị D', action: 'Kiểm duyệt chất lượng', project: 'OCR Documents', time: '1 giờ trước', type: 'success' },
  ];

  return (
    <div style={{ 
      padding: '32px',
      minHeight: '100%',
      background: 'transparent'
    }}>
      {/* Welcome Section */}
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
            👋
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '32px',
              fontWeight: '700',
              color: '#f8fafc',
              marginBottom: '8px'
            }}>
              Chào mừng trở lại, Admin!
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8',
              lineHeight: '1.6'
            }}>
              Hôm nay là {new Date().toLocaleDateString('vi-VN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}. Hệ thống đang hoạt động tốt.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
      }}>
        {dashboardCards.map((stat, index) => (
          <div
            key={index}
            style={{
              background: 'rgba(30, 41, 59, 0.8)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(71, 85, 105, 0.3)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: `${stat.color}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                {stat.icon}
              </div>
              <div style={{
                padding: '4px 12px',
                background: stat.change.startsWith('+') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600',
                color: stat.change.startsWith('+') ? '#10b981' : '#ef4444'
              }}>
                {stat.change}
              </div>
            </div>
            <div>
              <h3 style={{
                margin: 0,
                fontSize: '28px',
                fontWeight: '700',
                color: '#f8fafc',
                marginBottom: '4px'
              }}>
                {stat.value}
              </h3>
              <p style={{
                margin: 0,
                fontSize: '14px',
                color: '#94a3b8',
                fontWeight: '500'
              }}>
                {stat.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        borderRadius: '16px',
        padding: '32px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{
            margin: 0,
            fontSize: '20px',
            fontWeight: '600',
            color: '#f8fafc'
          }}>
            🔥 Hoạt động gần đây
          </h2>
          <button style={{
            padding: '8px 16px',
            background: 'rgba(59, 130, 246, 0.2)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '8px',
            color: '#60a5fa',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(59, 130, 246, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)';
          }}
          >
            Xem tất cả
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px',
                background: 'rgba(15, 23, 42, 0.5)',
                borderRadius: '12px',
                border: '1px solid rgba(71, 85, 105, 0.2)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.7)';
                e.currentTarget.style.borderColor = 'rgba(71, 85, 105, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.5)';
                e.currentTarget.style.borderColor = 'rgba(71, 85, 105, 0.2)';
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                background: activity.type === 'success' ? 'rgba(16, 185, 129, 0.2)' :
                           activity.type === 'info' ? 'rgba(59, 130, 246, 0.2)' :
                           'rgba(245, 158, 11, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                {activity.type === 'success' ? '✅' : activity.type === 'info' ? 'ℹ️' : '⚠️'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#f8fafc',
                  marginBottom: '4px'
                }}>
                  <span style={{ color: '#60a5fa' }}>{activity.user}</span> {activity.action}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: '#94a3b8'
                }}>
                  {activity.project} • {activity.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModernDashboardPage;