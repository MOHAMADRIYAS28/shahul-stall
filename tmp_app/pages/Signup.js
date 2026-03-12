import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { extractRetryAfterMs, formatRetryMessage, isRateLimitError } from "@/lib/authRateLimit";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
const SIGNUP_COOLDOWN_KEY = "auth_signup_cooldown_until";
const SignupPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [displayName, setDisplayName] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { t } = useLanguage();
    const handleSignup = async (event) => {
        event.preventDefault();
        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail) {
            toast.error(t.auth.toastSignupEmailRequired);
            return;
        }
        const cooldownUntil = Number(localStorage.getItem(SIGNUP_COOLDOWN_KEY) ?? "0");
        const cooldownRemainingMs = cooldownUntil - Date.now();
        if (cooldownRemainingMs > 0) {
            const seconds = Math.ceil(cooldownRemainingMs / 1000);
            toast.error(t.auth.toastSignupWait.replace("{seconds}", String(seconds)));
            return;
        }
        setLoading(true);
        const { data, error } = await supabase.auth.signUp({
            email: normalizedEmail,
            password,
            options: {
                emailRedirectTo: window.location.origin,
                data: { display_name: displayName },
            },
        });
        setLoading(false);
        if (error) {
            if (isRateLimitError(error)) {
                const retryMs = extractRetryAfterMs(error);
                localStorage.setItem(SIGNUP_COOLDOWN_KEY, String(Date.now() + retryMs));
                toast.error(formatRetryMessage("signup"));
            }
            else if (error.message.toLowerCase().includes("error sending confirmation email")) {
                toast.error(t.auth.toastSignupEmailConfirmEnabled);
            }
            else {
                toast.error(error.message);
            }
        }
        else {
            if (data.session) {
                toast.success(t.auth.toastSignupCreatedSignedIn);
                navigate("/");
            }
            else {
                toast.success(t.auth.toastSignupCreated);
                navigate("/login");
            }
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-secondary flex items-center justify-center px-4 relative", children: [_jsx("div", { className: "absolute top-4 right-4", children: _jsx(LanguageToggle, {}) }), _jsxs("div", { className: "w-full max-w-md", children: [_jsx("div", { className: "text-center mb-8", children: _jsxs(Link, { to: "/", className: "inline-block", children: [_jsx("h1", { className: "font-display text-2xl font-bold text-primary", children: t.common.shopName }), t.common.shopTagline ? (_jsx("p", { className: "text-xs tracking-widest uppercase text-muted-foreground", children: t.common.shopTagline })) : null] }) }), _jsxs("div", { className: "bg-card rounded-2xl shadow-card p-6 sm:p-8", children: [_jsx("h2", { className: "font-display text-2xl font-bold text-foreground text-center mb-2", children: t.auth.signupTitle }), _jsx("p", { className: "text-muted-foreground text-sm text-center mb-8", children: t.auth.signupSubtitle }), _jsxs("form", { onSubmit: handleSignup, className: "space-y-5", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: t.auth.fullName }), _jsx("input", { type: "text", placeholder: t.profile.enterName, value: displayName, onChange: (event) => setDisplayName(event.target.value), className: "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: t.auth.email }), _jsx("input", { type: "email", placeholder: "your@email.com", value: email, onChange: (event) => setEmail(event.target.value), required: true, className: "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: t.auth.password }), _jsxs("div", { className: "relative", children: [_jsx("input", { type: showPassword ? "text" : "password", placeholder: "Min. 6 characters", value: password, onChange: (event) => setPassword(event.target.value), required: true, minLength: 6, className: "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors pr-12" }), _jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors", children: showPassword ? _jsx(EyeOff, { className: "h-4 w-4" }) : _jsx(Eye, { className: "h-4 w-4" }) })] })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition-colors disabled:opacity-50", children: loading ? t.auth.creatingAccount : t.auth.signupTitle })] }), _jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [t.auth.alreadyAccount, " ", _jsx(Link, { to: "/login", className: "text-primary font-medium hover:underline", children: t.auth.signInLower })] })] })] })] }));
};
export default SignupPage;
