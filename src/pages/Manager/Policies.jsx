import * as React from "react";
import { policyApi } from "../../api/policyApi";
import { PolicyTable } from "../../components/policies/PolicyTable";
import { PolicyForm } from "../../components/policies/PolicyForm";
import { Button } from "../../components/ui/Button";
import { ConfirmDialog } from "../../components/ui/Modal"; // Reuse existing confirmation dialog
import { useToast } from "../../context/ToastContext";

export default function Policies() {
    const { addToast } = useToast();

    // Data State
    const [policies, setPolicies] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);

    // Filter State
    const [searchTerm, setSearchTerm] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState("ALL");

    // Form State
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [selectedPolicy, setSelectedPolicy] = React.useState(null);

    // Confirm Dialog State
    const [confirmAction, setConfirmAction] = React.useState(null); // { type: 'DISABLE', policy: ... }

    // Load Data
    const loadPolicies = async () => {
        setIsLoading(true);
        try {
            const result = await policyApi.list({ q: searchTerm, status: statusFilter });
            setPolicies(result.data);
        } catch (error) {
            addToast("Failed to load policies", "error");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    React.useEffect(() => {
        loadPolicies();
    }, [searchTerm, statusFilter]);

    // Handlers
    const handleOpenCreate = () => {
        setSelectedPolicy(null);
        setIsFormOpen(true);
    };

    const handleOpenEdit = (policy) => {
        setSelectedPolicy(policy);
        setIsFormOpen(true);
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (selectedPolicy) {
                // Update
                await policyApi.update(selectedPolicy.policyId, formData);
                addToast("Đã lưu policy", "success");
            } else {
                // Create
                await policyApi.create(formData);
                addToast("Đã tạo policy mới", "success");
            }
            setIsFormOpen(false);
            loadPolicies();
        } catch (error) {
            addToast("Có lỗi xảy ra", "error");
        }
    };

    const handleToggleStatusRequest = (policy) => {
        if (policy.status === "ACTIVE") {
            // Confirm before disabling
            setConfirmAction({ type: 'DISABLE', policy });
        } else {
            // Enable immediately
            executeStatusChange(policy, "ACTIVE");
        }
    };

    const executeStatusChange = async (policy, newStatus) => {
        try {
            await policyApi.setStatus(policy.policyId, newStatus);
            addToast("Đã cập nhật trạng thái", "success");
            loadPolicies();
        } catch (error) {
            addToast("Không thể cập nhật trạng thái", "error");
        }
    };

    const handleConfirmAction = () => {
        if (confirmAction?.type === 'DISABLE') {
            executeStatusChange(confirmAction.policy, "INACTIVE");
        }
        setConfirmAction(null);
    };

    return (
        <div className="h-full flex flex-col p-6 max-w-6xl mx-auto w-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">Thiết lập Policy</h1>
                    <p className="text-sm text-muted-foreground mt-1">Quản lý các quy tắc đánh giá chất lượng gán nhãn</p>
                </div>
                <Button variant="primary" leftIcon="add" onClick={handleOpenCreate}>
                    Add Policy
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1 max-w-md">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-muted-foreground text-[20px]">search</span>
                    <input
                        type="text"
                        placeholder="Search by error name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-annotator-primary placeholder:text-muted-foreground/50 transition-all"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full sm:w-40 px-3 py-2 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-annotator-primary"
                >
                    <option value="ALL">All Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                </select>
            </div>

            {/* Content */}
            <div className="flex-1 min-h-0">
                {isLoading ? (
                    <div className="h-40 flex items-center justify-center text-muted-foreground">Loading...</div>
                ) : (
                    <PolicyTable
                        policies={policies}
                        onEdit={handleOpenEdit}
                        onToggleStatus={handleToggleStatusRequest}
                    />
                )}
            </div>

            {/* Modals */}
            <PolicyForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={selectedPolicy}
            />

            <ConfirmDialog
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={handleConfirmAction}
                title="Tắt Policy?"
                message="Bạn có chắc muốn tắt policy này không? Các task đang gán nhãn sẽ không còn áp dụng quy tắc này."
                confirmText="Tắt Policy"
                isDestructive={true}
            />
        </div>
    );
}
