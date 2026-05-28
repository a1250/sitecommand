import { AlertTriangle, EyeOff, Clock, MapPin } from "lucide-react";
import { PROBLEMS } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import MotionReveal from "@/components/ui/MotionReveal";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  AlertTriangle,
  EyeOff,
  Clock,
  MapPin,
};

export default function ProblemSection() {
  return (
    <Section id="problems" className="bg-bg">
      <Container>
        <MotionReveal>
          <div className="max-w-2xl mb-14">
            <h2
              className="text-4xl sm:text-5xl font-bold text-primary mb-5 leading-tight"
              style={{ fontFamily: "var(--font-space)" }}
            >
              {PROBLEMS.title}
            </h2>
            <p className="text-lg text-muted leading-relaxed">{PROBLEMS.intro}</p>
          </div>
        </MotionReveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {PROBLEMS.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <MotionReveal key={card.title} delay={i * 0.1}>
                <div className="group rounded-2xl border border-white/8 bg-surface p-6 hover:border-white/15 hover:bg-surface2 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-surface2 border border-white/8 group-hover:border-accent/20 group-hover:bg-accent/5 transition-all shrink-0">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <h3
                        className="text-base font-semibold text-primary mb-2"
                        style={{ fontFamily: "var(--font-space)" }}
                      >
                        {card.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
