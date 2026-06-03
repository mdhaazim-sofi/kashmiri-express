import { Clock, Mail, MapPin, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Leadership", href: "#leadership" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Admissions", href: "#admissions" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined"
      ? window.location.hostname
      : "hh-associate-school",
  )}`;

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground border-t-4 border-secondary">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 border-2 border-primary-foreground/30 flex items-center justify-center shrink-0">
                <span className="text-primary-foreground font-bold text-sm font-display">
                  H&H
                </span>
              </div>
              <div>
                <div className="text-primary-foreground font-bold text-sm font-display leading-tight">
                  H&H Associate
                </div>
                <div className="text-secondary text-xs font-semibold tracking-wider uppercase">
                  Primary School
                </div>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-xs leading-relaxed mb-4">
              H&H Associate Primary School is committed to providing quality
              education in a nurturing environment, helping every child reach
              their full potential.
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-xs text-primary-foreground/70">
                <MapPin className="w-3 h-3 text-secondary mt-0.5 shrink-0" />
                <span>Saket, New Delhi, India</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Phone className="w-3 h-3 text-secondary shrink-0" />
                <span>+91 11-47514434</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Mail className="w-3 h-3 text-secondary shrink-0" />
                <span>H&HBA@RediffMail.com</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary-foreground/70">
                <Clock className="w-3 h-3 text-secondary shrink-0" />
                <span>6:10 AM to 4:20 PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-secondary text-xs font-bold uppercase tracking-widest mb-4 font-display">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="text-xs text-primary-foreground/70 hover:text-secondary transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-secondary text-xs font-bold uppercase tracking-widest mb-4 font-display">
              Contact Us
            </h3>
            <div className="space-y-3 text-xs text-primary-foreground/70">
              <p>
                <span className="text-primary-foreground/90 font-semibold">
                  Office:
                </span>
                <br />
                +91 11-47514434
              </p>
              <p>
                <span className="text-primary-foreground/90 font-semibold">
                  Mobile:
                </span>
                <br />
                +971 557711357
              </p>
              <p>
                <span className="text-primary-foreground/90 font-semibold">
                  Email:
                </span>
                <br />
                H&HBA@RediffMail.com
              </p>
              <p>
                <span className="text-primary-foreground/90 font-semibold">
                  Office Hours:
                </span>
                <br />
                6:10 AM to 4:20 PM
              </p>
            </div>
          </div>

          {/* Office Hours */}
          <div>
            <h3 className="text-secondary text-xs font-bold uppercase tracking-widest mb-4 font-display">
              Office Hours
            </h3>
            <div className="space-y-2 text-xs text-primary-foreground/70">
              <div className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="text-primary-foreground/90 font-semibold">
                  6:10 AM – 4:20 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-primary-foreground/90 font-semibold">
                  6:10 AM – 1:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-primary-foreground/90 font-semibold">
                  Closed
                </span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-primary-foreground/5 border border-primary-foreground/10 rounded">
              <p className="text-primary-foreground/80 text-xs font-semibold">
                Admissions Open
              </p>
              <p className="text-primary-foreground/60 text-xs mt-0.5">
                For the 2025-2026 academic session
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10 bg-primary/80">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-primary-foreground/60 text-center sm:text-left">
            &copy; {year} H&H Associate Primary School. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/50">
            Built with{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary/70 hover:text-secondary transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
