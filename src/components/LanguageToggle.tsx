import { useLanguage } from "@/contexts/LanguageContext";

type LanguageToggleProps = {
  className?: string;
};

const baseButtonClass =
  "rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30";

const LanguageToggle = ({ className = "" }: LanguageToggleProps) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-foreground/20 bg-background/80 p-1 ${className}`}
      role="group"
      aria-label={t.common.languageAria}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`${baseButtonClass} ${
          language === "en" ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-foreground/10"
        }`}
        aria-pressed={language === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ta")}
        className={`${baseButtonClass} ${
          language === "ta" ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-foreground/10"
        }`}
        aria-pressed={language === "ta"}
      >
        {"\u0ba4\u0bae\u0bbf\u0bb4\u0bcd"}
      </button>
    </div>
  );
};

export default LanguageToggle;
