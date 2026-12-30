"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/our-educators", label: "Our Educators" },
  { href: "/parent-feedback", label: "Parent Feedback" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact-us", label: "Contact Us" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 28);
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href="https://maps.app.goo.gl/QstHs6A7ZCrmYhJg7" target="_blank" rel="noreferrer">
            <MapPin size={14} /> Panvel, Navi Mumbai
          </a>
          <div className="topbar-right">
            <a href="tel:+918879023377"><Phone size={13} /> +91 88790 23377</a>
            <span className="topbar-hours">Mon–Fri · 9 AM–9 PM</span>
          </div>
        </div>
      </div>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="Ratna's Kindergarten home">
            <img src="/logo/ratnas-kindergarten-colour.png" alt="Ratna's Kindergarten" />
          </Link>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={pathname === item.href ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}
            <Link className="button nav-cta" href="/#enquiry">
              Request Admission <ArrowUpRight size={15} />
            </Link>
          </nav>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>
    </>
  );
}
