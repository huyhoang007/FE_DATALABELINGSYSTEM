import React, { useState } from 'react';
import { Reviewing, Assignment, User, Label } from '../../types/cvat';

const ModernReviewingPage: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Reviewing | null>(null);

  // Mock data theo ERD
  const reviews: Reviewing[] = [
    {
      reviewing_id: 1,
      assignment_id: 1,
      annotator_id: 2,
      label_id: 1,
      geometry: '{"type":"bbox","coordinates":[100,100,200,200]}',
      status: 'pending',
      is_improved: false,
      reviewer_id: 3,
      assignment: { 
        assignment_id: 1, 
        project_id: 1, 
        dataset_id: 1, 
        annotator_id: 2, 
        reviewer_id: 3, 
        status: 'in_progress',
        project: { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 }
      },
      annotator: { user_id: 2, username: 'annotator1', full_name: 'Nguyễn Văn A', email: 'annotator1@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
      reviewer: { user_id: 3, username: 'reviewer1', full_name: 'Trần Thị B', email: 'reviewer1@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' },
      label: { label_id: 1, label_name: 'Person', color_code: '#ef4444' }
    },
    {
      reviewing_id: 2,
      assignment_id: 1,
      annotator_id: 2,
      label_id: 2,
      geometry: '{"type":"bbox","coordinates":[300,150,450,300]}',
      status: 'approved',
      is_improved: false,
      reviewer_id: 3,
      assignment: { 
        assignment_id: 1, 
        project_id: 1, 
        dataset_id: 1, 
        annotator_id: 2, 
        reviewer_id: 3, 
        status: 'in_progress',
        project: { project_id: 1, name: 'AI Vision Recognition', data_type: 'image', status: 'active', manager_id: 1 }
      },
      annotator: { user_id: 2, username: 'annotator1', full_name: 'Nguyễn Văn A', email: 'annotator1@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
      reviewer: { user_id: 3, username: 'reviewer1', full_name: 'Trần Thị B', email: 'reviewer1@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' },
      label: { label_id: 2, label_name: 'Car', color_code: '#3b82f6' }
    },
    {
      reviewing_id: 3,
      assignment_id: 2,
      annotator_id: 4,
      label_id: 3,
      geometry: '{"type":"polygon","coordinates":[[50,50],[150,50],[150,150],[50,150]]}',
      status: 'rejected',
      is_improved: true,
      reviewer_id: 3,
      assignment: { 
        assignment_id: 2, 
        project_id: 2, 
        dataset_id: 2, 
        annotator_id: 4, 
        reviewer_id: 3, 
        status: 'completed',
        project: { project_id: 2, name: 'OCR Document Processing', data_type: 'text', status: 'active', manager_id: 1 }
      },
      annotator: { user_id: 4, username: 'annotator2', full_name: 'Lê Văn C', email: 'annotator2@example.com', status: 'active', role_id: 3, created_at: '2024-01-01' },
      reviewer: { user_id: 3, username: 'reviewer1', full_name: 'Trần Thị B', email: 'reviewer1@example.com', status: 'active', role_id: 4, created_at: '2024-01-01' },
      label: { label_id: 3, label_name: 'Building', color_code: '#10b981' }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'approved': return '✅';
      case 'rejected': return '❌';
      default: return '❓';
    }
  };

  const filteredReviews = reviews.filter(review => 
    selectedStatus === 'all' || review.status === selectedStatus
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
              👁️ Kiểm duyệt & Review
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Quản lý quá trình review và kiểm duyệt annotations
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
            background: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
              {reviews.filter(r => r.status === 'pending').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Chờ review</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
              {reviews.filter(r => r.status === 'approved').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Đã duyệt</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(239, 68, 68, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>
              {reviews.filter(r => r.status === 'rejected').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Từ chối</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
              {reviews.filter(r => r.is_improved).length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Đã cải thiện</div>
          </div>
        </div>

        {/* Filter */}
        <div>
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
            <option value="pending">Chờ review</option>
            <option value="approved">Đã duyệt</option>
            <option value="rejected">Từ chối</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(71, 85, 105, 0.3)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}>
        {filteredReviews.map((review, index) => (
          <div
            key={review.reviewing_id}
            style={{
              padding: '24px',
              borderBottom: index < filteredReviews.length - 1 ? '1px solid rgba(71, 85, 105, 0.3)' : 'none',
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
                background: `${getStatusColor(review.status)}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                {getStatusIcon(review.status)}
              </div>

              {/* Review Info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <h3 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#f8fafc'
                  }}>
                    Review #{review.reviewing_id}
                  </h3>
                  <div style={{
                    padding: '4px 12px',
                    background: `${getStatusColor(review.status)}20`,
                    borderRadius: '16px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: getStatusColor(review.status),
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {getStatusIcon(review.status)}
                    {review.status}
                  </div>
                  {review.is_improved && (
                    <div style={{
                      padding: '4px 8px',
                      background: 'rgba(139, 92, 246, 0.2)',
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: '#a78bfa',
                      fontWeight: '500'
                    }}>
                      ✨ Improved
                    </div>
                  )}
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
                      {review.assignment?.project?.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      Assignment #{review.assignment_id}
                    </div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>🏷️ Label</div>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      fontSize: '14px', 
                      fontWeight: '600', 
                      color: '#f8fafc' 
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        backgroundColor: review.label?.color_code,
                        borderRadius: '50%'
                      }} />
                      {review.label?.label_name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      ID: {review.label_id}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>✏️ Annotator</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {review.annotator?.full_name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      @{review.annotator?.username}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>👁️ Reviewer</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {review.reviewer?.full_name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                      @{review.reviewer?.username}
                    </div>
                  </div>
                </div>

                {/* Geometry Preview */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>📐 Geometry</div>
                  <div style={{
                    padding: '8px 12px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    color: '#94a3b8',
                    maxWidth: '400px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {review.geometry}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => {
                      setSelectedReview(review);
                      setShowReviewModal(true);
                    }}
                    style={{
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
                  
                  {review.status === 'pending' && (
                    <>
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
                        ✅ Duyệt
                      </button>

                      <button style={{
                        padding: '8px 16px',
                        background: 'rgba(239, 68, 68, 0.2)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '8px',
                        color: '#ef4444',
                        fontSize: '12px',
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
                        ❌ Từ chối
                      </button>
                    </>
                  )}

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
                    📝 Ghi chú
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review Detail Modal */}
      {showReviewModal && selectedReview && (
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
            maxWidth: '800px',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{
                margin: 0,
                fontSize: '24px',
                fontWeight: '600',
                color: '#f8fafc'
              }}>
                👁️ Chi tiết Review #{selectedReview.reviewing_id}
              </h2>
              <button
                onClick={() => setShowReviewModal(false)}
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
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
              <div>
                <h3 style={{ color: '#f8fafc', marginBottom: '16px' }}>Thông tin Review</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>Trạng thái</div>
                    <div style={{
                      padding: '4px 12px',
                      background: `${getStatusColor(selectedReview.status)}20`,
                      borderRadius: '16px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: getStatusColor(selectedReview.status),
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {getStatusIcon(selectedReview.status)}
                      {selectedReview.status}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>Label</div>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      fontSize: '14px', 
                      fontWeight: '600', 
                      color: '#f8fafc' 
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        backgroundColor: selectedReview.label?.color_code,
                        borderRadius: '50%'
                      }} />
                      {selectedReview.label?.label_name}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>Cải thiện</div>
                    <div style={{ fontSize: '14px', color: selectedReview.is_improved ? '#10b981' : '#94a3b8' }}>
                      {selectedReview.is_improved ? '✅ Đã cải thiện' : '❌ Chưa cải thiện'}
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 style={{ color: '#f8fafc', marginBottom: '16px' }}>Thông tin Assignment</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>Dự án</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {selectedReview.assignment?.project?.name}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>Annotator</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {selectedReview.annotator?.full_name}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#94a3b8' }}>Reviewer</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                      {selectedReview.reviewer?.full_name}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: '#f8fafc', marginBottom: '16px' }}>Geometry Data</h3>
              <div style={{
                padding: '16px',
                background: 'rgba(15, 23, 42, 0.6)',
                borderRadius: '8px',
                fontSize: '12px',
                fontFamily: 'monospace',
                color: '#94a3b8',
                wordBreak: 'break-all'
              }}>
                {selectedReview.geometry}
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowReviewModal(false)}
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernReviewingPage;