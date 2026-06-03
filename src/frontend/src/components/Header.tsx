import { Mail, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Leadership", href: "#leadership" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Admissions", href: "#admissions" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar */}
      <div className="bg-primary border-b border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-primary-foreground/80" />
              <span className="text-xs text-primary-foreground/80 font-mono">
                +91 11-47514434
              </span>
            </div>
            <span className="text-primary-foreground/30 text-xs hidden sm:inline">
              |
            </span>
            <div className="hidden sm:flex items-center gap-1.5">
              <Mail className="w-3 h-3 text-primary-foreground/80" />
              <span className="text-xs text-primary-foreground/80 font-mono">
                H&HBA@RediffMail.com
              </span>
            </div>
          </div>
          <div className="text-xs text-primary-foreground/70 font-semibold tracking-wide">
            Saket, New Delhi
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-card shadow-subtle border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Emblem + Title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center shrink-0">
              <span className="text-primary font-bold text-sm font-display leading-tight">
                H&H
              </span>
            </div>
            <div className="min-w-0">
              <h1 className="text-foreground font-display font-bold text-base md:text-lg leading-tight">
                H&H Associate
              </h1>
              <div className="text-primary text-[10px] font-semibold tracking-wider uppercase font-body">
                Primary School
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 ml-auto"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                data-ocid={`nav.${link.label.toLowerCase()}_link`}
                onClick={() => handleNavClick(link.href)}
                className="px-3 py-1.5 text-xs text-muted-foreground hover:text-primary hover:bg-primary/5 rounded transition-colors font-semibold tracking-wide uppercase cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="nav.mobile_menu_toggle"
            className="lg:hidden ml-auto p-2 text-foreground hover:text-primary transition-colors cursor-pointer"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile nav drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-border bg-card/95 px-4 pb-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:text-primary border-b border-border/50 transition-colors font-semibold tracking-wide uppercase cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
