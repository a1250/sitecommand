import { SOLUTION } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import MotionReveal from "@/components/ui/MotionReveal";

// ─── SVG Icons — 1.4px stroke, geometric ─────────────────────────────────────

const IconCamera = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="2" y="7" width="14" height="11" rx="1" />
    <path d="M16 10l5-3v10l-5-3z" />
    <circle cx="9" cy="12.5" r="2.5" />
  </svg>
);
const IconSignal = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M3 18l4-4 4 4 4-4 6 4" />
    <circle cx="12" cy="6" r="1.2" fill="currentColor" />
    <path d="M8 9.5a5 5 0 018 0" />
    <path d="M5 6.5a9 9 0 0114 0" />
  </svg>
);
const IconAI = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="5" y="5" width="14" height="14" rx="1" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M2 9h3M2 15h3M19 9h3M19 15h3M9 2v3M15 2v3M9 19v3M15 19v3" />
  </svg>
);
const IconRadar = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.5" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 12L20 7" />
  </svg>
);
const IconSun = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
  </svg>
);
const IconTrailer = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="2" y="9" width="20" height="8" />
    <circle cx="8" cy="19" r="2.2" />
    <circle cx="17" cy="19" r="2.2" />
    <path d="M22 13h4" />
    <path d="M12 9V3" />
    <circle cx="12" cy="2.5" r="1.2" fill="currentColor" />
  </svg>
);
const IconShield = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" strokeLinejoin="round" />
  </svg>
);

// ─── Bento primitives ─────────────────────────────────────────────────────────

interface BentoCellProps {
  children: React.ReactNode;
  colSpan?: number;
  rowSpan?: number;
  accent?: boolean;
}

function BentoCell({ children, colSpan = 3, rowSpan = 1, accent }: BentoCellProps) {
  return (
    <div
      style={{
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`,
        position: "relative",
        overflow: "hidden",
        background: accent
          ? "linear-gradient(180deg, #1c1611 0%, #12161B 100%)"
          : "#12161B",
        border: accent
          ? "1px solid rgba(255,106,26,0.32)"
          : "1px solid rgba(255,255,255,0.08)",
        borderRadius: 2,
      }}
    >
      {accent && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: "linear-gradient(90deg, transparent, #FF6A1A, transparent)",
          }}
        />
      )}
      {children}
    </div>
  );
}

function FeatureMini({
  num,
  icon,
  title,
  sub,
}: {
  num: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div
      style={{
        padding: "22px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "#6F7680",
            letterSpacing: "0.22em",
          }}
        >
          {num} / FEATURE
        </span>
        <div style={{ color: "#A7ADB5" }}>{icon}</div>
      </div>
      <div>
        <h4
          style={{
            fontFamily: "var(--font-space)",
            fontSize: 18,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            color: "#F3F4F1",
          }}
        >
          {title}
        </h4>
        <p
          style={{ fontSize: 12.5, color: "#A7ADB5", marginTop: 8, lineHeight: 1.5 }}
        >
          {sub}
        </p>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function SolutionSection() {
  return (
    <Section id="solutions" className="bg-surface">
      <Container>
        {/* Header */}
        <MotionReveal>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 48,
              paddingBottom: 20,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "#FF6A1A",
                  letterSpacing: "0.22em",
                  marginBottom: 14,
                }}
              >
                02 · The Product
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-space)",
                  fontSize: "clamp(32px, 5vw, 56px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.03em",
                  maxWidth: 840,
                  color: "#F3F4F1",
                }}
              >
                {SOLUTION.title}
              </h2>
              <p
                style={{
                  fontSize: 17,
                  color: "#A7ADB5",
                  marginTop: 18,
                  lineHeight: 1.55,
                  maxWidth: 680,
                }}
              >
                {SOLUTION.subheadline}
              </p>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "#6F7680",
                letterSpacing: "0.22em",
                textAlign: "right",
                flexShrink: 0,
                marginLeft: 32,
              }}
            >
              SURVEILLANCE TRAILER
              <br />
              <span style={{ color: "#B8AA95" }}>EIGHT CAPABILITIES</span>
            </div>
          </div>
        </MotionReveal>

        {/* Bento grid */}
        <MotionReveal delay={0.1}>
          {/* Mobile: simple list. Desktop: 12-col bento. */}
          <div className="hidden lg:block">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(12, 1fr)",
                gridAutoRows: "minmax(0, 200px)",
                gap: 14,
              }}
            >
              {/* 1 · LIVE MONITORING — 6 cols × 2 rows, accent */}
              <BentoCell colSpan={6} rowSpan={2} accent>
                <div
                  style={{
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    position: "relative",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        color: "#FF6A1A",
                        letterSpacing: "0.22em",
                      }}
                    >
                      01 / LIVE MONITORING
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "4px 8px",
                        border: "1px solid rgba(54,211,153,0.3)",
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        color: "#36D399",
                      }}
                    >
                      <span
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: "#36D399",
                        }}
                      />{" "}
                      ONLINE
                    </span>
                  </div>

                  <div style={{ marginTop: "auto" }}>
                    <div style={{ color: "#FF6A1A", marginBottom: 18 }}>
                      <IconCamera size={36} />
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-space)",
                        fontSize: 34,
                        letterSpacing: "-0.025em",
                        maxWidth: 420,
                        color: "#F3F4F1",
                        lineHeight: 1.1,
                      }}
                    >
                      Live camera monitoring on a telescoping mast.
                    </h3>
                    <p
                      style={{
                        color: "#A7ADB5",
                        marginTop: 14,
                        fontSize: 14,
                        maxWidth: 440,
                        lineHeight: 1.5,
                      }}
                    >
                      See the whole perimeter from a single high vantage point.
                      Pan, tilt, and zoom into any zone from web or mobile.
                    </p>
                  </div>

                  {/* Vantage inset card */}
                  <div
                    style={{
                      position: "absolute",
                      right: 24,
                      top: 60,
                      width: 140,
                      padding: "14px 16px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(0,0,0,0.3)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        color: "#6F7680",
                        letterSpacing: "0.2em",
                      }}
                    >
                      VANTAGE
                    </span>
                    <div
                      style={{
                        fontFamily: "var(--font-space)",
                        fontSize: 22,
                        color: "#F3F4F1",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                      }}
                    >
                      Mast-mounted
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        color: "#6F7680",
                        letterSpacing: "0.2em",
                        marginTop: 4,
                      }}
                    >
                      FULL PERIMETER
                    </span>
                  </div>
                </div>
              </BentoCell>

              {/* 2 · Remote viewing */}
              <BentoCell colSpan={3}>
                <FeatureMini
                  num="02"
                  icon={<IconSignal />}
                  title="Remote viewing"
                  sub="Live feeds available from web and mobile."
                />
              </BentoCell>

              {/* 3 · Motion alerts */}
              <BentoCell colSpan={3}>
                <FeatureMini
                  num="03"
                  icon={<IconAI />}
                  title="Motion alerts"
                  sub="Zone-based notifications routed to your team."
                />
              </BentoCell>

              {/* 4 · Night visibility — accent */}
              <BentoCell colSpan={3} accent>
                <div style={{ padding: "22px", height: "100%" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: "#FF6A1A",
                      letterSpacing: "0.22em",
                    }}
                  >
                    04 / NIGHT
                  </span>
                  <div style={{ marginTop: 18, color: "#FF6A1A" }}>
                    <IconRadar size={28} />
                  </div>
                  <h4
                    style={{
                      fontFamily: "var(--font-space)",
                      fontSize: 18,
                      marginTop: 12,
                      letterSpacing: "-0.02em",
                      color: "#F3F4F1",
                    }}
                  >
                    Night visibility
                  </h4>
                  <p
                    style={{
                      fontSize: 12.5,
                      color: "#A7ADB5",
                      marginTop: 8,
                      lineHeight: 1.5,
                    }}
                  >
                    Coverage that holds up after the crew clocks out.
                  </p>
                </div>
              </BentoCell>

              {/* 5 · Solar / battery */}
              <BentoCell colSpan={3}>
                <FeatureMini
                  num="05"
                  icon={<IconSun />}
                  title="Solar / battery-ready"
                  sub="Self-powered setup. No grid hookup required."
                />
              </BentoCell>

              {/* 6 · Recording dashboard — 6 cols × 2 rows */}
              <BentoCell colSpan={6} rowSpan={2}>
                <div
                  style={{
                    padding: "24px 28px 0",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        color: "#B8AA95",
                        letterSpacing: "0.22em",
                      }}
                    >
                      06 / RECORDING
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        color: "#6F7680",
                        letterSpacing: "0.22em",
                      }}
                    >
                      WEB · MOBILE
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-space)",
                      fontSize: 26,
                      letterSpacing: "-0.025em",
                      marginTop: 10,
                      maxWidth: 380,
                      color: "#F3F4F1",
                      lineHeight: 1.2,
                    }}
                  >
                    Recording and documentation for the whole project.
                  </h3>

                  {/* 4-up camera view */}
                  <div
                    style={{
                      marginTop: 18,
                      marginLeft: -28,
                      marginRight: -28,
                      marginBottom: -1,
                      flex: 1,
                      background: "#0B0D0F",
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr 1fr",
                        gap: 1,
                        height: "100%",
                        background: "rgba(255,255,255,0.06)",
                      }}
                    >
                      {["CAM A", "CAM B", "CAM C", "CAM D"].map((u, i) => (
                        <div
                          key={u}
                          style={{
                            background: "#12161B",
                            padding: "12px 14px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                        >
                          <div
                            style={{ display: "flex", justifyContent: "space-between" }}
                          >
                            <span
                              style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: 9,
                                color: i === 2 ? "#FF6A1A" : "#A7ADB5",
                                letterSpacing: "0.18em",
                              }}
                            >
                              {u}
                            </span>
                            <span
                              style={{
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                background: i === 2 ? "#FF6A1A" : "#36D399",
                                boxShadow:
                                  i === 2
                                    ? "0 0 6px rgba(255,106,26,0.6)"
                                    : "0 0 6px rgba(54,211,153,0.4)",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flex: 1,
                              marginTop: 8,
                              background:
                                "repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 6px, transparent 6px 12px)",
                              border: "1px solid rgba(255,255,255,0.04)",
                            }}
                          />
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 8,
                              color: "#6F7680",
                              letterSpacing: "0.18em",
                              marginTop: 8,
                              display: "block",
                            }}
                          >
                            {i === 2 ? "MOTION · ZONE 2" : "RECORDING"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </BentoCell>

              {/* 7 · Easy relocation */}
              <BentoCell colSpan={3}>
                <FeatureMini
                  num="07"
                  icon={<IconTrailer />}
                  title="Easy relocation"
                  sub="Tow to the next site as your project moves."
                />
              </BentoCell>

              {/* 8 · Multi-site scalability */}
              <BentoCell colSpan={3}>
                <FeatureMini
                  num="08"
                  icon={<IconShield />}
                  title="Multi-site scalability"
                  sub="Add trailers as the project grows."
                />
              </BentoCell>
            </div>
          </div>

          {/* Mobile fallback — simple card list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
            {[
              { num: "01", icon: <IconCamera />, title: "Live Camera Monitoring", sub: "Connected cameras provide active site coverage from a telescoping mast." },
              { num: "02", icon: <IconSignal />, title: "Remote Viewing", sub: "Live feeds available from web and mobile." },
              { num: "03", icon: <IconAI />, title: "Motion Alerts", sub: "Zone-based notifications routed to your team." },
              { num: "04", icon: <IconRadar />, title: "Night Visibility", sub: "Coverage that holds up after the crew clocks out." },
              { num: "05", icon: <IconSun />, title: "Solar / Battery-Ready", sub: "Self-powered setup. No grid hookup required." },
              { num: "06", icon: <IconCamera />, title: "Recording", sub: "Maintain a visual record of site activity and progress." },
              { num: "07", icon: <IconTrailer />, title: "Easy Relocation", sub: "Tow to the next site as your project moves." },
              { num: "08", icon: <IconShield />, title: "Multi-Site Scalability", sub: "Add trailers as the project grows." },
            ].map((f) => (
              <div
                key={f.num}
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "#12161B",
                  padding: "22px",
                  borderRadius: 2,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#6F7680", letterSpacing: "0.22em" }}>{f.num}</span>
                  <div style={{ color: "#FF6A1A" }}>{f.icon}</div>
                </div>
                <h4 style={{ fontFamily: "var(--font-space)", fontSize: 17, color: "#F3F4F1", marginBottom: 8, letterSpacing: "-0.02em" }}>{f.title}</h4>
                <p style={{ fontSize: 13, color: "#A7ADB5", lineHeight: 1.5 }}>{f.sub}</p>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Bottom value strip */}
        <MotionReveal delay={0.2}>
          <div
            style={{
              marginTop: 48,
              paddingTop: 24,
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
            className="hidden sm:grid"
          >
            {[
              "Built for temporary sites",
              "Rent or purchase options",
              "Mobile trailer coverage",
              "Jobsite progress visibility",
            ].map((label) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span
                  style={{ width: 24, height: 1, background: "#B8AA95", display: "block" }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-space)",
                    fontSize: 17,
                    color: "#F3F4F1",
                    letterSpacing: "-0.02em",
                    lineHeight: 1.3,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
