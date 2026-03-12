import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
const NotFound = () => {
    const location = useLocation();
    const { t } = useLanguage();
    useEffect(() => {
        console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }, [location.pathname]);
    return (_jsxs("div", { className: "flex min-h-screen items-center justify-center bg-muted relative", children: [_jsx("div", { className: "absolute top-4 right-4", children: _jsx(LanguageToggle, {}) }), _jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "mb-4 text-4xl font-bold", children: "404" }), _jsx("p", { className: "mb-4 text-xl text-muted-foreground", children: t.notFound.message }), _jsx("a", { href: "/", className: "text-primary underline hover:text-primary/90", children: t.notFound.backHome })] })] }));
};
export default NotFound;
