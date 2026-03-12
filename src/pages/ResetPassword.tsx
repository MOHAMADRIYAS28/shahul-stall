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
  const [checkingLink, setCheckingLink] = useState(true);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    let isMounted = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" && isMounted) {
        setReady(true);
        setCheckingLink(false);
      }
    });

    const exchangeRecoveryCode = async (code: string) => {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        toast.error(error.message);
        if (isMounted) {
          setReady(false);
          setCheckingLink(false);
        }
        return;
      }
      if (isMounted) {
        setReady(true);
        setCheckingLink(false);
      }
    };

    const parseParams = (value: string) => {
      const trimmed = value.startsWith("#") ? value.slice(1) : value;
      return new URLSearchParams(trimmed);
    };

    const hashParams = parseParams(window.location.hash);
    const searchParams = new URLSearchParams(window.location.search);
    const typeParam = hashParams.get("type") ?? searchParams.get("type");
    const codeParam = searchParams.get("code") ?? hashParams.get("code");

    if (codeParam) {
      exchangeRecoveryCode(codeParam);
    } else if (typeParam === "recovery" || window.location.hash.includes("type=recovery")) {
      setReady(true);
      setCheckingLink(false);
    } else {
      setCheckingLink(false);
    }

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleUpdate = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(t.auth.toastPasswordUpdated);
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 relative">
      <div className="absolute top-4 right-4">
        <LanguageToggle />
      </div>
      <div className="w-full max-w-md mt-24 sm:mt-0">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <h1 className="font-display text-2xl font-bold text-primary">{t.common.shopName}</h1>
            {t.common.shopTagline ? (
              <p className="text-xs tracking-widest uppercase text-muted-foreground">{t.common.shopTagline}</p>
            ) : null}
          </Link>
        </div>

        <div className="bg-card rounded-2xl shadow-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-2">{t.auth.resetTitle}</h2>
          <p className="text-muted-foreground text-sm text-center mb-8">{t.auth.resetSubtitle}</p>

          {checkingLink ? (
            <p className="text-center text-muted-foreground text-sm">{t.auth.checkingResetLink}</p>
          ) : !ready ? (
            <p className="text-center text-muted-foreground text-sm">
              {t.auth.invalidResetLink}{" "}
              <Link to="/forgot-password" className="text-primary hover:underline">
                {t.auth.requestNew}
              </Link>
            </p>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">{t.auth.newPassword}</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 6 characters"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition-colors disabled:opacity-50"
              >
                {loading ? t.auth.updating : t.auth.updatePassword}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
