import React, { useState, useEffect } from "react";
import { Menu, X, FileText, ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "../data/profile";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: "About", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  // Track scroll position to update active section and navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sectionIds = [
        "hero",
        "about",
        "projects",
        "skills",
        "education",
        "experience",
        "beyond-code",
        "contact",
      ];
      const scrollPos = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const elem = document.getElementById(id);
        if (elem && elem.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 85;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080808]/92 backdrop-blur-md border-b border-[#222222] shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="text-xl sm:text-3xl font-black tracking-tight text-white hover:text-[#F5E900] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 group"
          aria-label="Srivathsan V - Back to top"
        >
          <span>SRIVATHSAN</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#F5E900] inline-block shadow-[0_0_12px_#F5E900] group-hover:scale-125 transition-transform" />
        </a>

        {/* Desktop Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm tracking-wide transition-all whitespace-nowrap py-1 relative ${
                  isActive
                    ? "text-[#F5E900]"
                    : "text-[#B0B0B0] hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#F5E900] rounded-full shadow-[0_0_8px_#F5E900]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions (Resume + Contact + Mobile Hamburger) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 sm:gap-2 bg-[#171717] hover:bg-[#F5E900] text-white hover:text-[#080808] border border-[#333333] hover:border-[#F5E900] px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-sm hover:shadow-[0_0_20px_rgba(245,233,0,0.4)] whitespace-nowrap font-bold"
            aria-label="Open resume PDF in a new browser tab"
          >
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F5E900] group-hover:text-[#080808] transition-colors" />
            <span>RESUME</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-75 hidden sm:inline" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden md:inline-flex items-center gap-2 bg-[#F5E900] text-[#080808] hover:bg-[#fffa65] px-4 py-2 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-[0_0_15px_rgba(245,233,0,0.3)] hover:shadow-[0_0_25px_rgba(245,233,0,0.6)] whitespace-nowrap font-black"
          >
            LET'S TALK
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#171717] text-[#F5E900] border border-[#272727] hover:border-[#F5E900] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F5E900]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="lg:hidden fixed inset-0 top-20 bg-[#080808]/98 backdrop-blur-xl border-t border-[#222222] p-6 flex flex-col justify-between overflow-y-auto z-40"
        >
          <nav className="flex flex-col gap-3 py-4" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-xl sm:text-2xl py-3 px-4 rounded-xl transition-all ${
                    isActive
                      ? "bg-[#171717] text-[#F5E900] border border-[#F5E900]/40 pl-6 shadow-[0_0_15px_rgba(245,233,0,0.15)]"
                      : "text-[#B0B0B0] hover:text-white hover:bg-[#121212]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[#222222] flex flex-col gap-3">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-[#171717] text-white border border-[#333333] hover:border-[#F5E900] py-3.5 rounded-full text-base font-bold transition-all"
            >
              <FileText className="w-5 h-5 text-[#F5E900]" />
              <span>VIEW RESUME</span>
              <ArrowUpRight className="w-4 h-4 text-[#F5E900]" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Srivathsan_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-[#121212] text-[#D0D0D0] hover:text-white border border-[#2a2a2a] hover:border-[#F5E900]/60 py-3 rounded-full text-sm font-bold transition-all"
            >
              <Download className="w-4 h-4 text-[#F5E900]" />
              <span>DOWNLOAD RESUME (PDF)</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="w-full flex items-center justify-center gap-2 bg-[#F5E900] text-[#080808] py-3.5 rounded-full text-base font-black hover:bg-[#fffa65] transition-all shadow-[0_0_20px_rgba(245,233,0,0.3)]"
            >
              <span>GET IN TOUCH</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
