import * as React from "react";
import { cn } from "../../utils/cn";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Define role-specific navigation links
    const adminLinks = [
        { to: "/admin/users", label: "Quản lý người dùng", icon: "group" },
        { to: "/admin/logs", label: "Theo dõi nhật ký", icon: "history" },
    ];

    const managerLinks = [
        { to: "/manager/dashboard", label: "Dashboard", icon: "dashboard" },
        { to: "/manager/projects", label: "Projects", icon: "folder" },
        { to: "/manager/labels", label: "Tạo nhãn", icon: "label" },
        { to: "/manager/policies", label: "Tạo policy", icon: "policy" },
    ];

    // Select links based on user role (source of truth from AuthContext)
    const links = user?.role === "ADMIN" ? adminLinks : managerLinks;

    // Determine role display and badge
    const roleDisplay = user?.role === "ADMIN" ? "Admin" : "Manager";
    const roleBadge = user?.role === "ADMIN" ? "AD" : "MG";
    const roleColor = user?.role === "ADMIN" ? "text-red-500" : "text-manager-primary";

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Determine role-based home route
    const getHomeRoute = () => {
        switch (user?.role) {
            case 'ADMIN':
                return '/admin';
            case 'MANAGER':
                return '/manager';
            case 'ANNOTATOR':
                return '/annotator';
            case 'REVIEWER':
                return '/reviewer';
            default:
                return '/login';
        }
    };

    const handleTitleClick = () => {
        navigate(getHomeRoute());
    };

    return (
        <aside className="w-64 border-r border-border bg-card text-card-foreground flex flex-col h-screen fixed left-0 top-0">
            <div className="h-16 flex items-center justify-center px-4 border-b border-border">
                <span
                    className="font-bold text-xl tracking-tight cursor-pointer hover:opacity-80 transition-opacity select-none"
                    onClick={handleTitleClick}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <span className="text-foreground">DataLabel</span><span className={roleColor}>Core</span>
                </span>
            </div>

            <nav className="flex-1 py-4 px-2 space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => cn(
                            "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150",
                            isActive
                                ? user?.role === "ADMIN"
                                    ? "bg-red-500/10 text-red-500"
                                    : "bg-manager-primary/10 text-manager-primary"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                    >
                        {link.icon && (
                            <span className="material-symbols-outlined mr-3 text-[20px]" style={{ width: '20px', height: '20px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                {link.icon}
                            </span>
                        )}
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-border">
                <div
                    className="flex items-center cursor-pointer hover:bg-muted/50 p-2 rounded transition-colors"
                    onClick={handleLogout}
                >
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                        {roleBadge}
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-foreground">{roleDisplay}</p>
                        <p className="text-xs text-muted-foreground">Logout</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
