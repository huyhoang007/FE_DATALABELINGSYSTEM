import React, { useState, useEffect } from 'react';
import { labelApi } from '../../api/labelApi';
import { labelRuleApi } from '../../api/labelRuleApi';
import { useToast } from '../../context/ToastContext';

// Type declaration for toast
const useTypedToast = () => useToast() as { addToast: (message: string, type?: 'success' | 'error' | 'info') => void };

interface Label {
  labelId?: number;
  label_id?: number;
  labelName?: string;
  label_name?: string;
  colorCode?: string;
  color_code?: string;
  labelType?: string;
  description?: string;
  shortcutKey?: string;
}

interface LabelSummary {
  labelId: number;
  labelName: string;
  colorCode: string;
}

interface LabelRule {
  ruleId?: number;
  rule_id?: number;
  name: string;
  ruleContent?: string;
  rule_content?: string;
  labels?: LabelSummary[] | Label[];
}

const ModernLabelsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'labels' | 'rules'>('labels');
  const [showCreateLabelModal, setShowCreateLabelModal] = useState(false);
  const [showEditLabelModal, setShowEditLabelModal] = useState(false);
  const [showCreateRuleModal, setShowCreateRuleModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCreatingRule, setIsCreatingRule] = useState(false);
  const { addToast } = useTypedToast();

  // Real data from backend
  const [labels, setLabels] = useState<Label[]>([]);
  const [labelRules, setLabelRules] = useState<LabelRule[]>([]);
  const [editingLabel, setEditingLabel] = useState<Label | null>(null);

  // Form state for new label
  const [newLabel, setNewLabel] = useState({
    labelName: '',
    colorCode: '#3b82f6',
    labelType: 'OBJECT',
    description: '',
    shortcutKey: ''
  });

  // Form state for editing label
  const [editLabel, setEditLabel] = useState({
    labelName: '',
    colorCode: '#3b82f6',
    labelType: 'OBJECT',
    description: '',
    shortcutKey: ''
  });

  // Form state for new rule
  const [newRule, setNewRule] = useState({
    name: '',
    ruleContent: ''
  });

  // Fetch labels and rules on mount
  useEffect(() => {
    fetchLabels();
    fetchLabelRules();
  }, []);

  const fetchLabels = async () => {
    setIsLoading(true);
    try {
      const data = await labelApi.getActiveLabels(); // Chỉ lấy labels còn active
      setLabels(data || []);
    } catch (error) {
      console.error('Failed to fetch labels:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateLabel = async () => {
    if (!newLabel.labelName.trim() || !newLabel.colorCode) {
      addToast('Tên nhãn và mã màu là bắt buộc', 'error');
      return;
    }

    setIsCreating(true);
    try {
      await labelApi.createLabel({
        labelName: newLabel.labelName.trim(),
        colorCode: newLabel.colorCode,
        labelType: newLabel.labelType,
        description: newLabel.description || null,
        shortcutKey: newLabel.shortcutKey || null
      });
      addToast('Tạo nhãn thành công!', 'success');
      setShowCreateLabelModal(false);
      setNewLabel({
        labelName: '',
        colorCode: '#3b82f6',
        labelType: 'OBJECT',
        description: '',
        shortcutKey: ''
      });
      fetchLabels(); // Refresh list
    } catch (error: any) {
      addToast(error.message || 'Không thể tạo nhãn', 'error');
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditClick = (label: Label) => {
    setEditingLabel(label);
    setEditLabel({
      labelName: getLabelName(label),
      colorCode: getLabelColor(label),
      labelType: label.labelType || 'OBJECT',
      description: label.description || '',
      shortcutKey: label.shortcutKey || ''
    });
    setShowEditLabelModal(true);
  };

  const handleUpdateLabel = async () => {
    if (!editingLabel || !editLabel.labelName.trim()) {
      addToast('Tên nhãn là bắt buộc', 'error');
      return;
    }

    setIsUpdating(true);
    try {
      await labelApi.updateLabel(getLabelId(editingLabel), {
        labelName: editLabel.labelName.trim(),
        colorCode: editLabel.colorCode,
        labelType: editLabel.labelType,
        description: editLabel.description || null,
        shortcutKey: editLabel.shortcutKey || null
      });
      addToast('Cập nhật nhãn thành công!', 'success');
      setShowEditLabelModal(false);
      setEditingLabel(null);
      fetchLabels(); // Refresh list
    } catch (error: any) {
      addToast(error.message || 'Không thể cập nhật nhãn', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteLabel = async (labelId: number) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa nhãn này?')) {
      return;
    }

    setIsDeleting(true);
    try {
      await labelApi.deleteLabel(labelId);
      addToast('Xóa nhãn thành công!', 'success');
      fetchLabels(); // Refresh list
    } catch (error: any) {
      addToast(error.message || 'Không thể xóa nhãn', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const fetchLabelRules = async () => {
    try {
      const data = await labelRuleApi.getAllRules();
      setLabelRules(data || []);
    } catch (error) {
      console.error('Failed to fetch label rules:', error);
    }
  };

  const handleCreateRule = async () => {
    if (!newRule.name.trim()) {
      addToast('Tên rule là bắt buộc', 'error');
      return;
    }

    setIsCreatingRule(true);
    try {
      await labelRuleApi.createRule({
        name: newRule.name.trim(),
        ruleContent: newRule.ruleContent || null
      });
      addToast('Tạo rule thành công!', 'success');
      setShowCreateRuleModal(false);
      setNewRule({
        name: '',
        ruleContent: ''
      });
      fetchLabelRules(); // Refresh list
    } catch (error: any) {
      addToast(error.message || 'Không thể tạo rule', 'error');
    } finally {
      setIsCreatingRule(false);
    }
  };

  // Helper to get label name/color from backend response
  const getLabelName = (label: Label) => label.labelName || label.label_name || 'Unknown';
  const getLabelColor = (label: Label) => label.colorCode || label.color_code || '#3b82f6';
  const getLabelId = (label: Label) => label.labelId || label.label_id || 0;

  // Helper for rules
  const getRuleId = (rule: LabelRule) => rule.ruleId || rule.rule_id || 0;
  const getRuleContent = (rule: LabelRule) => rule.ruleContent || rule.rule_content || '';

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
              🏷️ Quản lý nhãn & quy tắc
            </h1>
            <p style={{
              margin: 0,
              fontSize: '16px',
              color: '#94a3b8'
            }}>
              Quản lý labels và label rules cho các dự án gán nhãn
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setShowCreateLabelModal(true)}
              style={{
                padding: '12px 20px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.3)';
              }}
            >
              <span>🏷️</span>
              Tạo Label
            </button>
            <button
              onClick={() => setShowCreateRuleModal(true)}
              style={{
                padding: '12px 20px',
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
              <span>📋</span>
              Tạo Rule
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          background: 'rgba(15, 23, 42, 0.6)',
          borderRadius: '12px',
          padding: '4px',
          border: '1px solid rgba(71, 85, 105, 0.4)'
        }}>
          <button
            onClick={() => setActiveTab('labels')}
            style={{
              flex: 1,
              padding: '12px 20px',
              background: activeTab === 'labels' ? 'rgba(59, 130, 246, 0.3)' : 'transparent',
              border: 'none',
              borderRadius: '8px',
              color: activeTab === 'labels' ? '#60a5fa' : '#94a3b8',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            🏷️ Labels ({labels.length})
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            style={{
              flex: 1,
              padding: '12px 20px',
              background: activeTab === 'rules' ? 'rgba(59, 130, 246, 0.3)' : 'transparent',
              border: 'none',
              borderRadius: '8px',
              color: activeTab === 'rules' ? '#60a5fa' : '#94a3b8',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            📋 Label Rules ({labelRules.length})
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'labels' ? (
        // Labels Grid
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {labels.map((label) => (
            <div
              key={getLabelId(label)}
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: getLabelColor(label),
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  color: 'white',
                  fontWeight: '600',
                  boxShadow: `0 8px 20px ${getLabelColor(label)}40`
                }}>
                  🏷️
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#f8fafc',
                    marginBottom: '4px'
                  }}>
                    {getLabelName(label)}
                  </h3>
                  <div style={{
                    fontSize: '12px',
                    color: '#94a3b8',
                    fontFamily: 'monospace'
                  }}>
                    {getLabelColor(label)}
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '16px',
                borderTop: '1px solid rgba(71, 85, 105, 0.3)'
              }}>
                <div style={{
                  padding: '4px 12px',
                  background: `${getLabelColor(label)}20`,
                  borderRadius: '16px',
                  fontSize: '11px',
                  fontWeight: '600',
                  color: getLabelColor(label)
                }}>
                  ID: {getLabelId(label)}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => handleEditClick(label)}
                    disabled={isDeleting}
                    style={{
                      padding: '6px 12px',
                      background: 'rgba(59, 130, 246, 0.2)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '6px',
                      color: '#60a5fa',
                      fontSize: '11px',
                      fontWeight: '500',
                      cursor: isDeleting ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!isDeleting) e.currentTarget.style.background = 'rgba(59, 130, 246, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)';
                    }}
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteLabel(getLabelId(label))}
                    disabled={isDeleting}
                    style={{
                      padding: '6px 12px',
                      background: 'rgba(239, 68, 68, 0.2)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      borderRadius: '6px',
                      color: '#ef4444',
                      fontSize: '11px',
                      fontWeight: '500',
                      cursor: isDeleting ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!isDeleting) e.currentTarget.style.background = 'rgba(239, 68, 68, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Label Rules List
        <div style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          {labelRules.map((rule, index) => (
            <div
              key={rule.rule_id}
              style={{
                padding: '24px',
                borderBottom: index < labelRules.length - 1 ? '1px solid rgba(71, 85, 105, 0.3)' : 'none',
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
                  📋
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <h3 style={{
                      margin: 0,
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#f8fafc'
                    }}>
                      {rule.name}
                    </h3>
                    <div style={{
                      padding: '4px 8px',
                      background: 'rgba(139, 92, 246, 0.2)',
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: '#a78bfa',
                      fontWeight: '500'
                    }}>
                      Rule #{rule.rule_id}
                    </div>
                  </div>

                  <p style={{
                    margin: '0 0 16px 0',
                    fontSize: '14px',
                    color: '#94a3b8',
                    lineHeight: '1.6'
                  }}>
                    {rule.rule_content}
                  </p>

                  {/* Associated Labels */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px' }}>
                      Associated Labels ({rule.labels?.length || 0}):
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {rule.labels?.map((label) => (
                        <div
                          key={label.label_id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 8px',
                            background: `${label.color_code}20`,
                            borderRadius: '12px',
                            fontSize: '11px',
                            fontWeight: '500',
                            color: label.color_code
                          }}
                        >
                          <div style={{
                            width: '8px',
                            height: '8px',
                            backgroundColor: label.color_code,
                            borderRadius: '50%'
                          }} />
                          {label.label_name}
                        </div>
                      ))}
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
                      ✏️ Chỉnh sửa rule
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
                      🏷️ Quản lý labels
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
                      🗑️ Xóa
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Label Modal */}
      {showCreateLabelModal && (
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
              🏷️ Tạo label mới
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Tên nhãn *</label>
                <input
                  type="text"
                  placeholder="Tên label (vd: Person, Car, Building)"
                  value={newLabel.labelName}
                  onChange={(e) => setNewLabel({ ...newLabel, labelName: e.target.value })}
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
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Mã màu *</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input
                    type="color"
                    value={newLabel.colorCode}
                    onChange={(e) => setNewLabel({ ...newLabel, colorCode: e.target.value })}
                    style={{
                      width: '48px',
                      height: '48px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Mã màu (vd: #3b82f6)"
                    value={newLabel.colorCode}
                    onChange={(e) => setNewLabel({ ...newLabel, colorCode: e.target.value })}
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(71, 85, 105, 0.4)',
                      borderRadius: '8px',
                      color: '#f8fafc',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Loại nhãn *</label>
                <select
                  value={newLabel.labelType}
                  onChange={(e) => setNewLabel({ ...newLabel, labelType: e.target.value })}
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
                  <option value="OBJECT">Object Detection</option>
                  <option value="CLASSIFICATION">Classification</option>
                  <option value="SEGMENTATION">Segmentation</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Phím tắt (tùy chọn)</label>
                <input
                  type="text"
                  placeholder="VD: P"
                  value={newLabel.shortcutKey}
                  onChange={(e) => setNewLabel({ ...newLabel, shortcutKey: e.target.value.slice(0, 1).toUpperCase() })}
                  maxLength={1}
                  style={{
                    width: '80px',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    textAlign: 'center'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowCreateLabelModal(false)}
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
                onClick={handleCreateLabel}
                disabled={isCreating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: isCreating ? 'rgba(16, 185, 129, 0.5)' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isCreating ? 'not-allowed' : 'pointer',
                  opacity: isCreating ? 0.7 : 1
                }}
              >
                {isCreating ? 'Đang tạo...' : 'Tạo label'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Label Modal */}
      {showEditLabelModal && editingLabel && (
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
              ✏️ Cập nhật label
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Tên nhãn *</label>
                <input
                  type="text"
                  placeholder="Tên label (vd: Person, Car, Building)"
                  value={editLabel.labelName}
                  onChange={(e) => setEditLabel({ ...editLabel, labelName: e.target.value })}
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
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Mã màu *</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input
                    type="color"
                    value={editLabel.colorCode}
                    onChange={(e) => setEditLabel({ ...editLabel, colorCode: e.target.value })}
                    style={{
                      width: '48px',
                      height: '48px',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Mã màu (vd: #3b82f6)"
                    value={editLabel.colorCode}
                    onChange={(e) => setEditLabel({ ...editLabel, colorCode: e.target.value })}
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      background: 'rgba(15, 23, 42, 0.6)',
                      border: '1px solid rgba(71, 85, 105, 0.4)',
                      borderRadius: '8px',
                      color: '#f8fafc',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Loại nhãn *</label>
                <select
                  value={editLabel.labelType}
                  onChange={(e) => setEditLabel({ ...editLabel, labelType: e.target.value })}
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
                  <option value="OBJECT">Object Detection</option>
                  <option value="CLASSIFICATION">Classification</option>
                  <option value="SEGMENTATION">Segmentation</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Phím tắt (tùy chọn)</label>
                <input
                  type="text"
                  placeholder="VD: P"
                  value={editLabel.shortcutKey}
                  onChange={(e) => setEditLabel({ ...editLabel, shortcutKey: e.target.value.slice(0, 1).toUpperCase() })}
                  maxLength={1}
                  style={{
                    width: '80px',
                    padding: '12px 16px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(71, 85, 105, 0.4)',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '14px',
                    outline: 'none',
                    textAlign: 'center'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowEditLabelModal(false);
                  setEditingLabel(null);
                }}
                disabled={isUpdating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(107, 114, 128, 0.2)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '8px',
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isUpdating ? 'not-allowed' : 'pointer'
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleUpdateLabel}
                disabled={isUpdating}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: isUpdating ? 'rgba(59, 130, 246, 0.5)' : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isUpdating ? 'not-allowed' : 'pointer',
                  opacity: isUpdating ? 0.7 : 1
                }}
              >
                {isUpdating ? 'Đang cập nhật...' : 'Cập nhật'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Rule Modal */}
      {showCreateRuleModal && (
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
              📋 Tạo label rule mới
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Tên rule *</label>
                <input
                  type="text"
                  placeholder="Tên rule (vd: Object Detection Rules)"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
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
                <label style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px', display: 'block' }}>Nội dung rule</label>
                <textarea
                  placeholder="Nội dung rule (vd: Detect and label all visible objects with bounding boxes...)"
                  rows={4}
                  value={newRule.ruleContent}
                  onChange={(e) => setNewRule({ ...newRule, ruleContent: e.target.value })}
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
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowCreateRuleModal(false)}
                disabled={isCreatingRule}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(107, 114, 128, 0.2)',
                  border: '1px solid rgba(107, 114, 128, 0.3)',
                  borderRadius: '8px',
                  color: '#9ca3af',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: isCreatingRule ? 'not-allowed' : 'pointer'
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleCreateRule}
                disabled={isCreatingRule}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: isCreatingRule ? 'rgba(59, 130, 246, 0.5)' : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isCreatingRule ? 'not-allowed' : 'pointer',
                  opacity: isCreatingRule ? 0.7 : 1
                }}
              >
                {isCreatingRule ? 'Đang tạo...' : 'Tạo rule'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernLabelsPage;