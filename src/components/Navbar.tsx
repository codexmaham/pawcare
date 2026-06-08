"use client";

import { useState } from "react";
import { Phone, Calendar, Menu, X } from "lucide-react";

// Paw icon SVG
const PawIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C10.343 2 9 3.343 9 5s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm-5.5 4C5.119 6 4 7.119 4 8.5S5.119 11 6.5 11 9 9.881 9 8.5 7.881 6 6.5 6zm11 0C16.119 6 15 7.119 15 8.5S16.119 11 17.5 11 20 9.881 20 8.5 18.881 6 17.5 6zM12 13c-3.5 0-7 2-7 4 0 3 2.5 5 7 5s7-2 7-5c0-2-3.5-4-7-4z" />
  </svg>
);

// Heart-paw logo SVG
const LogoIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="20" fill="#4a7c2a" opacity="0.3" />
    <path d="M20 30c-1-1-10-7-10-13a6 6 0 0112 0 6 6 0 0112 0c0 6-9 12-10 13h-4z" fill="white" opacity="0.9" />
    <circle cx="14" cy="12" r="2.5" fill="white" opacity="0.7" />
    <circle cx="26" cy="12" r="2.5" fill="white" opacity="0.7" />
    <circle cx="10" cy="17" r="2" fill="white" opacity="0.7" />
    <circle cx="30" cy="17" r="2" fill="white" opacity="0.7" />
  </svg>
);

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 70; // navbar height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      setActiveSection(id);
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className="w-full z-50 sticky top-0"
      style={{ backgroundColor: "#1e2d1a" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[70px]">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <LogoIcon />
            <div className="leading-tight">
              <div className="text-white font-bold text-xl tracking-wide">PawCare</div>
              <div className="text-xs tracking-widest uppercase" style={{ color: "#8aab60", fontSize: "9px" }}>
                Animal Care. Always There.
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium transition-colors duration-200 pb-0.5 ${
                    isActive ? "text-white border-b-2" : "text-gray-300 hover:text-white"
                  }`}
                  style={isActive ? { borderColor: "#7ab840" } : {}}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 text-gray-300 hover:text-white text-sm transition-colors"
            >
              <Phone size={15} />
              <span>+1 (555) 123-4567</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#5a8a2a" }}
            >
              <Calendar size={15} />
              Book Appointment
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t border-green-900 px-4 py-4 flex flex-col gap-3"
          style={{ backgroundColor: "#1a2718" }}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm py-2 font-medium ${isActive ? "text-green-400" : "text-gray-300"}`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-green-900 flex flex-col gap-3">
            <a href="tel:+15551234567" className="text-gray-300 text-sm flex items-center gap-2">
              <Phone size={14} /> +1 (555) 123-4567
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="text-white text-sm font-semibold px-4 py-2 rounded-full text-center"
              style={{ backgroundColor: "#5a8a2a" }}
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
