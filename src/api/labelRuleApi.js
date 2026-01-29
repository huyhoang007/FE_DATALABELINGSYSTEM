/**
 * Label Rule API Module
 * 
 * ⚠️ TODO_BACKEND: BE1 does NOT have /api/label-rules endpoint
 * This API module is kept for UI compatibility but all calls will fail gracefully.
 * When BE1 implements LabelRuleController, remove the TODO_BACKEND fallbacks.
 */

import apiClient from "./apiClient";

// Error message for unimplemented endpoints
const TODO_BACKEND_MESSAGE = "Chức năng Label Rules chưa được hỗ trợ bởi Backend. Vui lòng liên hệ team Backend.";

export const labelRuleApi = {
    /**
     * Get all label rules
     * ⚠️ TODO_BACKEND: Endpoint not implemented in BE1
     * @returns {Promise<Array>} LabelRuleResponse[] or empty array
     */
    getAllRules: async () => {
        try {
            return await apiClient.get("/api/label-rules");
        } catch (error) {
            console.warn("[labelRuleApi] TODO_BACKEND:", TODO_BACKEND_MESSAGE);
            // Return empty array gracefully
            return [];
        }
    },

    /**
     * Get label rule by ID
     * ⚠️ TODO_BACKEND: Endpoint not implemented in BE1
     * @param {number} ruleId
     * @returns {Promise<Object|null>} LabelRuleResponse or null
     */
    getRuleById: async (ruleId) => {
        try {
            return await apiClient.get(`/api/label-rules/${ruleId}`);
        } catch (error) {
            console.warn("[labelRuleApi] TODO_BACKEND:", TODO_BACKEND_MESSAGE);
            return null;
        }
    },

    /**
     * Create new label rule
     * ⚠️ TODO_BACKEND: Endpoint not implemented in BE1
     * @param {Object} payload - { name, ruleContent, labelIds? }
     * @returns {Promise<Object>} LabelRuleResponse or error
     */
    createRule: async (payload) => {
        try {
            return await apiClient.post("/api/label-rules", payload);
        } catch (error) {
            // Re-throw with user-friendly message
            throw {
                status: 501,
                message: TODO_BACKEND_MESSAGE,
                data: null,
            };
        }
    },

    /**
     * Delete label rule
     * ⚠️ TODO_BACKEND: Endpoint not implemented in BE1
     * @param {number} ruleId
     * @returns {Promise<void>}
     */
    deleteRule: async (ruleId) => {
        try {
            return await apiClient.delete(`/api/label-rules/${ruleId}`);
        } catch (error) {
            throw {
                status: 501,
                message: TODO_BACKEND_MESSAGE,
                data: null,
            };
        }
    },

    /**
     * Check if label rules feature is available
     * @returns {boolean} false - BE1 does not support this
     */
    isAvailable: () => {
        return false; // TODO_BACKEND: Set to true when BE1 implements the endpoint
    },
};
