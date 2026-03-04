import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import CallNowLink from "@/components/CallNowLink";
import UserProfileMenu from "@/components/UserProfileMenu";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const navPillClass =
  "rounded-full border border-foreground/30 px-4 py-2 text-sm font-medium text-foreground/85 hover:bg-foreground/10 hover:text-primary transition-colors";

const Navbar = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="#home" className="font-display text-2xl sm:text-3xl font-bold text-primary leading-tight">
          Sahul Hameed
          <span className="block text-sm sm:text-base font-body font-normal text-muted-foreground tracking-widest uppercase">
            Mutton Stall
          </span>
        </a>

        <div className="hidden md:flex items-center gap-3">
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
              Login
            </Link>
          )}
          {user && <UserProfileMenu />}
          <CallNowLink className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-glow transition-colors">
            <Phone className="h-4 w-4" /> Call Now
          </CallNowLink>
        </div>

        <div className="md:hidden flex items-center gap-3">
          {user && <UserProfileMenu />}
          <button
            type="button"
            className="rounded-md p-1 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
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
                Login
              </Link>
            )}
            <CallNowLink onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
              <Phone className="h-4 w-4" /> Call Now
            </CallNowLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
