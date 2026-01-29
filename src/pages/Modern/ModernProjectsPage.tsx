import React, { useState, useEffect } from "react";
// import { Project, User } from '../../types/cvat'; // Optional if types match, or define local interface
import { projectApi } from "../../api/projectApi";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";

// Define local interfaces matching backend response if needed,
// or mapped from 'types/cvat'.
// Backend ProjectResponse: { id, name, type, status, managerId, ... }
// We map it to UI expectation.

interface Project {
  project_id: number;
  name: string;
  data_type: string;
  status: string;
  manager_id?: number;
  manager?: { full_name: string };
  datasets?: any[];
}

const ModernProjectsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Data State
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form State
  const [newName, setNewName] = useState("");
  const [newDataType, setNewDataType] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Edit Form State
  const [editName, setEditName] = useState("");
  const [editDataType, setEditDataType] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState("");

  const { addToast } = useToast();
  const { user } = useAuth();

  // Load Projects on Mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      // Use getMyProjects or getAllProjects based on requirement.
      // Manager dashboard usually shows their own projects.
      const data = await projectApi.getMyProjects();
      // Map backend response fields to UI constraints if necessary
      // Backend: { id, name, type (IMAGE/VIDEO...), status, ... }
      // UI expects: project_id, name, data_type, status...
      const mappedProjects = data.map((p: any) => ({
        project_id: p.projectId, // Backend returns projectId, not id
        name: p.name,
        data_type: p.type
          ? p.type.toLowerCase()
          : p.dataType
            ? p.dataType.toLowerCase()
            : "unknown", // Handle type vs dataType naming
        status: p.status ? p.status.toLowerCase() : "unknown",
        manager_id: p.managerId,
        manager: { full_name: user?.username || "Me" }, // Backend might not return full manager obj in list
        datasets: [], // Backend might not return datasets in list summary
      }));
      setProjects(mappedProjects);
    } catch (error: any) {
      console.error("Failed to fetch projects", error);
      // addToast("Could not load projects", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateProject = async () => {
    if (!newName || !newDataType) {
      addToast("Please enter name and select data type", "error");
      return;
    }

    setIsCreating(true);
    try {
      await projectApi.createProject({
        name: newName,
        dataType: newDataType.toUpperCase(), // Backend expects uppercase enum
        description: newDescription.trim(), // Use actual description from form
      });
      addToast("Project created successfully!", "success");
      setShowCreateModal(false);
      setNewName("");
      setNewDataType("");
      setNewDescription("");
      fetchProjects(); // Refresh list
    } catch (error: any) {
      addToast(error.message || "Failed to create project", "error");
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setEditName(project.name);
    setEditDataType(project.data_type);
    setEditDescription("");
    setEditStatus(project.status);
    setShowEditModal(true);
  };

  const handleUpdateProject = async () => {
    if (!editingProject || !editName.trim()) {
      addToast("Tên dự án là bắt buộc", "error");
      return;
    }

    setIsUpdating(true);
    try {
      await projectApi.updateProject(editingProject.project_id, {
        name: editName.trim(),
        dataType: editDataType.toUpperCase(),
        description: editDescription || null,
        status: editStatus.toUpperCase(),
      });
      addToast("Cập nhật dự án thành công!", "success");
      setShowEditModal(false);
      setEditingProject(null);
      fetchProjects();
    } catch (error: any) {
      addToast(error.message || "Không thể cập nhật dự án", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteProject = async (projectId: number) => {
    if (
      !window.confirm(
        "Bạn có chắc chắn muốn ẩn dự án này? Dự án sẽ được chuyển sang trạng thái Inactive.",
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      await projectApi.deleteProject(projectId);
      addToast("Đã ẩn dự án thành công!", "success");
      fetchProjects();
    } catch (error: any) {
      addToast(error.message || "Không thể ẩn dự án", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "#94a3b8";
      case "in_progress":
        return "#10b981";
      case "completed":
        return "#3b82f6";
      case "paused":
        return "#f59e0b";
      case "inactive":
        return "#6b7280";
      default:
        return "#6b7280";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "draft":
        return "📋";
      case "in_progress":
        return "🔄";
      case "completed":
        return "✅";
      case "paused":
        return "⏸️";
      default:
        return "❓";
    }
  };

  const getDataTypeIcon = (dataType: string) => {
    switch (dataType) {
      case "image":
        return "🖼️";
      case "text":
        return "📝";
      case "video":
        return "🎥";
      case "audio":
        return "🎵";
      default:
        return "📄";
    }
  };

  const getDataTypeColor = (dataType: string) => {
    switch (dataType) {
      case "image":
        return "#8b5cf6";
      case "text":
        return "#06b6d4";
      case "video":
        return "#f59e0b";
      case "audio":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  const filteredProjects = projects.filter(
    (project) => selectedStatus === "all" || project.status === selectedStatus,
  );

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
            marginBottom: "24px",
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
              📁 Quản lý dự án
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: "16px",
                color: "#94a3b8",
              }}
            >
              Quản lý các dự án gán nhãn dữ liệu và datasets
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                background: "rgba(15, 23, 42, 0.6)",
                borderRadius: "8px",
                padding: "4px",
              }}
            >
              <button
                onClick={() => setViewMode("grid")}
                style={{
                  padding: "8px 12px",
                  background:
                    viewMode === "grid"
                      ? "rgba(59, 130, 246, 0.3)"
                      : "transparent",
                  border: "none",
                  borderRadius: "4px",
                  color: viewMode === "grid" ? "#60a5fa" : "#94a3b8",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                🔲 Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                style={{
                  padding: "8px 12px",
                  background:
                    viewMode === "list"
                      ? "rgba(59, 130, 246, 0.3)"
                      : "transparent",
                  border: "none",
                  borderRadius: "4px",
                  color: viewMode === "list" ? "#60a5fa" : "#94a3b8",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                📋 List
              </button>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              style={{
                padding: "12px 24px",
                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                border: "none",
                borderRadius: "12px",
                color: "white",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 14px rgba(59, 130, 246, 0.3)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(59, 130, 246, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 14px rgba(59, 130, 246, 0.3)";
              }}
            >
              <span>➕</span>
              Tạo dự án mới
            </button>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              padding: "16px",
              background: "rgba(148, 163, 184, 0.1)",
              borderRadius: "12px",
              border: "1px solid rgba(148, 163, 184, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#94a3b8",
                marginBottom: "4px",
              }}
            >
              {projects.filter((p) => p.status === "draft").length}
            </div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>Bản nháp</div>
          </div>
          <div
            style={{
              padding: "16px",
              background: "rgba(16, 185, 129, 0.1)",
              borderRadius: "12px",
              border: "1px solid rgba(16, 185, 129, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#10b981",
                marginBottom: "4px",
              }}
            >
              {projects.filter((p) => p.status === "in_progress").length}
            </div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>
              Đang tiến hành
            </div>
          </div>
          <div
            style={{
              padding: "16px",
              background: "rgba(245, 158, 11, 0.1)",
              borderRadius: "12px",
              border: "1px solid rgba(245, 158, 11, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#f59e0b",
                marginBottom: "4px",
              }}
            >
              {projects.filter((p) => p.status === "paused").length}
            </div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>Tạm dừng</div>
          </div>
          <div
            style={{
              padding: "16px",
              background: "rgba(59, 130, 246, 0.1)",
              borderRadius: "12px",
              border: "1px solid rgba(59, 130, 246, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#3b82f6",
                marginBottom: "4px",
              }}
            >
              {projects.filter((p) => p.status === "completed").length}
            </div>
            <div style={{ fontSize: "12px", color: "#94a3b8" }}>Hoàn thành</div>
          </div>
        </div>

        {/* Filter */}
        <div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              padding: "8px 12px",
              background: "rgba(15, 23, 42, 0.6)",
              border: "1px solid rgba(71, 85, 105, 0.4)",
              borderRadius: "8px",
              color: "#f8fafc",
              fontSize: "14px",
              outline: "none",
              cursor: "pointer",
            }}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="draft">Bản nháp</option>
            <option value="in_progress">Đang tiến hành</option>
            <option value="paused">Tạm dừng</option>
            <option value="completed">Hoàn thành</option>
          </select>
        </div>
      </div>

      {/* Projects Display */}
      {viewMode === "grid" ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
            gap: "24px",
          }}
        >
          {filteredProjects.map((project) => (
            <div
              key={project.project_id}
              style={{
                background: "rgba(30, 41, 59, 0.8)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(71, 85, 105, 0.3)",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 40px rgba(0, 0, 0, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(0, 0, 0, 0.2)";
              }}
            >
              {/* Project Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: `${getDataTypeColor(project.data_type)}20`,
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    border: `2px solid ${getDataTypeColor(project.data_type)}30`,
                  }}
                >
                  {getDataTypeIcon(project.data_type)}
                </div>
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#f8fafc",
                      marginBottom: "4px",
                    }}
                  >
                    {project.name}
                  </h3>
                  <div
                    style={{
                      padding: "4px 8px",
                      background: `${getDataTypeColor(project.data_type)}20`,
                      borderRadius: "12px",
                      fontSize: "11px",
                      color: getDataTypeColor(project.data_type),
                      fontWeight: "500",
                      display: "inline-block",
                    }}
                  >
                    {project.data_type}
                  </div>
                </div>
                <div
                  style={{
                    padding: "6px 12px",
                    background: `${getStatusColor(project.status)}20`,
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: getStatusColor(project.status),
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {getStatusIcon(project.status)}
                  {project.status}
                </div>
              </div>

              {/* Project Info */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: "14px", color: "#94a3b8" }}>
                    Manager:
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#f8fafc",
                    }}
                  >
                    {project.manager?.full_name}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: "14px", color: "#94a3b8" }}>
                    Datasets:
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#f8fafc",
                    }}
                  >
                    {project.datasets?.length || 0} datasets
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(71, 85, 105, 0.3)",
                }}
              >
                <button
                  onClick={() => handleEditClick(project)}
                  disabled={isDeleting}
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    background: "rgba(59, 130, 246, 0.2)",
                    border: "1px solid rgba(59, 130, 246, 0.3)",
                    borderRadius: "8px",
                    color: "#60a5fa",
                    fontSize: "12px",
                    fontWeight: "500",
                    cursor: isDeleting ? "not-allowed" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!isDeleting)
                      e.currentTarget.style.background =
                        "rgba(59, 130, 246, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background =
                      "rgba(59, 130, 246, 0.2)";
                  }}
                >
                  ✏️ Chỉnh sửa
                </button>
                <button
                  onClick={() => handleDeleteProject(project.project_id)}
                  disabled={isDeleting}
                  style={{
                    padding: "8px 12px",
                    background: "rgba(239, 68, 68, 0.2)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    borderRadius: "8px",
                    color: "#ef4444",
                    fontSize: "12px",
                    fontWeight: "500",
                    cursor: isDeleting ? "not-allowed" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!isDeleting)
                      e.currentTarget.style.background =
                        "rgba(239, 68, 68, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(239, 68, 68, 0.2)";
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
        <div
          style={{
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(71, 85, 105, 0.3)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          }}
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.project_id}
              style={{
                padding: "24px",
                borderBottom:
                  index < filteredProjects.length - 1
                    ? "1px solid rgba(71, 85, 105, 0.3)"
                    : "none",
                transition: "all 0.2s ease",
              }}
            >
              {/* List Item Content (Simplified for brevity, same structure as Grid item content or previous list item) */}
              <div className="text-gray-200">
                {project.name} - {project.status}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
      {showCreateModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "rgba(30, 41, 59, 0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(71, 85, 105, 0.3)",
              borderRadius: "16px",
              padding: "32px",
              width: "90%",
              maxWidth: "500px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px 0",
                fontSize: "24px",
                fontWeight: "600",
                color: "#f8fafc",
              }}
            >
              📁 Tạo dự án mới
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginBottom: "24px",
              }}
            >
              <input
                type="text"
                placeholder="Tên dự án"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                style={{
                  padding: "12px 16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid rgba(71, 85, 105, 0.4)",
                  borderRadius: "8px",
                  color: "#f8fafc",
                  fontSize: "14px",
                  outline: "none",
                }}
              />
              <select
                value={newDataType}
                onChange={(e) => setNewDataType(e.target.value)}
                style={{
                  padding: "12px 16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid rgba(71, 85, 105, 0.4)",
                  borderRadius: "8px",
                  color: "#f8fafc",
                  fontSize: "14px",
                  outline: "none",
                }}
              >
                <option value="">Chọn loại dữ liệu</option>
                <option value="image">Image</option>
                <option value="text">Text</option>
                <option value="video">Video</option>
                <option value="audio">Audio</option>
              </select>

              {/* Description Field */}
              <textarea
                placeholder="Nhập mô tả dự án..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                rows={4}
                style={{
                  padding: "12px 16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid rgba(71, 85, 105, 0.4)",
                  borderRadius: "8px",
                  color: "#f8fafc",
                  fontSize: "14px",
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
              />
              <label
                style={{
                  fontSize: "12px",
                  color: "#94a3b8",
                  marginTop: "-8px",
                }}
              >
                Mô tả (tùy chọn)
              </label>

              {/* Manager selection removed as per DTO - automatically assigned to current user */}
              <div style={{ fontSize: "12px", color: "#64748b" }}>
                Manager: <span className="text-white">{user?.username}</span>{" "}
                (Auto-assigned)
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => setShowCreateModal(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "rgba(107, 114, 128, 0.2)",
                  border: "1px solid rgba(107, 114, 128, 0.3)",
                  borderRadius: "8px",
                  color: "#9ca3af",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleCreateProject}
                disabled={isCreating}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: isCreating
                    ? "rgba(59, 130, 246, 0.5)"
                    : "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: isCreating ? "not-allowed" : "pointer",
                  opacity: isCreating ? 0.7 : 1,
                }}
              >
                {isCreating ? "Creating..." : "Tạo dự án"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {showEditModal && editingProject && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "rgba(30, 41, 59, 0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(71, 85, 105, 0.3)",
              borderRadius: "16px",
              padding: "32px",
              width: "90%",
              maxWidth: "500px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px 0",
                fontSize: "24px",
                fontWeight: "600",
                color: "#f8fafc",
              }}
            >
              ✏️ Cập nhật dự án
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginBottom: "24px",
              }}
            >
              <div>
                <label
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Tên dự án *
                </label>
                <input
                  type="text"
                  placeholder="Tên dự án"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(71, 85, 105, 0.4)",
                    borderRadius: "8px",
                    color: "#f8fafc",
                    fontSize: "14px",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Loại dữ liệu *
                </label>
                <select
                  value={editDataType}
                  onChange={(e) => setEditDataType(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(71, 85, 105, 0.4)",
                    borderRadius: "8px",
                    color: "#f8fafc",
                    fontSize: "14px",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="image">Image</option>
                  <option value="text">Text</option>
                  <option value="video">Video</option>
                  <option value="audio">Audio</option>
                </select>
              </div>

              <div>
                <label
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Trạng thái *
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(71, 85, 105, 0.4)",
                    borderRadius: "8px",
                    color: "#f8fafc",
                    fontSize: "14px",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="draft">Draft</option>
                  <option value="in_progress">In Progress</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Mô tả (tùy chọn)
                </label>
                <textarea
                  placeholder="Nhập mô tả dự án..."
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(71, 85, 105, 0.4)",
                    borderRadius: "8px",
                    color: "#f8fafc",
                    fontSize: "14px",
                    outline: "none",
                    resize: "vertical",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingProject(null);
                }}
                disabled={isUpdating}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "rgba(107, 114, 128, 0.2)",
                  border: "1px solid rgba(107, 114, 128, 0.3)",
                  borderRadius: "8px",
                  color: "#9ca3af",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: isUpdating ? "not-allowed" : "pointer",
                }}
              >
                Hủy
              </button>
              <button
                onClick={handleUpdateProject}
                disabled={isUpdating}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: isUpdating
                    ? "rgba(59, 130, 246, 0.5)"
                    : "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: isUpdating ? "not-allowed" : "pointer",
                  opacity: isUpdating ? 0.7 : 1,
                }}
              >
                {isUpdating ? "Đang cập nhật..." : "Cập nhật"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernProjectsPage;
