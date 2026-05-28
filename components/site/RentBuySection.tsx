"use client";

import { Check, ArrowRight } from "lucide-react";
import { RENT_BUY, BRAND } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import MotionReveal from "@/components/ui/MotionReveal";

export default function RentBuySection() {
  const handleQuote = () => {
    const el = document.querySelector("#quote");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section id="rent-buy" className="bg-bg">
      <Container>
        <MotionReveal>
          <div className="max-w-2xl mb-14">
            <div
              className="text-xs text-accent tracking-widest uppercase mb-4 font-medium"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Rent &amp; Buy
            </div>
            <h2
              className="text-4xl sm:text-5xl font-bold text-primary leading-tight"
              style={{ fontFamily: "var(--font-space)" }}
            >
              {RENT_BUY.title}
            </h2>
          </div>
        </MotionReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Rent card */}
          <MotionReveal delay={0.1}>
            <div className="relative h-full rounded-2xl border border-white/10 bg-surface overflow-hidden group hover:border-accent/25 transition-all duration-300">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent" />

              <div className="p-8 flex flex-col h-full">
                <div className="mb-6">
                  <div
                    className="text-xs text-accent tracking-widest uppercase mb-2 font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {RENT_BUY.rent.tagline}
                  </div>
                  <h3
                    className="text-2xl font-bold text-primary"
                    style={{ fontFamily: "var(--font-space)" }}
                  >
                    {RENT_BUY.rent.label}
                  </h3>
                </div>

                <p className="text-muted text-sm leading-relaxed mb-8">
                  {RENT_BUY.rent.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {RENT_BUY.rent.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <Check size={14} className="text-accent shrink-0" />
                      <span className="text-sm text-primary">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full justify-center group/btn"
                  onClick={handleQuote}
                >
                  {RENT_BUY.rent.cta}
                  <ArrowRight
                    size={16}
                    className="group-hover/btn:translate-x-0.5 transition-transform"
                  />
                </Button>
              </div>
            </div>
          </MotionReveal>

          {/* Buy card */}
          <MotionReveal delay={0.2}>
            <div className="relative h-full rounded-2xl border border-white/10 bg-surface overflow-hidden group hover:border-white/20 transition-all duration-300">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/20" />

              <div className="p-8 flex flex-col h-full">
                <div className="mb-6">
                  <div
                    className="text-xs text-muted tracking-widest uppercase mb-2 font-medium"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {RENT_BUY.buy.tagline}
                  </div>
                  <h3
                    className="text-2xl font-bold text-primary"
                    style={{ fontFamily: "var(--font-space)" }}
                  >
                    {RENT_BUY.buy.label}
                  </h3>
                </div>

                <p className="text-muted text-sm leading-relaxed mb-8">
                  {RENT_BUY.buy.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {RENT_BUY.buy.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <Check size={14} className="text-muted shrink-0" />
                      <span className="text-sm text-primary">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full justify-center group/btn"
                  onClick={handleQuote}
                >
                  {RENT_BUY.buy.cta}
                  <ArrowRight
                    size={16}
                    className="group-hover/btn:translate-x-0.5 transition-transform"
                  />
                </Button>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* Bottom CTA note */}
        <MotionReveal delay={0.3}>
          <p className="text-center text-sm text-muted/60 mt-8">
            Not sure which option fits?{" "}
            <button
              onClick={handleQuote}
              className="text-accent hover:text-accent/80 transition-colors cursor-pointer underline underline-offset-2"
            >
              Tell us about your project
            </button>{" "}
            and we&apos;ll recommend the right approach.
          </p>
        </MotionReveal>
      </Container>
    </Section>
  );
}
