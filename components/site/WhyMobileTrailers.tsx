import { CheckCircle } from "lucide-react";
import { WHY_TRAILERS } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import MotionReveal from "@/components/ui/MotionReveal";

export default function WhyMobileTrailers() {
  return (
    <Section id="why" className="bg-bg relative overflow-hidden">
      {/* Subtle left accent bar */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Headline + intro */}
          <MotionReveal>
            <div>
              <div
                className="text-xs text-accent tracking-widest uppercase mb-4 font-medium"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Why Mobile Trailers
              </div>
              <h2
                className="text-4xl sm:text-5xl font-bold text-primary mb-6 leading-tight"
                style={{ fontFamily: "var(--font-space)" }}
              >
                {WHY_TRAILERS.title}
              </h2>
              <p className="text-lg text-muted leading-relaxed">
                {WHY_TRAILERS.intro}
              </p>

              {/* Visual accent — trailer silhouette placeholder */}
              {/* REPLACE: Add trailer product image here */}
              <div className="mt-8 rounded-xl border border-white/8 bg-surface p-6 relative overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-20 h-12 rounded border border-white/10 bg-surface2 flex items-center justify-center shrink-0">
                    {/* REPLACE: Trailer thumbnail image */}
                    <div className="w-14 h-7 rounded-sm bg-white/8 border border-white/10" />
                  </div>
                  <div>
                    <div
                      className="text-xs text-muted tracking-wider uppercase mb-1"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      Mobile Surveillance Trailer
                    </div>
                    <div className="text-sm text-primary font-medium">
                      Self-contained · Camera-equipped · Relocatable
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-online animate-pulse-online" />
                    <span
                      className="text-xs text-online"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      AVAILABLE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Benefits list */}
          <MotionReveal delay={0.15}>
            <div className="space-y-4">
              {WHY_TRAILERS.advantages.map((advantage, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-xl border border-white/8 bg-surface hover:border-white/15 hover:bg-surface2 transition-all duration-200 group"
                >
                  <CheckCircle
                    size={18}
                    className="text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                  />
                  <span className="text-sm text-primary leading-relaxed">
                    {advantage}
                  </span>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}
