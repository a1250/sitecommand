import { PROCESS } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import MotionReveal from "@/components/ui/MotionReveal";

export default function ProcessSection() {
  return (
    <Section id="process" className="bg-surface">
      <Container>
        <MotionReveal>
          <div className="max-w-2xl mb-16">
            <div
              className="text-xs text-accent tracking-widest uppercase mb-4 font-medium"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              How It Works
            </div>
            <h2
              className="text-4xl sm:text-5xl font-bold text-primary leading-tight"
              style={{ fontFamily: "var(--font-space)" }}
            >
              {PROCESS.title}
            </h2>
          </div>
        </MotionReveal>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connector line */}
          <div className="absolute top-[28px] left-[calc(10%+16px)] right-[calc(10%+16px)] h-px bg-white/10" />
          <div className="absolute top-[28px] left-[calc(10%+16px)] w-0 h-px bg-accent/50 transition-all duration-1000" />

          <div className="grid grid-cols-5 gap-6">
            {PROCESS.steps.map((step, i) => (
              <MotionReveal key={step.number} delay={i * 0.1}>
                <div className="relative pt-2">
                  {/* Step number circle */}
                  <div className="relative z-10 w-14 h-14 rounded-full border border-white/10 bg-surface2 flex items-center justify-center mb-5 mx-auto group-hover:border-accent/30 transition-all">
                    <span
                      className="text-sm font-bold text-accent"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {step.number}
                    </span>
                  </div>
                  <div className="text-center">
                    <h3
                      className="text-sm font-bold text-primary mb-2"
                      style={{ fontFamily: "var(--font-space)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden space-y-0">
          {PROCESS.steps.map((step, i) => (
            <MotionReveal key={step.number} delay={i * 0.1}>
              <div className="flex gap-5">
                {/* Left: number + connector */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full border border-white/10 bg-surface2 flex items-center justify-center shrink-0">
                    <span
                      className="text-xs font-bold text-accent"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {step.number}
                    </span>
                  </div>
                  {i < PROCESS.steps.length - 1 && (
                    <div className="w-px flex-1 bg-white/8 my-2 min-h-[40px]" />
                  )}
                </div>

                {/* Right: content */}
                <div className="pb-8">
                  <h3
                    className="text-base font-bold text-primary mb-1.5"
                    style={{ fontFamily: "var(--font-space)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
