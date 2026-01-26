/**
 * Mock API for Activity Logs
 * Persists data to localStorage to simulate a database.
 */

const STORAGE_KEY = "mock_activity_logs";

// Initial Seed Data
const SEED_LOGS = Array.from({ length: 25 }).map((_, i) => {
    const actions = ["CREATE_PROJECT", "SUBMIT_TASK", "REJECT_TASK", "APPROVE_TASK", "CREATE_USER", "LOGIN"];
    const roles = ["manager", "annotator", "reviewer", "admin"];
    const actors = ["Alice Manager", "Bob Annotator", "Charlie Reviewer", "Dave Admin"];

    const action = actions[i % actions.length];
    const role = roles[i % roles.length];
    const actor = actors[i % actors.length];

    return {
        logId: `LOG-${1700000000 + i}`,
        actorId: `USER-${100 + i}`,
        actorName: actor,
        actorRole: role,
        action: action,
        targetType: action.includes("TASK") ? "Task" : action.includes("PROJECT") ? "Project" : "User",
        targetId: action.includes("TASK") ? `TASK-00${i}` : action.includes("PROJECT") ? `PROJ-A` : `USER-${200 + i}`,
        message: `${actor} performed ${action} on ${action.includes("TASK") ? `TASK-00${i}` : "System"}`,
        createdAt: new Date(Date.now() - i * 3600000).toISOString() // Spread over time
    };
});

// Helper to get data
const getLogs = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_LOGS));
            return SEED_LOGS;
        }
        return JSON.parse(stored);
    } catch (error) {
        console.error("Failed to parse mock logs", error);
        return SEED_LOGS;
    }
};

export const activityLogApi = {
    /**
     * List activity logs with filtering and pagination
     * // TODO_BACKEND: GET /api/v1/activity-logs?page=&limit=&q=&action=&actorId=
     * // Error shape: { code: string, message: string, details?: object }
     */
    list: async ({ page = 1, limit = 10, q = "", action = "ALL" } = {}) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 600));

        let data = getLogs();

        // 1. Filter Logic
        if (action !== "ALL") {
            data = data.filter(log => log.action === action);
        }

        if (q) {
            const lowerQ = q.toLowerCase();
            data = data.filter(log =>
                log.actorName.toLowerCase().includes(lowerQ) ||
                log.message.toLowerCase().includes(lowerQ) ||
                (log.targetId && log.targetId.toLowerCase().includes(lowerQ))
            );
        }

        // 2. Sort by createdAt desc
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        // 3. Pagination Logic
        const total = data.length;
        const totalPages = Math.ceil(total / limit);
        const startIndex = (page - 1) * limit;
        const paginatedData = data.slice(startIndex, startIndex + Number(limit));

        // Standard Response Envelope
        return {
            data: paginatedData,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total,
                totalPages
            }
        };
    }
};
