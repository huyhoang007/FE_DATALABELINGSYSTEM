import React, { useState } from 'react';
import { Project, User, DataSet } from '../../types/cvat';

const ModernProjectsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock managers theo ERD
  const managers: User[] = [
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
      user_id: 4,
      username: 'manager1',
      email: 'manager1@example.com',
      full_name: 'Lê Văn C',
      status: 'active',
      role_id: 2,
      created_at: '2024-01-02T00:00:00Z'
    }
  ];

  // Mock projects theo ERD
  const projects: Project[] = [
    {
      project_id: 1,
      name: 'AI Vision Recognition',
      data_type: 'image',
      status: 'active',
      manager_id: 1,
      manager: managers[0],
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
      manager_id: 4,
      manager: managers[1],
      datasets: [
        { dataset_id: 2, project_id: 2, name: 'Document Scans', created_at: '2024-01-10T00:00:00Z' }
      ]
    },
    {
      project_id: 3,
      name: 'Medical Image Analysis',
      data_type: 'image',
      status: 'completed',
      manager_id: 1,
      manager: managers[0],
      datasets: [
        { dataset_id: 4, project_id: 3, name: 'X-Ray Images', created_at: '2024-01-05T00:00:00Z' },
        { dataset_id: 5, project_id: 3, name: 'MRI Scans', created_at: '2024-01-08T00:00:00Z' }
      ]
    },
    {
      project_id: 4,
      name: 'Video Analysis System',
      data_type: 'video',
      status: 'paused',
      manager_id: 4,
      manager: managers[1],
      datasets: [
        { dataset_id: 6, project_id: 4, name: 'Security Footage', created_at: '2024-01-12T00:00:00Z' }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'completed': return '#3b82f6';
      case 'paused': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return '🟢';
      case 'completed': return '✅';
      case 'paused': return '⏸️';
      default: return '❓';
    }
  };

  const getDataTypeIcon = (dataType: string) => {
    switch (dataType) {
      case 'image': return '🖼️';
      case 'text': return '📝';
      case 'video': return '🎥';
      case 'audio': return '🎵';
      default: return '📄';
    }
  };

  const getDataTypeColor = (dataType: string) => {
    switch (dataType) {
      case 'image': return '#8b5cf6';
      case 'text': return '#06b6d4';
      case 'video': return '#f59e0b';
      case 'audio': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const filteredProjects = projects.filter(project => 
    selectedStatus === 'all' || project.status === selectedStatus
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
              📁 Quản lý dự án
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Quản lý các dự án gán nhãn dữ liệu và datasets
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ display: 'flex', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '8px', padding: '4px' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '8px 12px',
                  background: viewMode === 'grid' ? 'rgba(59, 130, 246, 0.3)' : 'transparent',
                  border: 'none',
                  borderRadius: '4px',
                  color: viewMode === 'grid' ? '#60a5fa' : '#94a3b8',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                🔲 Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '8px 12px',
                  background: viewMode === 'list' ? 'rgba(59, 130, 246, 0.3)' : 'transparent',
                  border: 'none',
                  borderRadius: '4px',
                  color: viewMode === 'list' ? '#60a5fa' : '#94a3b8',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                📋 List
              </button>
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
              Tạo dự án mới
            </button>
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
              {projects.filter(p => p.status === 'active').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Đang hoạt động</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
              {projects.filter(p => p.status === 'completed').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Hoàn thành</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
              {projects.filter(p => p.status === 'paused').length}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tạm dừng</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
              {projects.reduce((sum, p) => sum + (p.datasets?.length || 0), 0)}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tổng datasets</div>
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
            <option value="active">Đang hoạt động</option>
            <option value="completed">Hoàn thành</option>
            <option value="paused">Tạm dừng</option>
          </select>
        </div>
      </div>

      {/* Projects Display */}
      {viewMode === 'grid' ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
          gap: '24px'
        }}>
          {filteredProjects.map((project) => (
            <div
              key={project.project_id}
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
              {/* Project Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  background: `${getDataTypeColor(project.data_type)}20`,
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  border: `2px solid ${getDataTypeColor(project.data_type)}30`
                }}>
                  {getDataTypeIcon(project.data_type)}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#f8fafc',
                    marginBottom: '4px'
                  }}>
                    {project.name}
                  </h3>
                  <div style={{
                    padding: '4px 8px',
                    background: `${getDataTypeColor(project.data_type)}20`,
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: getDataTypeColor(project.data_type),
                    fontWeight: '500',
                    display: 'inline-block'
                  }}>
                    {project.data_type}
                  </div>
                </div>
                <div style={{
                  padding: '6px 12px',
                  background: `${getStatusColor(project.status)}20`,
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: getStatusColor(project.status),
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {getStatusIcon(project.status)}
                  {project.status}
                </div>
              </div>

              {/* Project Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#94a3b8' }}>Manager:</span>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                    {project.manager?.full_name}
                  </span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#94a3b8' }}>Datasets:</span>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>
                    {project.datasets?.length || 0} datasets
                  </span>
                </div>
              </div>

              {/* Datasets Preview */}
              {project.datasets && project.datasets.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px' }}>
                    Datasets:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {project.datasets.slice(0, 2).map((dataset) => (
                      <div
                        key={dataset.dataset_id}
                        style={{
                          padding: '6px 8px',
                          background: 'rgba(15, 23, 42, 0.6)',
                          borderRadius: '6px',
                          fontSize: '11px',
                          color: '#94a3b8'
                        }}
                      >
                        📊 {dataset.name}
                      </div>
                    ))}
                    {project.datasets.length > 2 && (
                      <div style={{
                        padding: '4px 8px',
                        fontSize: '11px',
                        color: '#64748b',
                        textAlign: 'center'
                      }}>
                        +{project.datasets.length - 2} more datasets
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div style={{ 
                display: 'flex', 
                gap: '8px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(71, 85, 105, 0.3)'
              }}>
                <button style={{
                  flex: 1,
                  padding: '8px 12px',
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
                  flex: 1,
                  padding: '8px 12px',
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
                  padding: '8px 12px',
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
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // List View
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.project_id}
              style={{
                padding: '24px',
                borderBottom: index < filteredProjects.length - 1 ? '1px solid rgba(71, 85, 105, 0.3)' : 'none',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: `${getDataTypeColor(project.data_type)}20`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px'
                }}>
                  {getDataTypeIcon(project.data_type)}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <h3 style={{
                      margin: 0,
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#f8fafc'
                    }}>
                      {project.name}
                    </h3>
                    <div style={{
                      padding: '4px 12px',
                      background: `${getStatusColor(project.status)}20`,
                      borderRadius: '16px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: getStatusColor(project.status),
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {getStatusIcon(project.status)}
                      {project.status}
                    </div>
                    <div style={{
                      padding: '4px 8px',
                      background: `${getDataTypeColor(project.data_type)}20`,
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: getDataTypeColor(project.data_type),
                      fontWeight: '500'
                    }}>
                      {project.data_type}
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px',
                    fontSize: '14px',
                    color: '#94a3b8'
                  }}>
                    <div>
                      <span style={{ fontWeight: '500' }}>Manager: </span>
                      <span style={{ color: '#f8fafc' }}>{project.manager?.full_name}</span>
                    </div>
                    <div>
                      <span style={{ fontWeight: '500' }}>Datasets: </span>
                      <span style={{ color: '#f8fafc' }}>{project.datasets?.length || 0}</span>
                    </div>
                    <div>
                      <span style={{ fontWeight: '500' }}>ID: </span>
                      <span style={{ color: '#f8fafc' }}>{project.project_id}</span>
                    </div>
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
                    👁️ Xem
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
                    ✏️ Sửa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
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
            maxWidth: '500px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <h2 style={{
              margin: '0 0 24px 0',
              fontSize: '24px',
              fontWeight: '600',
              color: '#f8fafc'
            }}>
              📁 Tạo dự án mới
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <input
                type="text"
                placeholder="Tên dự án"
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
              <select style={{
                padding: '12px 16px',
                background: 'rgba(15, 23, 42, 0.6)',
                border: '1px solid rgba(71, 85, 105, 0.4)',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '14px',
                outline: 'none'
              }}>
                <option value="">Chọn loại dữ liệu</option>
                <option value="image">Image</option>
                <option value="text">Text</option>
                <option value="video">Video</option>
                <option value="audio">Audio</option>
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
                <option value="">Chọn manager</option>
                {managers.map(manager => (
                  <option key={manager.user_id} value={manager.user_id}>
                    {manager.full_name}
                  </option>
                ))}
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
                Tạo dự án
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernProjectsPage;