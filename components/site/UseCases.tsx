import {
  Building2,
  Gauge,
  Car,
  CalendarDays,
  Home,
  Landmark,
} from "lucide-react";
import { USE_CASES } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import MotionReveal from "@/components/ui/MotionReveal";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2,
  Gauge,
  Car,
  CalendarDays,
  Home,
  Landmark,
};

export default function UseCases() {
  return (
    <Section id="use-cases" className="bg-surface">
      <Container>
        <MotionReveal>
          <div className="max-w-2xl mb-14">
            <div
              className="text-xs text-accent tracking-widest uppercase mb-4 font-medium"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Use Cases
            </div>
            <h2
              className="text-4xl sm:text-5xl font-bold text-primary leading-tight"
              style={{ fontFamily: "var(--font-space)" }}
            >
              {USE_CASES.title}
            </h2>
          </div>
        </MotionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {USE_CASES.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <MotionReveal key={card.title} delay={i * 0.08}>
                <div className="group rounded-2xl border border-white/8 bg-surface2 p-6 hover:border-accent/20 hover:bg-surface transition-all duration-300 h-full">
                  <div className="mb-4 inline-flex p-2.5 rounded-xl bg-surface border border-white/8 group-hover:border-accent/20 group-hover:bg-accent/5 transition-all">
                    <Icon size={18} className="text-accent" />
                  </div>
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
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
