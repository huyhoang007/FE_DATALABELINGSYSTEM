import React, { useState } from 'react';
import { ActivityLog, User } from '../../types/cvat';

const ModernAuditPage: React.FC = () => {
  const [selectedAction, setSelectedAction] = useState('all');
  const [selectedUser, setSelectedUser] = useState('all');
  const [timeFilter, setTimeFilter] = useState('today');

  // Mock users theo ERD
  const users: User[] = [
    {
      user_id: 1,
      username: 'admin',
      email: 'admin@example.com',
      full_name: 'Admin User',
      status: 'active',
      role_id: 1,
      created_at: '2024-01-01T00:00:00Z'
    },
    {
      user_id: 2,
      username: 'annotator1',
      email: 'annotator1@example.com',
      full_name: 'Nguyễn Văn A',
      status: 'active',
      role_id: 3,
      created_at: '2024-01-05T00:00:00Z'
    },
    {
      user_id: 3,
      username: 'reviewer1',
      email: 'reviewer1@example.com',
      full_name: 'Trần Thị B',
      status: 'active',
      role_id: 4,
      created_at: '2024-01-03T00:00:00Z'
    },
    {
      user_id: 4,
      username: 'manager1',
      email: 'manager1@example.com',
      full_name: 'Lê Văn C',
      status: 'active',
      role_id: 2,
      created_at: '2024-01-02T00:00:00Z'
    }
  ];

  // Mock activity logs theo ERD
  const activityLogs: ActivityLog[] = [
    {
      activity_id: 1,
      user_id: 1,
      action: 'CREATE_PROJECT',
      target: 'AI Vision Recognition',
      created_at: '2024-01-23T10:30:00Z',
      user: users[0]
    },
    {
      activity_id: 2,
      user_id: 2,
      action: 'COMPLETE_ANNOTATION',
      target: 'Dataset: Training Images',
      created_at: '2024-01-23T09:15:00Z',
      user: users[1]
    },
    {
      activity_id: 3,
      user_id: 3,
      action: 'APPROVE_REVIEW',
      target: 'Assignment #1',
      created_at: '2024-01-23T08:45:00Z',
      user: users[2]
    },
    {
      activity_id: 4,
      user_id: 1,
      action: 'CREATE_USER',
      target: 'User: annotator2',
      created_at: '2024-01-22T16:20:00Z',
      user: users[0]
    },
    {
      activity_id: 5,
      user_id: 2,
      action: 'UPDATE_ANNOTATION',
      target: 'Item ID: 123',
      created_at: '2024-01-22T14:30:00Z',
      user: users[1]
    },
    {
      activity_id: 6,
      user_id: 3,
      action: 'REJECT_REVIEW',
      target: 'Assignment #2',
      created_at: '2024-01-22T11:15:00Z',
      user: users[2]
    },
    {
      activity_id: 7,
      user_id: 4,
      action: 'CREATE_DATASET',
      target: 'Dataset: Medical Images',
      created_at: '2024-01-21T15:45:00Z',
      user: users[3]
    },
    {
      activity_id: 8,
      user_id: 1,
      action: 'DELETE_PROJECT',
      target: 'Old Test Project',
      created_at: '2024-01-21T13:20:00Z',
      user: users[0]
    }
  ];

  const getActionColor = (action: string) => {
    if (action.includes('CREATE')) return '#10b981';
    if (action.includes('UPDATE')) return '#3b82f6';
    if (action.includes('DELETE')) return '#ef4444';
    if (action.includes('APPROVE')) return '#8b5cf6';
    if (action.includes('REJECT')) return '#f59e0b';
    if (action.includes('COMPLETE')) return '#06b6d4';
    return '#6b7280';
  };

  const getActionIcon = (action: string) => {
    if (action.includes('CREATE')) return '➕';
    if (action.includes('UPDATE')) return '✏️';
    if (action.includes('DELETE')) return '🗑️';
    if (action.includes('APPROVE')) return '✅';
    if (action.includes('REJECT')) return '❌';
    if (action.includes('COMPLETE')) return '🎯';
    return '📝';
  };

  const filteredLogs = activityLogs.filter(log => {
    const matchesAction = selectedAction === 'all' || log.action.includes(selectedAction);
    const matchesUser = selectedUser === 'all' || log.user_id.toString() === selectedUser;
    return matchesAction && matchesUser;
  });

  const actionTypes = [
    'CREATE',
    'UPDATE', 
    'DELETE',
    'APPROVE',
    'REJECT',
    'COMPLETE'
  ];

  return (
    <div style={{ 
      padding: '32px',
      minHeight: '100%',
      background: 'transparent'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '28px',
              fontWeight: '700',
              color: '#f8fafc',
              marginBottom: '8px'
            }}>
              📜 Nhật ký hệ thống
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Theo dõi tất cả hoạt động và thay đổi trong hệ thống
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <div style={{
            padding: '16px',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
              {activityLogs.filter(log => log.action.includes('CREATE')).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tạo mới</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
              {activityLogs.filter(log => log.action.includes('UPDATE')).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Cập nhật</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
              {activityLogs.filter(log => log.action.includes('APPROVE')).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Phê duyệt</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(6, 182, 212, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(6, 182, 212, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#06b6d4', marginBottom: '4px' }}>
              {activityLogs.filter(log => log.action.includes('COMPLETE')).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Hoàn thành</div>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            style={{
              padding: '8px 12px',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(71, 85, 105, 0.4)',
              borderRadius: '8px',
              color: '#f8fafc',
              fontSize: '14px',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="all">Tất cả hành động</option>
            {actionTypes.map(action => (
              <option key={action} value={action}>{action}</option>
            ))}
          </select>

          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            style={{
              padding: '8px 12px',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(71, 85, 105, 0.4)',
              borderRadius: '8px',
              color: '#f8fafc',
              fontSize: '14px',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="all">Tất cả người dùng</option>
            {users.map(user => (
              <option key={user.user_id} value={user.user_id.toString()}>
                {user.full_name}
              </option>
            ))}
          </select>

          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            style={{
              padding: '8px 12px',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(71, 85, 105, 0.4)',
              borderRadius: '8px',
              color: '#f8fafc',
              fontSize: '14px',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="today">Hôm nay</option>
            <option value="week">Tuần này</option>
            <option value="month">Tháng này</option>
            <option value="all">Tất cả</option>
          </select>
        </div>
      </div>

      {/* Activity Logs */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}>
        {filteredLogs.map((log, index) => (
          <div
            key={log.activity_id}
            style={{
              padding: '24px',
              borderBottom: index < filteredLogs.length - 1 ? '1px solid rgba(71, 85, 105, 0.3)' : 'none',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(15, 23, 42, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
              {/* Action Icon */}
              <div style={{
                width: '48px',
                height: '48px',
                background: `${getActionColor(log.action)}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                flexShrink: 0
              }}>
                {getActionIcon(log.action)}
              </div>

              {/* Log Details */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <div style={{
                    padding: '4px 12px',
                    background: `${getActionColor(log.action)}20`,
                    borderRadius: '16px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: getActionColor(log.action)
                  }}>
                    {log.action}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#94a3b8'
                  }}>
                    {new Date(log.created_at).toLocaleString('vi-VN')}
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '16px',
                  marginBottom: '12px'
                }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>👤 Người thực hiện</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {log.user?.full_name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      @{log.user?.username}
                    </div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>🎯 Đối tượng</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {log.target}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>🆔 Activity ID</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      #{log.activity_id}
                    </div>
                  </div>
                </div>

                {/* Action Details */}
                <div style={{
                  padding: '12px 16px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: '#94a3b8',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: '#f8fafc' }}>{log.user?.full_name}</strong> đã thực hiện{' '}
                  <strong style={{ color: getActionColor(log.action) }}>{log.action}</strong> trên{' '}
                  <strong style={{ color: '#f8fafc' }}>{log.target}</strong>
                </div>
              </div>

              {/* Timestamp */}
              <div style={{
                textAlign: 'right',
                fontSize: '11px',
                color: '#64748b',
                flexShrink: 0
              }}>
                <div>{new Date(log.created_at).toLocaleDateString('vi-VN')}</div>
                <div>{new Date(log.created_at).toLocaleTimeString('vi-VN')}</div>
              </div>
            </div>
          </div>
        ))}

        {filteredLogs.length === 0 && (
          <div style={{
            padding: '48px',
            textAlign: 'center',
            color: '#94a3b8'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
            <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
              Không có hoạt động nào
            </div>
            <div style={{ fontSize: '14px' }}>
              Không tìm thấy hoạt động nào phù hợp với bộ lọc hiện tại
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernAuditPage;