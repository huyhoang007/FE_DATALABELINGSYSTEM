import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { addToast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [selectedRole, setSelectedRole] = React.useState("annotator");

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await login(selectedRole);
            addToast(`Welcome back, ${selectedRole}!`, "success");

            // Redirect based on role
            switch (selectedRole) {
                case "annotator":
                    navigate("/annotator/tasks");
                    break;
                case "reviewer":
                    navigate("/reviewer/queue");
                    break;
                case "manager":
                    navigate("/manager/dashboard");
                    break;
                default:
                    navigate("/");
            }
        } catch (error) {
            addToast("Login failed. Please try again.", "error");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background selection:bg-annotator-primary/30">

            <div className="w-full max-w-sm p-8 rounded-2xl bg-card border border-border shadow-2xl relative z-10 transition-all duration-500 hover:border-border/80">
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold tracking-tight mb-2 text-foreground">DataLabel<span className="text-annotator-primary">Core</span></h1>
                    <p className="text-muted-foreground text-sm font-medium">Internal Data Labeling System</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground pl-1">Select Role</label>
                        <div className="grid grid-cols-3 gap-1 bg-muted p-1 rounded-lg border border-border">
                            {['annotator', 'reviewer', 'manager'].map((role) => (
                                <button
                                    key={role}
                                    type="button"
                                    onClick={() => setSelectedRole(role)}
                                    className={`
                    py-2 rounded-[6px] text-[11px] font-bold uppercase tracking-wide transition-all duration-200
                    ${selectedRole === role
                                            ? 'bg-card text-foreground shadow-sm ring-1 ring-border'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-background/50'}
                  `}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground pl-1">Username</label>
                            <Input
                                placeholder="demo_user"
                                defaultValue="demo_user"
                                disabled
                                className="bg-transparent border-input focus:border-annotator-primary/50 focus:ring-1 focus:ring-annotator-primary/50 transition-all font-mono text-sm"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground pl-1">Password</label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                defaultValue="password"
                                disabled
                                className="bg-transparent border-input focus:border-annotator-primary/50 focus:ring-1 focus:ring-annotator-primary/50 transition-all font-mono text-sm"
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full mt-2 h-11 text-sm font-semibold tracking-wide"
                        isLoading={isLoading}
                        variant="primary"
                    >
                        Sign In as <span className="capitalize ml-1">{selectedRole}</span>
                    </Button>
                </form>

                <div className="mt-8 text-center border-t border-border pt-6">
                    <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest opacity-40">
                        Restricted Access • Internal Only
                    </p>
                </div>
            </div>
        </div>
    );
}
