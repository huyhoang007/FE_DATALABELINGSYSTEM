import React, { useState } from "react";

interface ModernRegisterFormProps {
  onRegister: (userData: {
    username: string;
    email: string;
    password: string;
    fullName: string;
  }) => Promise<void> | void;
  onSwitchToLogin?: () => void;
}

const ModernRegisterForm: React.FC<ModernRegisterFormProps> = ({
  onRegister,
  onSwitchToLogin,
}) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Backend needs: username, email, password, fullName
      await onRegister({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
      });
    } catch (error) {
      // Error handling is done in parent component
      console.error("Registration error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Background Pattern */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
          radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
        `,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "500px",
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              color: "#f8fafc",
              fontSize: "24px",
              fontWeight: "300",
              margin: "0 0 30px 0",
              letterSpacing: "0.5px",
            }}
          >
            Tạo tài khoản mới
          </h1>
        </div>

        {/* Register Card */}
        <div
          style={{
            background: "rgba(30, 41, 59, 0.8)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(71, 85, 105, 0.3)",
            borderRadius: "16px",
            padding: "40px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* Logo/Icon */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px auto",
                boxShadow: "0 10px 25px rgba(139, 92, 246, 0.3)",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2
              style={{
                color: "#f8fafc",
                fontSize: "28px",
                fontWeight: "600",
                margin: 0,
                letterSpacing: "1px",
              }}
            >
              DATA LABELING SYSTEM
            </h2>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit}>
            {/* Username Field */}
            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  color: "#cbd5e1",
                  fontSize: "14px",
                  fontWeight: "500",
                  marginBottom: "8px",
                }}
              >
                Username
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => handleInputChange("username", e.target.value)}
                placeholder="Enter username"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: `1px solid ${errors.username ? "#ef4444" : "rgba(71, 85, 105, 0.4)"}`,
                  borderRadius: "8px",
                  color: "#f8fafc",
                  fontSize: "16px",
                  outline: "none",
                  transition: "all 0.2s ease",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = errors.username
                    ? "#ef4444"
                    : "#3b82f6";
                  e.target.style.boxShadow = `0 0 0 3px ${errors.username ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.username
                    ? "#ef4444"
                    : "rgba(71, 85, 105, 0.4)";
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.username && (
                <div
                  style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.username}
                </div>
              )}
            </div>

            {/* Full Name Field */}
            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  color: "#cbd5e1",
                  fontSize: "14px",
                  fontWeight: "500",
                  marginBottom: "8px",
                }}
              >
                Full Name
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                placeholder="Enter your full name"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: `1px solid ${errors.fullName ? "#ef4444" : "rgba(71, 85, 105, 0.4)"}`,
                  borderRadius: "8px",
                  color: "#f8fafc",
                  fontSize: "16px",
                  outline: "none",
                  transition: "all 0.2s ease",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = errors.fullName
                    ? "#ef4444"
                    : "#3b82f6";
                  e.target.style.boxShadow = `0 0 0 3px ${errors.fullName ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.fullName
                    ? "#ef4444"
                    : "rgba(71, 85, 105, 0.4)";
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.fullName && (
                <div
                  style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.fullName}
                </div>
              )}
            </div>

            {/* Email Field */}
            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  color: "#cbd5e1",
                  fontSize: "14px",
                  fontWeight: "500",
                  marginBottom: "8px",
                }}
              >
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter your email"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: `1px solid ${errors.email ? "#ef4444" : "rgba(71, 85, 105, 0.4)"}`,
                  borderRadius: "8px",
                  color: "#f8fafc",
                  fontSize: "16px",
                  outline: "none",
                  transition: "all 0.2s ease",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = errors.email
                    ? "#ef4444"
                    : "#3b82f6";
                  e.target.style.boxShadow = `0 0 0 3px ${errors.email ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.email
                    ? "#ef4444"
                    : "rgba(71, 85, 105, 0.4)";
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.email && (
                <div
                  style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.email}
                </div>
              )}
            </div>

            {/* Password Fields */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                marginBottom: "32px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    color: "#cbd5e1",
                    fontSize: "14px",
                    fontWeight: "500",
                    marginBottom: "8px",
                  }}
                >
                  Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) =>
                      handleInputChange("password", e.target.value)
                    }
                    placeholder="Enter password"
                    style={{
                      width: "100%",
                      padding: "14px 50px 14px 16px",
                      background: "rgba(15, 23, 42, 0.6)",
                      border: `1px solid ${errors.password ? "#ef4444" : "rgba(71, 85, 105, 0.4)"}`,
                      borderRadius: "8px",
                      color: "#f8fafc",
                      fontSize: "16px",
                      outline: "none",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = errors.password
                        ? "#ef4444"
                        : "#3b82f6";
                      e.target.style.boxShadow = `0 0 0 3px ${errors.password ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"}`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.password
                        ? "#ef4444"
                        : "rgba(71, 85, 105, 0.4)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "#64748b",
                      cursor: "pointer",
                      padding: "4px",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {showPassword ? (
                        <path
                          d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : (
                        <path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                  </button>
                </div>
                {errors.password && (
                  <div
                    style={{
                      color: "#ef4444",
                      fontSize: "12px",
                      marginTop: "4px",
                    }}
                  >
                    {errors.password}
                  </div>
                )}
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    color: "#cbd5e1",
                    fontSize: "14px",
                    fontWeight: "500",
                    marginBottom: "8px",
                  }}
                >
                  Confirm Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                    placeholder="Confirm password"
                    style={{
                      width: "100%",
                      padding: "14px 50px 14px 16px",
                      background: "rgba(15, 23, 42, 0.6)",
                      border: `1px solid ${errors.confirmPassword ? "#ef4444" : "rgba(71, 85, 105, 0.4)"}`,
                      borderRadius: "8px",
                      color: "#f8fafc",
                      fontSize: "16px",
                      outline: "none",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = errors.confirmPassword
                        ? "#ef4444"
                        : "#3b82f6";
                      e.target.style.boxShadow = `0 0 0 3px ${errors.confirmPassword ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"}`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.confirmPassword
                        ? "#ef4444"
                        : "rgba(71, 85, 105, 0.4)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "#64748b",
                      cursor: "pointer",
                      padding: "4px",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {showConfirmPassword ? (
                        <path
                          d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : (
                        <path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div
                    style={{
                      color: "#ef4444",
                      fontSize: "12px",
                      marginTop: "4px",
                    }}
                  >
                    {errors.confirmPassword}
                  </div>
                )}
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "16px",
                background: isLoading
                  ? "rgba(139, 92, 246, 0.6)"
                  : "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                border: "none",
                borderRadius: "8px",
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                cursor: isLoading ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 4px 14px rgba(139, 92, 246, 0.3)",
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(139, 92, 246, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 14px rgba(139, 92, 246, 0.3)";
                }
              }}
            >
              {isLoading && (
                <div
                  style={{
                    width: "20px",
                    height: "20px",
                    border: "2px solid rgba(255, 255, 255, 0.3)",
                    borderTop: "2px solid white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                  }}
                />
              )}
              Create Account
            </button>
          </form>

          {/* Login Link */}
          {onSwitchToLogin && (
            <div
              style={{
                textAlign: "center",
                marginTop: "24px",
                paddingTop: "24px",
                borderTop: "1px solid rgba(71, 85, 105, 0.3)",
              }}
            >
              <span style={{ color: "#64748b", fontSize: "14px" }}>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#8b5cf6",
                    fontSize: "14px",
                    cursor: "pointer",
                    textDecoration: "underline",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#a78bfa";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#8b5cf6";
                  }}
                >
                  Sign in
                </button>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* CSS Animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default ModernRegisterForm;
