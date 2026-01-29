import React from 'react';

interface AnnotatorDashboardProps {
  user: any;
  onLogout: () => void;
}

const AnnotatorDashboard: React.FC<AnnotatorDashboardProps> = ({ user, onLogout }) => {
  const mockTasks = [
    {
      id: 1,
      name: 'Gán nhãn hình ảnh xe cộ',
      project: 'AI Vision Recognition',
      status: 'in_progress',
      progress: 65,
      deadline: '2024-02-15',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Phân loại văn bản',
      project: 'OCR Document Processing',
      status: 'pending',
      progress: 0,
      deadline: '2024-02-20',
      priority: 'medium'
    },
    {
      id: 3,
      name: 'Gán nhãn y tế',
      project: 'Medical Image Analysis',
      status: 'completed',
      progress: 100,
      deadline: '2024-02-10',
      priority: 'low'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'in_progress': return '#f59e0b';
      case 'pending': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'in_progress': return '↻';
      case 'pending': return '○';
      default: return '?';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      padding: '0'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(71, 85, 105, 0.3)',
        padding: '20px 32px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              A
            </div>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: '24px',
                fontWeight: '700',
                color: '#f8fafc'
              }}>
                Annotator Dashboard
              </h1>
              <p style={{
                margin: 0,
                fontSize: '14px',
                color: '#94a3b8'
              }}>
                Chào mừng, {user.full_name}
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            style={{
              padding: '8px 16px',
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              color: '#ef4444',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Đăng xuất
          </button>
        </div>
      </div>

      <div style={{ padding: '32px' }}>
        {/* Stats */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(16, 185, 129, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                ✓
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                  {mockTasks.filter(t => t.status === 'completed').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Hoàn thành</p>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(245, 158, 11, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                ↻
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                  {mockTasks.filter(t => t.status === 'in_progress').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Đang thực hiện</p>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(107, 114, 128, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                ⏳
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                  {mockTasks.filter(t => t.status === 'pending').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Chờ xử lý</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks */}
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <h2 style={{
            margin: '0 0 24px 0',
            fontSize: '20px',
            fontWeight: '600',
            color: '#f8fafc'
          }}>
            Tasks
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mockTasks.map((task) => (
              <div
                key={task.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid rgba(71, 85, 105, 0.3)',
                  borderRadius: '12px',
                  padding: '20px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(15, 23, 42, 0.7)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(15, 23, 42, 0.5)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <h3 style={{
                      margin: 0,
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#f8fafc'
                    }}>
                      {task.name}
                    </h3>
                    <div style={{
                      padding: '4px 8px',
                      background: `${getStatusColor(task.status)}20`,
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '600',
                      color: getStatusColor(task.status),
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {getStatusIcon(task.status)}
                      {task.status}
                    </div>
                  </div>
                  <div style={{
                    padding: '4px 8px',
                    background: `${getPriorityColor(task.priority)}20`,
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: getPriorityColor(task.priority)
                  }}>
                    {task.priority}
                  </div>
                </div>

                <p style={{
                  margin: '0 0 12px 0',
                  fontSize: '14px',
                  color: '#94a3b8'
                }}>
                  Dự án: {task.project}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', color: '#94a3b8' }}>Tiến độ</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: '#f8fafc' }}>
                        {task.progress}%
                      </span>
                    </div>
                    <div style={{
                      width: '100%',
                      height: '6px',
                      background: 'rgba(71, 85, 105, 0.3)',
                      borderRadius: '3px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${task.progress}%`,
                        height: '100%',
                        background: getStatusColor(task.status),
                        borderRadius: '3px',
                        transition: 'width 0.3s ease'
                      }} />
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                    Deadline: {new Date(task.deadline).toLocaleDateString('vi-VN')}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{
                    padding: '8px 16px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '8px',
                    color: '#60a5fa',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}>
                    Xem chi tiết
                  </button>
                  {task.status !== 'completed' && (
                    <button style={{
                      padding: '8px 16px',
                      background: 'rgba(16, 185, 129, 0.2)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      color: '#10b981',
                      fontSize: '12px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      Bắt đầu
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnotatorDashboard;