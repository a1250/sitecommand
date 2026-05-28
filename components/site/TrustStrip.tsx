import { Eye, Package, Truck, Monitor } from "lucide-react";
import { TRUST_ITEMS } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Eye,
  Package,
  Truck,
  Monitor,
};

export default function TrustStrip() {
  return (
    <div className="border-y border-white/8 bg-surface">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <MotionReveal key={item.title} delay={i * 0.08}>
                <div
                  className={`flex items-start gap-3 py-7 px-5 lg:px-6 ${
                    i < TRUST_ITEMS.length - 1
                      ? "border-b lg:border-b-0 lg:border-r border-white/8"
                      : ""
                  } ${i === 1 ? "border-b lg:border-b-0" : ""}`}
                >
                  <div className="mt-0.5 p-2 rounded-lg bg-surface2 border border-white/8 shrink-0">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold text-primary mb-0.5"
                      style={{ fontFamily: "var(--font-space)" }}
                    >
                      {item.title}
                    </div>
                    <div className="text-xs text-muted leading-relaxed">
                      {item.description}
                    </div>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
