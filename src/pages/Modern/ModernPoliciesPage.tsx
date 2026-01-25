import React, { useState } from 'react';
import { Policy, Project, Reviewing } from '../../types/cvat';

const ModernPoliciesPage: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Mock data theo ERD
  const policies: Policy[] = [
    {
      policy_id: 1,
      error_name: 'Annotation Quality',
      description: 'Đảm bảo chất lượng annotation đạt tiêu chuẩn tối thiểu. Bounding box phải chính xác, không bị lệch hoặc thiếu.',
      projects: [
        { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 },
        { project_id: 2, name: 'OCR Document Processing', data_type: 'text', status: 'active', manager_id: 1 }
      ]
    },
    {
      policy_id: 2,
      error_name: 'Labeling Consistency',
      description: 'Đảm bảo tính nhất quán trong việc gán nhãn. Cùng một đối tượng phải được gán cùng một loại nhãn.',
      projects: [
        { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 }
      ]
    },
    {
      policy_id: 3,
      error_name: 'Completeness Check',
      description: 'Kiểm tra tính đầy đủ của annotation. Tất cả đối tượng trong ảnh phải được gán nhãn.',
      projects: [
        { project_id: 2, name: 'OCR Document Processing', data_type: 'text', status: 'active', manager_id: 1 }
      ]
    },
    {
      policy_id: 4,
      error_name: 'Boundary Precision',
      description: 'Đảm bảo độ chính xác của ranh giới annotation. Polygon và bounding box phải khớp chính xác với đối tượng.',
      projects: [
        { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 }
      ]
    },
    {
      policy_id: 5,
      error_name: 'Review Standards',
      description: 'Tiêu chuẩn review và phê duyệt annotation. Mỗi annotation phải được review bởi ít nhất 1 reviewer.',
      projects: [
        { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 },
        { project_id: 2, name: 'OCR Document Processing', data_type: 'text', status: 'active', manager_id: 1 }
      ]
    }
  ];

  const getPolicyIcon = (errorName: string) => {
    if (errorName.includes('Quality')) return '⭐';
    if (errorName.includes('Consistency')) return '🔄';
    if (errorName.includes('Completeness')) return '✅';
    if (errorName.includes('Boundary')) return '📐';
    if (errorName.includes('Review')) return '👁️';
    return '🛡️';
  };

  const getPolicyColor = (errorName: string) => {
    if (errorName.includes('Quality')) return '#f59e0b';
    if (errorName.includes('Consistency')) return '#3b82f6';
    if (errorName.includes('Completeness')) return '#10b981';
    if (errorName.includes('Boundary')) return '#8b5cf6';
    if (errorName.includes('Review')) return '#ef4444';
    return '#6b7280';
  };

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
              🛡️ Chính sách chất lượng
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Quản lý các chính sách và tiêu chuẩn chất lượng cho dự án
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
            Tạo chính sách mới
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
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
              {policies.length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tổng chính sách</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
              {policies.reduce((sum, policy) => sum + (policy.projects?.length || 0), 0)}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Áp dụng cho dự án</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
              {policies.filter(p => p.error_name.includes('Quality')).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Chính sách chất lượng</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
              {policies.filter(p => p.error_name.includes('Review')).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Chính sách review</div>
          </div>
        </div>
      </div>

      {/* Policies Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
        gap: '24px'
      }}>
        {policies.map((policy) => (
          <div
            key={policy.policy_id}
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
            onClick={() => {
              setSelectedPolicy(policy);
              setShowDetailModal(true);
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: `${getPolicyColor(policy.error_name)}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                boxShadow: `0 8px 20px ${getPolicyColor(policy.error_name)}40`
              }}>
                {getPolicyIcon(policy.error_name)}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#f8fafc',
                  marginBottom: '4px'
                }}>
                  {policy.error_name}
                </h3>
                <div style={{
                  padding: '4px 8px',
                  background: `${getPolicyColor(policy.error_name)}20`,
                  borderRadius: '12px',
                  fontSize: '11px',
                  color: getPolicyColor(policy.error_name),
                  fontWeight: '500',
                  display: 'inline-block'
                }}>
                  Policy #{policy.policy_id}
                </div>
              </div>
            </div>

            <p style={{
              margin: '0 0 16px 0',
              fontSize: '14px',
              color: '#94a3b8',
              lineHeight: '1.6',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {policy.description}
            </p>

            {/* Applied Projects */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px' }}>
                Áp dụng cho {policy.projects?.length || 0} dự án:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {policy.projects?.slice(0, 2).map((project) => (
                  <div
                    key={project.project_id}
                    style={{
                      padding: '4px 8px',
                      background: 'rgba(59, 130, 246, 0.2)',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '500',
                      color: '#60a5fa'
                    }}
                  >
                    {project.name}
                  </div>
                ))}
                {(policy.projects?.length || 0) > 2 && (
                  <div style={{
                    padding: '4px 8px',
                    background: 'rgba(107, 114, 128, 0.2)',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: '500',
                    color: '#9ca3af'
                  }}>
                    +{(policy.projects?.length || 0) - 2} khác
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '16px',
              borderTop: '1px solid rgba(71, 85, 105, 0.3)'
            }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  style={{
                    padding: '6px 12px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '6px',
                    color: '#60a5fa',
                    fontSize: '11px',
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
                  ✏️ Edit
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  style={{
                    padding: '6px 12px',
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '6px',
                    color: '#ef4444',
                    fontSize: '11px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                  }}
                >
                  🗑️
                </button>
              </div>
              <div style={{
                fontSize: '11px',
                color: '#94a3b8',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                📊 {policy.projects?.length || 0} projects
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Policy Modal */}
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
              🛡️ Tạo chính sách mới
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <input
                type="text"
                placeholder="Tên lỗi (vd: Annotation Quality)"
                style={{
                  padding: '12px 16px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(71, 85, 105, 0.4)',
                  borderRadius: '8px',
                  color: '#f8fafc',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <textarea
                placeholder="Mô tả chính sách (vd: Đảm bảo chất lượng annotation đạt tiêu chuẩn tối thiểu...)"
                rows={4}
                style={{
                  padding: '12px 16px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(71, 85, 105, 0.4)',
                  borderRadius: '8px',
                  color: '#f8fafc',
                  fontSize: '14px',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />
              <div>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px' }}>
                  Chọn dự án áp dụng:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f8fafc', fontSize: '14px' }}>
                    <input type="checkbox" />
                    AI Vision Recognition
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f8fafc', fontSize: '14px' }}>
                    <input type="checkbox" />
                    OCR Document Processing
                  </label>
                </div>
              </div>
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
                Tạo chính sách
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Policy Detail Modal */}
      {showDetailModal && selectedPolicy && (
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
            maxWidth: '700px',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: `${getPolicyColor(selectedPolicy.error_name)}20`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px'
                }}>
                  {getPolicyIcon(selectedPolicy.error_name)}
                </div>
                <div>
                  <h2 style={{
                    margin: 0,
                    fontSize: '24px',
                    fontWeight: '600',
                    color: '#f8fafc'
                  }}>
                    {selectedPolicy.error_name}
                  </h2>
                  <div style={{
                    padding: '4px 8px',
                    background: `${getPolicyColor(selectedPolicy.error_name)}20`,
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: getPolicyColor(selectedPolicy.error_name),
                    fontWeight: '500',
                    display: 'inline-block',
                    marginTop: '4px'
                  }}>
                    Policy #{selectedPolicy.policy_id}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                style={{
                  width: '32px',
                  height: '32px',
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '8px',
                  color: '#ef4444',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: '#f8fafc', marginBottom: '12px' }}>Mô tả chính sách</h3>
              <p style={{
                margin: 0,
                fontSize: '14px',
                color: '#94a3b8',
                lineHeight: '1.6',
                padding: '16px',
                background: 'rgba(15, 23, 42, 0.6)',
                borderRadius: '8px'
              }}>
                {selectedPolicy.description}
              </p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: '#f8fafc', marginBottom: '12px' }}>
                Dự án áp dụng ({selectedPolicy.projects?.length || 0})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedPolicy.projects?.map((project) => (
                  <div
                    key={project.project_id}
                    style={{
                      padding: '12px 16px',
                      background: 'rgba(15, 23, 42, 0.6)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                        {project.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                        {project.data_type} • {project.status}
                      </div>
                    </div>
                    <div style={{
                      padding: '4px 8px',
                      background: 'rgba(59, 130, 246, 0.2)',
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: '#60a5fa',
                      fontWeight: '500'
                    }}>
                      ID: {project.project_id}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowDetailModal(false)}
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
                Đóng
              </button>
              <button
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
                Chỉnh sửa chính sách
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernPoliciesPage;