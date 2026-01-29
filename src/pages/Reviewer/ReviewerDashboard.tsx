import React from 'react';

interface ReviewerDashboardProps {
  user: any;
  onLogout: () => void;
}

const ReviewerDashboard: React.FC<ReviewerDashboardProps> = ({ user, onLogout }) => {
  const mockReviews = [
    {
      id: 1,
      taskName: 'Gán nhãn hình ảnh xe cộ',
      annotator: 'Nguyễn Văn A',
      project: 'AI Vision Recognition',
      status: 'pending',
      submittedAt: '2024-02-12T10:30:00Z',
      priority: 'high',
      accuracy: null,
      itemsCount: 150
    },
    {
      id: 2,
      taskName: 'Phân loại văn bản',
      annotator: 'Trần Thị B',
      project: 'OCR Document Processing',
      status: 'approved',
      submittedAt: '2024-02-11T14:20:00Z',
      priority: 'medium',
      accuracy: 95,
      itemsCount: 200
    },
    {
      id: 3,
      taskName: 'Gán nhãn y tế',
      annotator: 'Lê Văn C',
      project: 'Medical Image Analysis',
      status: 'rejected',
      submittedAt: '2024-02-10T09:15:00Z',
      priority: 'low',
      accuracy: 78,
      itemsCount: 80
    },
    {
      id: 4,
      taskName: 'Nhận diện đối tượng',
      annotator: 'Hoàng Thị D',
      project: 'AI Vision Recognition',
      status: 'in_review',
      submittedAt: '2024-02-12T16:45:00Z',
      priority: 'high',
      accuracy: null,
      itemsCount: 300
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      case 'pending': return '#f59e0b';
      case 'in_review': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return '✓';
      case 'rejected': return '✗';
      case 'pending': return '○';
      case 'in_review': return '◐';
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

  const getAccuracyColor = (accuracy: number | null) => {
    if (accuracy === null) return '#6b7280';
    if (accuracy >= 90) return '#10b981';
    if (accuracy >= 80) return '#f59e0b';
    return '#ef4444';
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
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              R
            </div>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: '24px',
                fontWeight: '700',
                color: '#f8fafc'
              }}>
                Reviewer Dashboard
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
                background: 'rgba(245, 158, 11, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                ○
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                  {mockReviews.filter(r => r.status === 'pending').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Chờ review</p>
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
                  {mockReviews.filter(r => r.status === 'approved').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Đã duyệt</p>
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
                background: 'rgba(239, 68, 68, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                ✗
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                  {mockReviews.filter(r => r.status === 'rejected').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Từ chối</p>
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
                background: 'rgba(139, 92, 246, 0.2)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}>
                ◐
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}>
                  {mockReviews.filter(r => r.status === 'in_review').length}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8' }}>Đang review</p>
              </div>
            </div>
          </div>
        </div>

        {/* Review Tasks */}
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
            Review Tasks
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mockReviews.map((review) => (
              <div
                key={review.id}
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
                      {review.taskName}
                    </h3>
                    <div style={{
                      padding: '4px 8px',
                      background: `${getStatusColor(review.status)}20`,
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '600',
                      color: getStatusColor(review.status),
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {getStatusIcon(review.status)}
                      {review.status}
                    </div>
                  </div>
                  <div style={{
                    padding: '4px 8px',
                    background: `${getPriorityColor(review.priority)}20`,
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: getPriorityColor(review.priority)
                  }}>
                    {review.priority}
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px',
                  marginBottom: '16px',
                  fontSize: '14px',
                  color: '#94a3b8'
                }}>
                  <div>
                    <span style={{ fontWeight: '500' }}>Annotator: </span>
                    <span style={{ color: '#f8fafc' }}>{review.annotator}</span>
                  </div>
                  <div>
                    <span style={{ fontWeight: '500' }}>Dự án: </span>
                    <span style={{ color: '#f8fafc' }}>{review.project}</span>
                  </div>
                  <div>
                    <span style={{ fontWeight: '500' }}>Số items: </span>
                    <span style={{ color: '#f8fafc' }}>{review.itemsCount}</span>
                  </div>
                  <div>
                    <span style={{ fontWeight: '500' }}>Gửi lúc: </span>
                    <span style={{ color: '#f8fafc' }}>
                      {new Date(review.submittedAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>

                {review.accuracy !== null && (
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', color: '#94a3b8' }}>Độ chính xác</span>
                      <span style={{ 
                        fontSize: '12px', 
                        fontWeight: '600', 
                        color: getAccuracyColor(review.accuracy) 
                      }}>
                        {review.accuracy}%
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
                        width: `${review.accuracy}%`,
                        height: '100%',
                        background: getAccuracyColor(review.accuracy),
                        borderRadius: '3px',
                        transition: 'width 0.3s ease'
                      }} />
                    </div>
                  </div>
                )}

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
                        cursor: 'pointer'
                      }}>
                        Duyệt
                      </button>
                      <button style={{
                        padding: '8px 16px',
                        background: 'rgba(239, 68, 68, 0.2)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '8px',
                        color: '#ef4444',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: 'pointer'
                      }}>
                        ❌ Từ chối
                      </button>
                    </>
                  )}
                  
                  {review.status === 'in_review' && (
                    <button style={{
                      padding: '8px 16px',
                      background: 'rgba(139, 92, 246, 0.2)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px',
                      color: '#8b5cf6',
                      fontSize: '12px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      🔄 Tiếp tục review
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

export default ReviewerDashboard;