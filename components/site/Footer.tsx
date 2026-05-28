import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";
import { FOOTER, BRAND, NAV_LINKS } from "@/lib/site-copy";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/8">
      <Container>
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-accent shrink-0" />
              {/* REPLACE: logo asset */}
              <span
                className="text-base font-bold text-primary"
                style={{ fontFamily: "var(--font-space)" }}
              >
                {BRAND.name}
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-4">
              {FOOTER.description}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-muted/60">
              <MapPin size={11} className="text-accent/60" />
              {BRAND.location}
            </div>
          </div>

          {/* Solutions links */}
          <div>
            <div
              className="text-xs text-muted/60 tracking-widest uppercase mb-4 font-medium"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Use Cases
            </div>
            <ul className="space-y-2.5">
              {FOOTER.solutions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav links */}
          <div>
            <div
              className="text-xs text-muted/60 tracking-widest uppercase mb-4 font-medium"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Navigate
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              className="text-xs text-muted/60 tracking-widest uppercase mb-4 font-medium"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Contact
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Phone size={14} className="text-accent/70 shrink-0" />
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Mail size={14} className="text-accent/70 shrink-0" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                >
                  <MessageCircle size={14} className="text-accent/70 shrink-0" />
                  WhatsApp
                </a>
              </li>
            </ul>

            <div className="mt-5 text-xs text-muted/50 leading-relaxed">
              {FOOTER.serviceNote}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-muted/50">{FOOTER.copyright}</p>
            <p className="text-xs text-muted/40 max-w-md text-right leading-relaxed">
              {FOOTER.legal}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
