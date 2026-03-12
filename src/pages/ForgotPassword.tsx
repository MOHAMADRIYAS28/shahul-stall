import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { extractRetryAfterMs, formatRetryMessage, isRateLimitError } from "@/lib/authRateLimit";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";

const RESET_COOLDOWN_KEY = "auth_reset_cooldown_until";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { t } = useLanguage();

  const handleReset = async (event: React.FormEvent) => {
    event.preventDefault();

    const cooldownUntil = Number(localStorage.getItem(RESET_COOLDOWN_KEY) ?? "0");
    const cooldownRemainingMs = cooldownUntil - Date.now();
    if (cooldownRemainingMs > 0) {
      const seconds = Math.ceil(cooldownRemainingMs / 1000);
      toast.error(t.auth.toastResetWait.replace("{seconds}", String(seconds)));
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) {
      if (isRateLimitError(error)) {
        const retryMs = extractRetryAfterMs(error);
        localStorage.setItem(RESET_COOLDOWN_KEY, String(Date.now() + retryMs));
        toast.error(formatRetryMessage("password reset"));
      } else {
        toast.error(error.message);
      }
    } else {
      setSent(true);
      toast.success(t.auth.toastResetSent);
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
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-2">{t.auth.forgotTitle}</h2>
          <p className="text-muted-foreground text-sm text-center mb-8">
            {sent ? t.auth.forgotSubtitleSent : t.auth.forgotSubtitleDefault}
          </p>

          {!sent && (
            <form onSubmit={handleReset} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">{t.auth.email}</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition-colors disabled:opacity-50"
              >
                {loading ? t.auth.sending : t.auth.sendResetLink}
              </button>
            </form>
          )}

          <p className="text-center text-sm text-muted-foreground mt-6">
            <Link to="/login" className="text-primary font-medium hover:underline">
              {t.auth.backToSignIn}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
