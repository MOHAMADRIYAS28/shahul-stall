import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logoImg from "@/assets/logo.jpg";
import CallNowLink from "@/components/CallNowLink";
import UserProfileMenu from "@/components/UserProfileMenu";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import CartSheet from "@/components/CartSheet";

const navPillClass =
  "rounded-full border border-foreground/35 bg-background/25 px-4 py-2 text-sm font-medium text-foreground/90 backdrop-blur-sm hover:border-primary/40 hover:bg-background/45 hover:text-primary transition-colors";

const Navbar = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const labels =
    language === "ta"
      ? {
          shopName: "Uzhavan Thozhi",
          shopTagline: "",
          login: "\u0b89\u0bb3\u0bcd\u0ba8\u0bc1\u0bb4\u0bc8",
          callNow: "\u0b87\u0baa\u0bcd\u0baa\u0bcb\u0ba4\u0bc1 \u0b85\u0bb4\u0bc8\u0b95\u0bcd\u0b95\u0bb5\u0bc1\u0bae\u0bcd",
          home: "\u0bae\u0bc1\u0b95\u0baa\u0bcd\u0baa\u0bc1",
          about: "\u0b8e\u0b99\u0bcd\u0b95\u0bb3\u0bc8 \u0baa\u0bb1\u0bcd\u0bb1\u0bbf",
          products: "\u0baa\u0bca\u0bb0\u0bc1\u0b9f\u0bcd\u0b95\u0bb3\u0bcd",
          whyUs: "\u0b8f\u0ba9\u0bcd \u0ba8\u0bbe\u0bae\u0bcd",
          gallery: "\u0baa\u0bc1\u0b95\u0bc8\u0baa\u0bcd\u0baa\u0b9f\u0b99\u0bcd\u0b95\u0bb3\u0bcd",
          contact: "\u0ba4\u0bca\u0b9f\u0bb0\u0bcd\u0baa\u0bc1",
        }
      : {
          shopName: "Uzhavan Thozhi",
          shopTagline: "",
          login: "Login",
          callNow: "Call Now",
          home: "Home",
          about: "About",
          products: "Products",
          whyUs: "Why Us",
          gallery: "Gallery",
          contact: "Contact",
        };

  const navLinks = [
    { label: labels.home, href: "#home" },
    { label: labels.about, href: "#about" },
    { label: labels.products, href: "#products" },
    { label: labels.whyUs, href: "#why-us" },
    { label: labels.gallery, href: "#gallery" },
    { label: labels.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 py-4 px-4">
        <a
          href="#home"
          className="flex min-w-0 flex-shrink-0 items-center gap-2"
        >
          <img
            src={logoImg}
            alt={labels.shopName}
            className="h-9 w-9 rounded-full object-cover shadow-soft sm:h-10 sm:w-10"
          />
          <span
            className={`font-display text-2xl sm:text-3xl font-bold leading-tight transition-colors ${
              scrolled ? "text-primary" : "text-primary-foreground"
            }`}
          >
            {labels.shopName}
            {labels.shopTagline ? (
              <span className="block text-sm sm:text-base font-body font-normal text-muted-foreground tracking-widest uppercase">
                {labels.shopTagline}
              </span>
            ) : null}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-3">
          <LanguageToggle />
          <CartSheet />
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={navPillClass}
            >
              {l.label}
            </a>
          ))}
          {!user && (
            <Link
              to="/login"
              className={navPillClass}
            >
              {labels.login}
            </Link>
          )}
          {user && <UserProfileMenu />}
          <CallNowLink className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition-colors">
            <Phone className="h-4 w-4" /> {labels.callNow}
          </CallNowLink>
        </div>

        <div className="md:hidden flex flex-shrink-0 items-center gap-3 ml-auto">
          <LanguageToggle />
          <CartSheet />
          {user && <UserProfileMenu />}
          <button
            type="button"
            className="rounded-md p-1 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border animate-fade-in">
          <div className="container mx-auto max-h-[calc(100svh-4.5rem)] overflow-y-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            {!user && (
              <Link
                to="/login"
                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setOpen(false)}
              >
                {labels.login}
              </Link>
            )}
            <CallNowLink onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
              <Phone className="h-4 w-4" /> {labels.callNow}
            </CallNowLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

