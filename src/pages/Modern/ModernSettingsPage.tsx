import React, { useState } from 'react';

const ModernSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    siteName: 'Data Labeling System',
    siteDescription: 'Hệ thống gán nhãn dữ liệu AI',
    allowRegistration: true,
    requireEmailVerification: true,
    maxFileSize: '100',
    allowedFileTypes: 'jpg,png,pdf,txt',
    sessionTimeout: '30',
    maxLoginAttempts: '5',
    enableAuditLog: true,
    enableNotifications: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUsername: '',
    smtpPassword: '',
    enableSSL: true
  });

  const tabs = [
    { id: 'general', label: 'Cài đặt chung', icon: '⚙️' },
    { id: 'security', label: 'Bảo mật', icon: '🔒' },
    { id: 'email', label: 'Email', icon: '📧' },
    { id: 'storage', label: 'Lưu trữ', icon: '💾' },
    { id: 'backup', label: 'Sao lưu', icon: '🔄' }
  ];

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const renderGeneralSettings = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          Tên hệ thống
        </label>
        <input
          type="text"
          value={settings.siteName}
          onChange={(e) => handleSettingChange('siteName', e.target.value)}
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
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          Mô tả hệ thống
        </label>
        <textarea
          value={settings.siteDescription}
          onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
          rows={3}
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

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc', marginBottom: '4px' }}>
            Cho phép đăng ký
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            Người dùng có thể tự đăng ký tài khoản mới
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.allowRegistration}
            onChange={(e) => handleSettingChange('allowRegistration', e.target.checked)}
            style={{ display: 'none' }}
          />
          <div style={{
            width: '48px',
            height: '24px',
            background: settings.allowRegistration ? '#3b82f6' : 'rgba(71, 85, 105, 0.5)',
            borderRadius: '12px',
            position: 'relative',
            transition: 'all 0.2s ease'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2px',
              left: settings.allowRegistration ? '26px' : '2px',
              transition: 'all 0.2s ease'
            }} />
          </div>
        </label>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc', marginBottom: '4px' }}>
            Xác thực email
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            Yêu cầu xác thực email khi đăng ký
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.requireEmailVerification}
            onChange={(e) => handleSettingChange('requireEmailVerification', e.target.checked)}
            style={{ display: 'none' }}
          />
          <div style={{
            width: '48px',
            height: '24px',
            background: settings.requireEmailVerification ? '#3b82f6' : 'rgba(71, 85, 105, 0.5)',
            borderRadius: '12px',
            position: 'relative',
            transition: 'all 0.2s ease'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2px',
              left: settings.requireEmailVerification ? '26px' : '2px',
              transition: 'all 0.2s ease'
            }} />
          </div>
        </label>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          Thời gian hết hạn phiên (phút)
        </label>
        <input
          type="number"
          value={settings.sessionTimeout}
          onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
          style={{
            width: '200px',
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

      <div>
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          Số lần đăng nhập sai tối đa
        </label>
        <input
          type="number"
          value={settings.maxLoginAttempts}
          onChange={(e) => handleSettingChange('maxLoginAttempts', e.target.value)}
          style={{
            width: '200px',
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

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc', marginBottom: '4px' }}>
            Bật nhật ký audit
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            Ghi lại tất cả hoạt động của người dùng
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.enableAuditLog}
            onChange={(e) => handleSettingChange('enableAuditLog', e.target.checked)}
            style={{ display: 'none' }}
          />
          <div style={{
            width: '48px',
            height: '24px',
            background: settings.enableAuditLog ? '#3b82f6' : 'rgba(71, 85, 105, 0.5)',
            borderRadius: '12px',
            position: 'relative',
            transition: 'all 0.2s ease'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2px',
              left: settings.enableAuditLog ? '26px' : '2px',
              transition: 'all 0.2s ease'
            }} />
          </div>
        </label>
      </div>
    </div>
  );

  const renderEmailSettings = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#f8fafc',
            marginBottom: '8px'
          }}>
            SMTP Host
          </label>
          <input
            type="text"
            value={settings.smtpHost}
            onChange={(e) => handleSettingChange('smtpHost', e.target.value)}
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
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#f8fafc',
            marginBottom: '8px'
          }}>
            SMTP Port
          </label>
          <input
            type="text"
            value={settings.smtpPort}
            onChange={(e) => handleSettingChange('smtpPort', e.target.value)}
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
      </div>

      <div>
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          SMTP Username
        </label>
        <input
          type="text"
          value={settings.smtpUsername}
          onChange={(e) => handleSettingChange('smtpUsername', e.target.value)}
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
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          SMTP Password
        </label>
        <input
          type="password"
          value={settings.smtpPassword}
          onChange={(e) => handleSettingChange('smtpPassword', e.target.value)}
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

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc', marginBottom: '4px' }}>
            Bật SSL/TLS
          </div>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            Sử dụng kết nối bảo mật cho email
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.enableSSL}
            onChange={(e) => handleSettingChange('enableSSL', e.target.checked)}
            style={{ display: 'none' }}
          />
          <div style={{
            width: '48px',
            height: '24px',
            background: settings.enableSSL ? '#3b82f6' : 'rgba(71, 85, 105, 0.5)',
            borderRadius: '12px',
            position: 'relative',
            transition: 'all 0.2s ease'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2px',
              left: settings.enableSSL ? '26px' : '2px',
              transition: 'all 0.2s ease'
            }} />
          </div>
        </label>
      </div>
    </div>
  );

  const renderStorageSettings = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          Kích thước file tối đa (MB)
        </label>
        <input
          type="number"
          value={settings.maxFileSize}
          onChange={(e) => handleSettingChange('maxFileSize', e.target.value)}
          style={{
            width: '200px',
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

      <div>
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          Định dạng file được phép
        </label>
        <input
          type="text"
          value={settings.allowedFileTypes}
          onChange={(e) => handleSettingChange('allowedFileTypes', e.target.value)}
          placeholder="jpg,png,pdf,txt"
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
        <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
          Phân cách bằng dấu phẩy (,)
        </div>
      </div>

      <div style={{
        padding: '20px',
        background: 'rgba(59, 130, 246, 0.1)',
        borderRadius: '12px',
        border: '1px solid rgba(59, 130, 246, 0.2)'
      }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#60a5fa' }}>
          📊 Thống kê lưu trữ
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc' }}>2.4 GB</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Đã sử dụng</div>
          </div>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc' }}>47.6 GB</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Còn lại</div>
          </div>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc' }}>1,234</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Tổng files</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBackupSettings = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{
        padding: '20px',
        background: 'rgba(16, 185, 129, 0.1)',
        borderRadius: '12px',
        border: '1px solid rgba(16, 185, 129, 0.2)'
      }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '600', color: '#10b981' }}>
          ✅ Sao lưu tự động
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>Lần cuối:</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>23/01/2024 02:00</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>Lần tiếp theo:</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>24/01/2024 02:00</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>Kích thước:</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>1.2 GB</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button style={{
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
        }}
        >
          🔄 Sao lưu ngay
        </button>
        
        <button style={{
          padding: '12px 24px',
          background: 'rgba(16, 185, 129, 0.2)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '8px',
          color: '#10b981',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(16, 185, 129, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)';
        }}
        >
          📥 Khôi phục
        </button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralSettings();
      case 'security': return renderSecuritySettings();
      case 'email': return renderEmailSettings();
      case 'storage': return renderStorageSettings();
      case 'backup': return renderBackupSettings();
      default: return renderGeneralSettings();
    }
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
        <h1 style={{
          margin: 0,
          fontSize: '28px',
          fontWeight: '700',
          color: '#f8fafc',
          marginBottom: '8px'
        }}>
          ⚙️ Cài đặt hệ thống
        </h1>
        <p style={{
          margin: 0,
          fontSize: '16px',
          color: '#94a3b8'
        }}>
          Cấu hình và tùy chỉnh các thông số hệ thống
        </p>
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>
        {/* Sidebar Tabs */}
        <div style={{
          width: '280px',
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(71, 85, 105, 0.3)',
          borderRadius: '16px',
          padding: '24px',
          height: 'fit-content',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 20px',
                  background: activeTab === tab.id ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                  border: activeTab === tab.id ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent',
                  borderRadius: '12px',
                  color: activeTab === tab.id ? '#60a5fa' : '#94a3b8',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.background = 'rgba(71, 85, 105, 0.3)';
                    e.currentTarget.style.color = '#f8fafc';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#94a3b8';
                  }
                }}
              >
                <span style={{ fontSize: '16px' }}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>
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
              {tabs.find(tab => tab.id === activeTab)?.icon} {tabs.find(tab => tab.id === activeTab)?.label}
            </h2>

            {renderTabContent()}

            {/* Save Button */}
            <div style={{ 
              marginTop: '32px',
              paddingTop: '24px',
              borderTop: '1px solid rgba(71, 85, 105, 0.3)',
              display: 'flex',
              gap: '12px'
            }}>
              <button style={{
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                💾 Lưu cài đặt
              </button>
              
              <button style={{
                padding: '12px 24px',
                background: 'rgba(107, 114, 128, 0.2)',
                border: '1px solid rgba(107, 114, 128, 0.3)',
                borderRadius: '8px',
                color: '#9ca3af',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(107, 114, 128, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(107, 114, 128, 0.2)';
              }}
              >
                🔄 Khôi phục mặc định
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernSettingsPage;