import React, { useState, useEffect } from "react";
import { userApi } from "../../api/userApi";
import { useToast } from "../../context/ToastContext";

interface User {
  userId: number;
  username: string;
  email: string;
  fullName: string;
  status: string;
  roleName: string;
  createdAt: string;
}

const PendingUsersPage: React.FC = () => {
  const [pendingUsers, setPendingUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const { showToast } = useToast();

  const loadPendingUsers = async () => {
    try {
      setIsLoading(true);
      const response = await userApi.getPendingUsers({ page, size: 10 });
      setPendingUsers(response.content || []);
      setTotalPages(response.totalPages || 0);
    } catch (error: any) {
      showToast(error.message || "Failed to load pending users", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPendingUsers();
  }, [page]);

  const handleApprove = async (userId: number, username: string) => {
    if (!confirm(`Bạn có chắc muốn duyệt tài khoản của ${username}?`)) {
      return;
    }

    try {
      await userApi.approveUser(userId);
      showToast(`Đã duyệt tài khoản ${username}`, "success");
      loadPendingUsers(); // Reload list
    } catch (error: any) {
      showToast(error.message || "Failed to approve user", "error");
    }
  };

  const handleReject = async (userId: number, username: string) => {
    const reason = prompt(`Lý do từ chối tài khoản ${username}:`);
    if (reason === null) return; // User cancelled

    try {
      await userApi.rejectUser(userId, reason);
      showToast(`Đã từ chối tài khoản ${username}`, "info");
      loadPendingUsers(); // Reload list
    } catch (error: any) {
      showToast(error.message || "Failed to reject user", "error");
    }
  };

  if (isLoading && pendingUsers.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
          color: "#94a3b8",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>⏳</div>
          <div>Đang tải...</div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "32px",
        minHeight: "100%",
        background: "transparent",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "rgba(30, 41, 59, 0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(71, 85, 105, 0.3)",
          borderRadius: "16px",
          padding: "32px",
          marginBottom: "32px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "28px",
                fontWeight: "700",
                color: "#f8fafc",
                marginBottom: "8px",
              }}
            >
              ⏳ Tài khoản chờ duyệt
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: "16px",
                color: "#94a3b8",
              }}
            >
              {pendingUsers.length} tài khoản đang chờ phê duyệt từ Admin
            </p>
          </div>
          <button
            onClick={loadPendingUsers}
            disabled={isLoading}
            style={{
              padding: "12px 24px",
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              border: "none",
              borderRadius: "12px",
              color: "white",
              fontSize: "14px",
              fontWeight: "600",
              cursor: isLoading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 14px rgba(16, 185, 129, 0.3)",
              transition: "all 0.2s ease",
              opacity: isLoading ? 0.6 : 1,
            }}
          >
            🔄 Làm mới
          </button>
        </div>
      </div>

      {/* Empty State */}
      {pendingUsers.length === 0 && !isLoading && (
        <div
          style={{
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(71, 85, 105, 0.3)",
            borderRadius: "16px",
            padding: "64px 32px",
            textAlign: "center",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          }}
        >
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>✅</div>
          <h3
            style={{
              margin: "0 0 8px 0",
              fontSize: "20px",
              fontWeight: "600",
              color: "#f8fafc",
            }}
          >
            Không có tài khoản chờ duyệt
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              color: "#94a3b8",
            }}
          >
            Tất cả tài khoản đăng ký đã được xử lý
          </p>
        </div>
      )}

      {/* Pending Users List */}
      {pendingUsers.length > 0 && (
        <div
          style={{
            display: "grid",
            gap: "24px",
          }}
        >
          {pendingUsers.map((user) => (
            <div
              key={user.userId}
              style={{
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(71, 85, 105, 0.3)",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "24px" }}
              >
                {/* User Avatar */}
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    background:
                      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    flexShrink: 0,
                  }}
                >
                  👤
                </div>

                {/* User Info */}
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: "20px",
                      fontWeight: "600",
                      color: "#f8fafc",
                    }}
                  >
                    {user.fullName}
                  </h3>
                  <div
                    style={{ display: "flex", gap: "24px", fontSize: "14px" }}
                  >
                    <div style={{ color: "#94a3b8" }}>
                      <span style={{ color: "#64748b" }}>👤</span>{" "}
                      {user.username}
                    </div>
                    <div style={{ color: "#94a3b8" }}>
                      <span style={{ color: "#64748b" }}>📧</span> {user.email}
                    </div>
                    <div style={{ color: "#94a3b8" }}>
                      <span style={{ color: "#64748b" }}>🏷️</span>{" "}
                      {user.roleName}
                    </div>
                    <div style={{ color: "#94a3b8" }}>
                      <span style={{ color: "#64748b" }}>📅</span>{" "}
                      {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <div
                  style={{
                    padding: "8px 16px",
                    background: "rgba(251, 191, 36, 0.2)",
                    borderRadius: "8px",
                    border: "1px solid rgba(251, 191, 36, 0.3)",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#fbbf24",
                  }}
                >
                  ⏳ PENDING
                </div>

                {/* Action Buttons */}
                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    onClick={() => handleApprove(user.userId, user.username)}
                    style={{
                      padding: "10px 20px",
                      background:
                        "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      border: "none",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 16px rgba(16, 185, 129, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 12px rgba(16, 185, 129, 0.3)";
                    }}
                  >
                    ✅ Duyệt
                  </button>

                  <button
                    onClick={() => handleReject(user.userId, user.username)}
                    style={{
                      padding: "10px 20px",
                      background:
                        "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                      border: "none",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 16px rgba(239, 68, 68, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 12px rgba(239, 68, 68, 0.3)";
                    }}
                  >
                    ❌ Từ chối
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            marginTop: "32px",
            display: "flex",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            style={{
              padding: "10px 20px",
              background:
                page === 0
                  ? "rgba(71, 85, 105, 0.3)"
                  : "rgba(59, 130, 246, 0.2)",
              border: "1px solid rgba(71, 85, 105, 0.4)",
              borderRadius: "10px",
              color: page === 0 ? "#64748b" : "#f8fafc",
              fontSize: "14px",
              fontWeight: "600",
              cursor: page === 0 ? "not-allowed" : "pointer",
            }}
          >
            ← Trước
          </button>
          <div
            style={{
              padding: "10px 20px",
              color: "#f8fafc",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            Trang {page + 1} / {totalPages}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            style={{
              padding: "10px 20px",
              background:
                page >= totalPages - 1
                  ? "rgba(71, 85, 105, 0.3)"
                  : "rgba(59, 130, 246, 0.2)",
              border: "1px solid rgba(71, 85, 105, 0.4)",
              borderRadius: "10px",
              color: page >= totalPages - 1 ? "#64748b" : "#f8fafc",
              fontSize: "14px",
              fontWeight: "600",
              cursor: page >= totalPages - 1 ? "not-allowed" : "pointer",
            }}
          >
            Sau →
          </button>
        </div>
      )}
    </div>
  );
};

export default PendingUsersPage;
