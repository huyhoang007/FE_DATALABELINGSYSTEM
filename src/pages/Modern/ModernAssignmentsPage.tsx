import React, { useState } from 'react';
import { Assignment, User, Project, DataSet } from '../../types/cvat';

const ModernAssignmentsPage: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock data theo ERD
  const assignments: Assignment[] = [
    {
      assignment_id: 1,
      project_id: 1,
      dataset_id: 1,
      annotator_id: 2,
      reviewer_id: 3,
      status: 'in_progress',
      project: { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 },
      dataset: { dataset_id: 1, project_id: 1, name: 'Training Images', created_at: '2024-01-15' },
      annotator: { user_id: 2, username: 'annotator1', full_name: 'Nguyễn Văn A', email: 'annotator1@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
      reviewer: { user_id: 3, username: 'reviewer1', full_name: 'Trần Thị B', email: 'reviewer1@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' }
    },
    {
      assignment_id: 2,
      project_id: 2,
      dataset_id: 2,
      annotator_id: 4,
      reviewer_id: 3,
      status: 'completed',
      project: { project_id: 2, name: 'OCR Document Processing', data_type: 'text', status: 'active', manager_id: 1 },
      dataset: { dataset_id: 2, project_id: 2, name: 'Document Scans', created_at: '2024-01-10' },
      annotator: { user_id: 4, username: 'annotator2', full_name: 'Lê Văn C', email: 'annotator2@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
      reviewer: { user_id: 3, username: 'reviewer1', full_name: 'Trần Thị B', email: 'reviewer1@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' }
    },
    {
      assignment_id: 3,
      project_id: 1,
      dataset_id: 3,
      annotator_id: 2,
      reviewer_id: 5,
      status: 'pending',
      project: { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 },
      dataset: { dataset_id: 3, project_id: 1, name: 'Validation Set', created_at: '2024-01-20' },
      annotator: { user_id: 2, username: 'annotator1', full_name: 'Nguyễn Văn A', email: 'annotator1@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
      reviewer: { user_id: 5, username: 'reviewer2', full_name: 'Phạm Thị D', email: 'reviewer2@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'in_progress': return '#3b82f6';
      case 'completed': return '#10b981';
      case 'reviewed': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'in_progress': return '🔄';
      case 'completed': return '✅';
      case 'reviewed': return '👁️';
      default: return '❓';
    }
  };

  const filteredAssignments = assignments.filter(assignment => 
    selectedStatus === 'all' || assignment.status === selectedStatus
  );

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
              📋 Phân công nhiệm vụ
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Quản lý phân công annotator và reviewer cho các dataset
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px rgba(59, 130, 246, 0.3)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(59, 130, 246, 0.3)';
            }}
          >
            <span>➕</span>
            Tạo phân công mới
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px'
        }}>
          <div style={{
            padding: '16px',
            background: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
              {assignments.filter(a => a.status === 'pending').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Chờ xử lý</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
              {assignments.filter(a => a.status === 'in_progress').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Đang thực hiện</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
              {assignments.filter(a => a.status === 'completed').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Hoàn thành</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
              {assignments.filter(a => a.status === 'reviewed').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Đã review</div>
          </div>
        </div>

        {/* Filter */}
        <div style={{ marginTop: '24px' }}>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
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
            <option value="all">Tất cả trạng thái</option>
            <option value="pending">Chờ xử lý</option>
            <option value="in_progress">Đang thực hiện</option>
            <option value="completed">Hoàn thành</option>
            <option value="reviewed">Đã review</option>
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}>
        {filteredAssignments.map((assignment, index) => (
          <div
            key={assignment.assignment_id}
            style={{
              padding: '24px',
              borderBottom: index < filteredAssignments.length - 1 ? '1px solid rgba(71, 85, 105, 0.3)' : 'none',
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
              {/* Status Icon */}
              <div style={{
                width: '48px',
                height: '48px',
                background: `${getStatusColor(assignment.status)}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                {getStatusIcon(assignment.status)}
              </div>

              {/* Assignment Info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <h3 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#f8fafc'
                  }}>
                    Assignment #{assignment.assignment_id}
                  </h3>
                  <div style={{
                    padding: '4px 12px',
                    background: `${getStatusColor(assignment.status)}20`,
                    borderRadius: '16px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: getStatusColor(assignment.status),
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {getStatusIcon(assignment.status)}
                    {assignment.status}
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '16px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>📁 Dự án</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {assignment.project?.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      {assignment.project?.data_type}
                    </div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>💾 Dataset</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {assignment.dataset?.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      Created: {assignment.dataset?.created_at}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>✏️ Annotator</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {assignment.annotator?.full_name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      @{assignment.annotator?.username}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>👁️ Reviewer</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {assignment.reviewer?.full_name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      @{assignment.reviewer?.username}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{
                    padding: '8px 16px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '8px',
                    color: '#60a5fa',
                    fontSize: '12px',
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
                    👁️ Xem chi tiết
                  </button>
                  
                  <button style={{
                    padding: '8px 16px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    color: '#10b981',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(16, 185, 129, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)';
                  }}
                  >
                    ✏️ Chỉnh sửa
                  </button>

                  <button style={{
                    padding: '8px 16px',
                    background: 'rgba(245, 158, 11, 0.2)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    borderRadius: '8px',
                    color: '#f59e0b',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(245, 158, 11, 0.2)';
                  }}
                  >
                    🔄 Thay đổi trạng thái
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Assignment Modal */}
      {showCreateModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'rgba(30, 41, 59, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(71, 85, 105, 0.3)',
            borderRadius: '16px',
            padding: '32px',
            width: '90%',
            maxWidth: '600px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <h2 style={{
              margin: '0 0 24px 0',
              fontSize: '24px',
              fontWeight: '600',
              color: '#f8fafc'
            }}>
              📋 Tạo phân công mới
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <select style={{
                padding: '12px 16px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(71, 85, 105, 0.4)',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '14px',
                outline: 'none'
              }}>
                <option value="">Chọn dự án</option>
                <option value="1">AI Vision Recognition</option>
                <option value="2">OCR Document Processing</option>
              </select>
              
              <select style={{
                padding: '12px 16px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(71, 85, 105, 0.4)',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '14px',
                outline: 'none'
              }}>
                <option value="">Chọn dataset</option>
                <option value="1">Training Images</option>
                <option value="2">Validation Set</option>
              </select>

              <select style={{
                padding: '12px 16px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(71, 85, 105, 0.4)',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '14px',
                outline: 'none'
              }}>
                <option value="">Chọn annotator</option>
                <option value="2">Nguyễn Văn A</option>
                <option value="4">Lê Văn C</option>
              </select>

              <select style={{
                padding: '12px 16px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(71, 85, 105, 0.4)',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '14px',
                outline: 'none'
              }}>
                <option value="">Chọn reviewer</option>
                <option value="3">Trần Thị B</option>
                <option value="5">Phạm Thị D</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowCreateModal(false)}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(107, 114, 128, 0.2)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '8px',
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Hủy
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Tạo phân công
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernAssignmentsPage;