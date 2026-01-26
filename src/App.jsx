import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Agentation } from "agentation"; // ✅ thêm dòng này
import { ThemeProvider } from "./context/ThemeContext";
import { ThemeToggle } from "./components/ui/ThemeToggle";

import { Button } from "./components/ui/Button"; // (nếu chưa dùng có thể bỏ để tránh eslint warning)

// Pages (Placeholder)
import Login from "./pages/Login/Login";
import TaskList from "./pages/Annotator/TaskList";
import Workspace from "./pages/Annotator/Workspace";
import ReviewQueue from "./pages/Reviewer/ReviewQueue";
import ReviewWorkspace from "./pages/Reviewer/ReviewWorkspace";
import ManagerDashboard from "./pages/Manager/Dashboard";
import Policies from "./pages/Manager/Policies";
import ActivityLogs from "./pages/Manager/ActivityLogs";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <BrowserRouter>
          {/* Global Theme Toggle - Fixed Position */}
          <ThemeToggle />

          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />

            {/* Role: Annotator */}
            <Route path="/annotator" element={<Navigate to="/annotator/tasks" replace />} />
            <Route path="/annotator/tasks" element={<TaskList />} />
            <Route path="/annotator/task/:taskId" element={<Workspace />} />

            {/* Role: Reviewer */}
            <Route path="/reviewer" element={<Navigate to="/reviewer/queue" replace />} />
            <Route path="/reviewer/queue" element={<ReviewQueue />} />
            <Route path="/reviewer/review/:taskId" element={<ReviewWorkspace />} />

            {/* Role: Manager */}
            <Route path="/manager" element={<Navigate to="/manager/dashboard" replace />} />
            <Route path="/manager/dashboard" element={<ManagerDashboard />} />
            <Route path="/manager/policies" element={<Policies />} />
            <Route path="/manager/activity-logs" element={<ActivityLogs />} />
          </Routes>
        </BrowserRouter>

        {/* ✅ CHỈ chạy ở DEV (Vite) */}
        {import.meta.env.DEV && <Agentation />}
      </div>
    </ThemeProvider>
  );
}

export default App;
