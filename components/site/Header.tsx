"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, BRAND } from "@/lib/site-copy";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/95 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between lg:h-[68px]">
          {/* Logo — REPLACE with final brand asset */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse-online shrink-0" />
            <span
              className="text-lg font-bold tracking-tight text-primary"
              style={{ fontFamily: "var(--font-space)" }}
            >
              {BRAND.name}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-3.5 py-2 text-sm text-muted hover:text-primary transition-colors rounded-md hover:bg-white/5 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-[10px] text-muted font-[family-name:var(--font-mono)] tracking-[0.18em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-online animate-pulse-online shrink-0" />
              LA · Mobile Deployment
            </span>
            <Button
              href="#quote"
              variant="primary"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#quote");
              }}
            >
              Request Quote
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-muted hover:text-primary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-white/10">
          <Container>
            <nav className="py-4 flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="px-3 py-3 text-sm text-muted hover:text-primary text-left transition-colors rounded-md hover:bg-white/5 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 mt-3 border-t border-white/10 flex flex-col gap-2">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  onClick={() => handleNavClick("#quote")}
                >
                  Request Quote
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
