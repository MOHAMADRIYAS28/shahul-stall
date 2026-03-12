import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
const ResetPasswordPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [ready, setReady] = useState(false);
    const navigate = useNavigate();
    const { t } = useLanguage();
    useEffect(() => {
        const { data: { subscription }, } = supabase.auth.onAuthStateChange((event) => {
            if (event === "PASSWORD_RECOVERY") {
                setReady(true);
            }
        });
        if (window.location.hash.includes("type=recovery")) {
            setReady(true);
        }
        return () => subscription.unsubscribe();
    }, []);
    const handleUpdate = async (event) => {
        event.preventDefault();
        setLoading(true);
        const { error } = await supabase.auth.updateUser({ password });
        setLoading(false);
        if (error) {
            toast.error(error.message);
        }
        else {
            toast.success(t.auth.toastPasswordUpdated);
            navigate("/login");
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-secondary flex items-center justify-center px-4 relative", children: [_jsx("div", { className: "absolute top-4 right-4", children: _jsx(LanguageToggle, {}) }), _jsxs("div", { className: "w-full max-w-md", children: [_jsx("div", { className: "text-center mb-8", children: _jsxs(Link, { to: "/", className: "inline-block", children: [_jsx("h1", { className: "font-display text-2xl font-bold text-primary", children: t.common.shopName }), t.common.shopTagline ? (_jsx("p", { className: "text-xs tracking-widest uppercase text-muted-foreground", children: t.common.shopTagline })) : null] }) }), _jsxs("div", { className: "bg-card rounded-2xl shadow-card p-6 sm:p-8", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground text-center mb-2", children: t.auth.resetTitle }), _jsx("p", { className: "text-muted-foreground text-sm text-center mb-8", children: t.auth.resetSubtitle }), !ready ? (_jsxs("p", { className: "text-center text-muted-foreground text-sm", children: [t.auth.invalidResetLink, " ", _jsx(Link, { to: "/forgot-password", className: "text-primary hover:underline", children: t.auth.requestNew })] })) : (_jsxs("form", { onSubmit: handleUpdate, className: "space-y-5", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: t.auth.newPassword }), _jsxs("div", { className: "relative", children: [_jsx("input", { type: showPassword ? "text" : "password", placeholder: "Min. 6 characters", value: password, onChange: (event) => setPassword(event.target.value), required: true, minLength: 6, className: "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors pr-12" }), _jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors", children: showPassword ? _jsx(EyeOff, { className: "h-4 w-4" }) : _jsx(Eye, { className: "h-4 w-4" }) })] })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition-colors disabled:opacity-50", children: loading ? t.auth.updating : t.auth.updatePassword })] }))] })] })] }));
};
export default ResetPasswordPage;
