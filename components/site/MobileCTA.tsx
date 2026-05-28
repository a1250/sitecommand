"use client";

import { Phone, FileText, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/site-copy";

export default function MobileCTA() {
  const handleQuoteClick = () => {
    const el = document.querySelector("#quote");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-surface border-t border-white/10 pb-safe">
      <div className="grid grid-cols-3 divide-x divide-white/10">
        <a
          href={`tel:${BRAND.phone}`}
          className="flex flex-col items-center gap-1 py-3 text-muted hover:text-primary hover:bg-white/5 transition-colors"
        >
          <Phone size={18} />
          <span className="text-[11px] font-medium">Call</span>
        </a>
        <button
          onClick={handleQuoteClick}
          className="flex flex-col items-center gap-1 py-3 text-accent hover:bg-accent/10 transition-colors cursor-pointer"
        >
          <FileText size={18} />
          <span className="text-[11px] font-medium">Get Quote</span>
        </button>
        <a
          href={BRAND.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-3 text-muted hover:text-primary hover:bg-white/5 transition-colors"
        >
          <MessageCircle size={18} />
          <span className="text-[11px] font-medium">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
