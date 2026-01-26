/**
 * Mock API for Policy Management
 * Persists data to localStorage to simulate a database.
 */

const STORAGE_KEY = "mock_policies";

// Initial Seed Data
const SEED_DATA = [
    {
        policyId: "POL-1700000001",
        errorName: "Bounding Box Too Loose",
        description: "The bounding box must be tight around the object, with no more than 5% padding.",
        errorLevel: "HIGH",
        status: "ACTIVE",
        createdAt: "2023-10-01T10:00:00.000Z",
        updatedAt: "2023-10-05T14:30:00.000Z"
    },
    {
        policyId: "POL-1700000002",
        errorName: "Wrong Class Label",
        description: "Object is labeled with an incorrect class (e.g., Car labeled as Truck).",
        errorLevel: "HIGH",
        status: "ACTIVE",
        createdAt: "2023-10-02T09:15:00.000Z",
        updatedAt: "2023-10-02T09:15:00.000Z"
    },
    {
        policyId: "POL-1700000003",
        errorName: "Occluded Object Missing",
        description: "If an object is more than 50% visible, it must be labeled.",
        errorLevel: "MEDIUM",
        status: "INACTIVE",
        createdAt: "2023-10-03T11:20:00.000Z",
        updatedAt: "2023-10-10T16:45:00.000Z"
    },
    {
        policyId: "POL-1700000004",
        errorName: "Tiny Object Ignored",
        description: "Objects smaller than 15x15 pixels can be ignored.",
        errorLevel: "LOW",
        status: "ACTIVE",
        createdAt: "2023-10-04T08:00:00.000Z",
        updatedAt: "2023-10-04T08:00:00.000Z"
    }
];

// Helper to get data
const getPolicies = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
        return SEED_DATA;
    }
    return JSON.parse(stored);
};

// Helper to save data
const savePolicies = (policies) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(policies));
};

export const policyApi = {
    /**
     * List policies with mock filtering/sorting
     * // TODO_BACKEND: GET /api/v1/policies?page=&limit=&q=&status=
     */
    list: async ({ q = "", status = "ALL" } = {}) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 600));

        let data = getPolicies();

        // Filter by Status
        if (status !== "ALL") {
            data = data.filter(p => p.status === status);
        }

        // Filter by Search (Name)
        if (q) {
            const lowerQ = q.toLowerCase();
            data = data.filter(p => p.errorName.toLowerCase().includes(lowerQ));
        }

        // Sort by updatedAt desc
        data.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));

        return {
            data,
            meta: {
                page: 1,
                limit: 100, // Mock no pagination for now
                total: data.length,
                totalPages: 1
            }
        };
    },

    /**
     * Create new policy
     * // TODO_BACKEND: POST /api/v1/policies
     */
    create: async (payload) => {
        await new Promise(resolve => setTimeout(resolve, 800));

        const policies = getPolicies();
        const newPolicy = {
            policyId: `POL-${Date.now()}`,
            ...payload,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        policies.push(newPolicy);
        savePolicies(policies);

        return newPolicy;
    },

    /**
     * Update existing policy
     * // TODO_BACKEND: PUT /api/v1/policies/:policyId
     */
    update: async (policyId, payload) => {
        await new Promise(resolve => setTimeout(resolve, 800));

        const policies = getPolicies();
        const index = policies.findIndex(p => p.policyId === policyId);

        if (index === -1) throw new Error("Policy not found");

        const updatedPolicy = {
            ...policies[index],
            ...payload,
            updatedAt: new Date().toISOString()
        };

        policies[index] = updatedPolicy;
        savePolicies(policies);

        return updatedPolicy;
    },

    /**
     * Set status (special patch)
     * // TODO_BACKEND: PATCH /api/v1/policies/:policyId/status
     */
    setStatus: async (policyId, status) => {
        return policyApi.update(policyId, { status });
    }
};
