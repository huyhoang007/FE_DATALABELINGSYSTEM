import React, { useState, useEffect } from 'react';
import { policyApi } from '../../api/policyApi';
import { useToast } from '../../context/ToastContext';

// Type declaration for toast
const useTypedToast = () => useToast() as { addToast: (message: string, type?: 'success' | 'error' | 'info') => void };

interface Project {
  project_id: number;
  name: string;
  data_type: string;
  status: string;
  manager_id?: number;
}

interface Policy {
  policyId?: number;
  policy_id?: number;
  errorName?: string;
  error_name?: string;
  description?: string;
  errorLevel?: string;
  projects?: Project[];
}

const ModernPoliciesPage: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [policyToDelete, setPolicyToDelete] = useState<Policy | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { addToast } = useTypedToast();

  // Real data from backend
  const [policies, setPolicies] = useState<Policy[]>([]);

  // Form state for new policy
  const [newPolicy, setNewPolicy] = useState({
    errorName: '',
    description: '',
    errorLevel: 'MEDIUM'
  });

  // Fetch policies on mount
  useEffect(() => {
    fetchPolicies();
  }, []);

  const fetchPolicies = async () => {
    setIsLoading(true);
    try {
      const response = await policyApi.list() as { data: Policy[], meta: any };
      // adaptPolicyListResponse returns { data: Policy[], meta: {...} }
      const policyList = response?.data || [];
      setPolicies(Array.isArray(policyList) ? policyList : []);
    } catch (error) {
      console.error('Failed to fetch policies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePolicy = async () => {
    if (!newPolicy.errorName.trim()) {
      addToast('Tên lỗi là bắt buộc', 'error');
      return;
    }

    setIsCreating(true);
    try {
      await policyApi.create({
        errorName: newPolicy.errorName.trim(),
        description: newPolicy.description || null,
        errorLevel: newPolicy.errorLevel
      });
      addToast('Tạo lỗi thành công!', 'success');
      setShowCreateModal(false);
      setNewPolicy({
        errorName: '',
        description: '',
        errorLevel: 'MEDIUM'
      });
      fetchPolicies(); // Refresh list
    } catch (error: any) {
      addToast(error.message || 'Không thể tạo lỗi', 'error');
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditPolicy = (policy: Policy) => {
    setSelectedPolicy(policy);
    setNewPolicy({
      errorName: getPolicyName(policy),
      description: policy.description || '',
      errorLevel: (policy.errorLevel || policy.error_level || 'MEDIUM') as string
    });
    setShowEditModal(true);
  };

  const handleUpdatePolicy = async () => {
    if (!selectedPolicy || !newPolicy.errorName.trim()) {
      addToast('Tên lỗi là bắt buộc', 'error');
      return;
    }

    setIsCreating(true);
    try {
      await policyApi.update(getPolicyId(selectedPolicy), {
        errorName: newPolicy.errorName.trim(),
        description: newPolicy.description || null,
        errorLevel: newPolicy.errorLevel
      });
      addToast('Cập nhật lỗi thành công!', 'success');
      setShowEditModal(false);
      setSelectedPolicy(null);
      setNewPolicy({
        errorName: '',
        description: '',
        errorLevel: 'MEDIUM'
      });
      fetchPolicies();
    } catch (error: any) {
      addToast(error.message || 'Không thể cập nhật lỗi', 'error');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteClick = (policy: Policy) => {
    setPolicyToDelete(policy);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!policyToDelete) return;

    setIsDeleting(true);
    try {
      await policyApi.delete(getPolicyId(policyToDelete));
      addToast('Xóa lỗi thành công!', 'success');
      setShowDeleteConfirm(false);
      setPolicyToDelete(null);
      fetchPolicies();
    } catch (error: any) {
      addToast(error.message || 'Không thể xóa lỗi', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  // Helper functions
  const getPolicyName = (policy: Policy) => policy.errorName || policy.error_name || 'Unknown';
  const getPolicyId = (policy: Policy) => policy.policyId || policy.policy_id || 0;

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
              🛡️ Quản lý lỗi
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Quản lý các loại lỗi và tiêu chuẩn chất lượng cho dự án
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
            Tạo lỗi mới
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
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tổng các lỗi</div>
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
            background: 'rgba(220, 38, 38, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(220, 38, 38, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc2626', marginBottom: '4px' }}>
              {policies.filter(p => (p.errorLevel || p.error_level) === 'CRITICAL').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Lỗi cực nghiêm trọng</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(239, 68, 68, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>
              {policies.filter(p => (p.errorLevel || p.error_level) === 'HIGH').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Lỗi cao</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
              {policies.filter(p => (p.errorLevel || p.error_level) === 'MEDIUM').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Lỗi trung bình</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(34, 197, 94, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(34, 197, 94, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#22c55e', marginBottom: '4px' }}>
              {policies.filter(p => (p.errorLevel || p.error_level) === 'LOW').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Lỗi nhẹ</div>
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
                background: `${getPolicyColor(getPolicyName(policy))}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                boxShadow: `0 8px 20px ${getPolicyColor(getPolicyName(policy))}40`
              }}>
                {getPolicyIcon(getPolicyName(policy))}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#f8fafc',
                  marginBottom: '4px'
                }}>
                  {getPolicyName(policy)}
                </h3>
                <div style={{
                  padding: '4px 8px',
                  background: `${getPolicyColor(getPolicyName(policy))}20`,
                  borderRadius: '12px',
                  fontSize: '11px',
                  color: getPolicyColor(getPolicyName(policy)),
                  fontWeight: '500',
                  display: 'inline-block'
                }}>
                  Policy #{getPolicyId(policy)}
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
                    handleEditPolicy(policy);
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
                    handleDeleteClick(policy);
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
              🛡️ Tạo lỗi mới
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Tên lỗi *</label>
                <input
                  type="text"
                  placeholder="Tên lỗi (vd: Annotation Quality)"
                  value={newPolicy.errorName}
                  onChange={(e) => setNewPolicy({ ...newPolicy, errorName: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Mô tả</label>
                <textarea
                  placeholder="Mô tả lỗi (vd: Đảm bảo chất lượng annotation đạt tiêu chuẩn tối thiểu...)"
                  rows={4}
                  value={newPolicy.description}
                  onChange={(e) => setNewPolicy({ ...newPolicy, description: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Mức độ lỗi *</label>
                <select
                  value={newPolicy.errorLevel}
                  onChange={(e) => setNewPolicy({ ...newPolicy, errorLevel: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                >
                  <option value="LOW">Low - Thấp</option>
                  <option value="MEDIUM">Medium - Trung bình</option>
                  <option value="HIGH">High - Cao</option>
                  <option value="CRITICAL">Critical - Nghiêm trọng</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowCreateModal(false)}
                disabled={isCreating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(107, 114, 128, 0.2)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '8px',
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isCreating ? 'not-allowed' : 'pointer'
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleCreatePolicy}
                disabled={isCreating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: isCreating ? 'rgba(59, 130, 246, 0.5)' : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isCreating ? 'not-allowed' : 'pointer',
                  opacity: isCreating ? 0.7 : 1
                }}
              >
                {isCreating ? 'Đang tạo...' : 'Tạo lỗi'}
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
                  background: `${getPolicyColor(getPolicyName(selectedPolicy))}20`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px'
                }}>
                  {getPolicyIcon(getPolicyName(selectedPolicy))}
                </div>
                <div>
                  <h2 style={{
                    margin: 0,
                    fontSize: '24px',
                    fontWeight: '600',
                    color: '#f8fafc'
                  }}>
                    {getPolicyName(selectedPolicy)}
                  </h2>
                  <div style={{
                    padding: '4px 8px',
                    background: `${getPolicyColor(getPolicyName(selectedPolicy))}20`,
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: getPolicyColor(getPolicyName(selectedPolicy)),
                    fontWeight: '500',
                    display: 'inline-block',
                    marginTop: '4px'
                  }}>
                    Policy #{getPolicyId(selectedPolicy)}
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
              <h3 style={{ color: '#f8fafc', marginBottom: '12px' }}>Mô tả lỗi</h3>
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
                onClick={() => {
                  setShowDetailModal(false);
                  handleEditPolicy(selectedPolicy);
                }}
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
                Chỉnh sửa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Policy Modal */}
      {showEditModal && selectedPolicy && (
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
            border: '1px solid rgba(71, 85, 105, 0.4)',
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
              ✏️ Chỉnh sửa lỗi
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Tên lỗi *</label>
                <input
                  type="text"
                  placeholder="Tên lỗi (vd: Annotation Quality)"
                  value={newPolicy.errorName}
                  onChange={(e) => setNewPolicy({ ...newPolicy, errorName: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Mô tả</label>
                <textarea
                  placeholder="Mô tả lỗi (vd: Đảm bảo chất lượng annotation đạt tiêu chuẩn tối thiểu...)"
                  rows={4}
                  value={newPolicy.description}
                  onChange={(e) => setNewPolicy({ ...newPolicy, description: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Mức độ *</label>
                <select
                  value={newPolicy.errorLevel}
                  onChange={(e) => setNewPolicy({ ...newPolicy, errorLevel: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    cursor: 'pointer',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="CRITICAL">Cực nghiêm trọng</option>
                  <option value="HIGH">Cao</option>
                  <option value="MEDIUM">Trung bình</option>
                  <option value="LOW">Nhẹ</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedPolicy(null);
                  setNewPolicy({ errorName: '', description: '', errorLevel: 'MEDIUM' });
                }}
                disabled={isCreating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(107, 114, 128, 0.2)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '8px',
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isCreating ? 'not-allowed' : 'pointer',
                  opacity: isCreating ? 0.5 : 1
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleUpdatePolicy}
                disabled={isCreating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: isCreating ? 'rgba(59, 130, 246, 0.5)' : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isCreating ? 'not-allowed' : 'pointer',
                  opacity: isCreating ? 0.7 : 1
                }}
              >
                {isCreating ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && policyToDelete && (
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
            border: '1px solid rgba(71, 85, 105, 0.4)',
            borderRadius: '16px',
            padding: '32px',
            width: '90%',
            maxWidth: '500px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'rgba(239, 68, 68, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: '32px'
              }}>
                ⚠️
              </div>
              <h2 style={{
                margin: '0 0 8px 0',
                fontSize: '24px',
                fontWeight: '600',
                color: '#f8fafc'
              }}>
                Xác nhận xóa
              </h2>
              <p style={{
                margin: 0,
                fontSize: '14px',
                color: '#94a3b8',
                lineHeight: '1.6'
              }}>
                Bạn có chắc chắn muốn xóa lỗi <strong style={{ color: '#f8fafc' }}>{getPolicyName(policyToDelete)}</strong>? Hành động này không thể hoàn tác.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setPolicyToDelete(null);
                }}
                disabled={isDeleting}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(107, 114, 128, 0.2)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '8px',
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isDeleting ? 'not-allowed' : 'pointer',
                  opacity: isDeleting ? 0.5 : 1
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: isDeleting ? 'rgba(239, 68, 68, 0.5)' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isDeleting ? 'not-allowed' : 'pointer',
                  opacity: isDeleting ? 0.7 : 1
                }}
              >
                {isDeleting ? 'Đang xóa...' : 'Xóa'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernPoliciesPage;