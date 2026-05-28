"use client";

import { useState, FormEvent } from "react";
import { CheckCircle } from "lucide-react";
import { QUOTE_FORM, BRAND } from "@/lib/site-copy";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import MotionReveal from "@/components/ui/MotionReveal";

// ─── Icons ────────────────────────────────────────────────────────────────────

const IconRadar = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5.5" />
    <circle cx="12" cy="12" r="2" />
    <path d="M12 12L20 7" />
  </svg>
);
const IconBolt = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" strokeLinejoin="round" />
  </svg>
);
const IconShieldSm = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" strokeLinejoin="round" />
  </svg>
);

// ─── Shared styles ────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 2,
  padding: "10px 14px",
  fontSize: 14,
  color: "#F3F4F1",
  fontFamily: "var(--font-manrope, system-ui)",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-mono)",
  fontSize: 9,
  color: "#6F7680",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  marginBottom: 6,
};

const PROJECT_TYPES = [
  "Construction",
  "Infrastructure",
  "Parking",
  "Real Estate",
  "Municipal",
  "Logistics",
  "Events",
  "Other",
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ContactLine({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 18px",
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.015)",
      }}
    >
      <div style={{ color: "#FF6A1A" }}>{icon}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "#6F7680",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
        <div
          style={{
            fontFamily: "var(--font-space)",
            fontSize: 15,
            color: "#F3F4F1",
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

// Registration corner marks
function RegCorners() {
  const corner: React.CSSProperties = {
    position: "absolute",
    width: 12,
    height: 12,
  };
  return (
    <>
      <span
        style={{
          ...corner,
          top: -1,
          left: -1,
          borderTop: "2px solid #FF6A1A",
          borderLeft: "2px solid #FF6A1A",
        }}
      />
      <span
        style={{
          ...corner,
          top: -1,
          right: -1,
          borderTop: "2px solid #FF6A1A",
          borderRight: "2px solid #FF6A1A",
        }}
      />
      <span
        style={{
          ...corner,
          bottom: -1,
          left: -1,
          borderBottom: "2px solid #FF6A1A",
          borderLeft: "2px solid #FF6A1A",
        }}
      />
      <span
        style={{
          ...corner,
          bottom: -1,
          right: -1,
          borderBottom: "2px solid #FF6A1A",
          borderRight: "2px solid #FF6A1A",
        }}
      />
    </>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState<"rent" | "buy" | "not-sure">("rent");
  const [projectType, setProjectType] = useState("Construction");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Section id="quote" className="bg-bg">
        <Container>
          <MotionReveal>
            <div className="max-w-xl mx-auto text-center py-16">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 64,
                  height: 64,
                  border: "1px solid rgba(54,211,153,0.3)",
                  marginBottom: 24,
                }}
              >
                <CheckCircle size={28} color="#36D399" />
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-space)",
                  fontSize: "clamp(28px,4vw,40px)",
                  letterSpacing: "-0.03em",
                  color: "#F3F4F1",
                  marginBottom: 16,
                }}
              >
                {QUOTE_FORM.successTitle}
              </h2>
              <p style={{ fontSize: 17, color: "#A7ADB5", lineHeight: 1.6, marginBottom: 32 }}>
                {QUOTE_FORM.successMessage}
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a href={`tel:${BRAND.phone}`}>
                  <button
                    style={{
                      padding: "12px 24px",
                      border: "1px solid rgba(255,255,255,0.15)",
                      background: "rgba(255,255,255,0.04)",
                      color: "#F3F4F1",
                      fontFamily: "var(--font-space)",
                      fontSize: 14,
                      cursor: "pointer",
                    }}
                  >
                    Call Now
                  </button>
                </a>
                <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer">
                  <button
                    style={{
                      padding: "12px 24px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "transparent",
                      color: "#A7ADB5",
                      fontFamily: "var(--font-space)",
                      fontSize: 14,
                      cursor: "pointer",
                    }}
                  >
                    WhatsApp
                  </button>
                </a>
              </div>
            </div>
          </MotionReveal>
        </Container>
      </Section>
    );
  }

  return (
    <Section id="quote" className="bg-bg">
      <Container>
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-12">
            {/* ── LEFT — context ── */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                paddingRight: 0,
              }}
            >
              <div>
                {/* Kicker */}
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "#FF6A1A",
                    letterSpacing: "0.22em",
                    marginBottom: 16,
                  }}
                >
                  PROJECT INTAKE
                </div>

                {/* Headline */}
                <h2
                  style={{
                    fontFamily: "var(--font-space)",
                    fontSize: "clamp(36px, 5vw, 54px)",
                    lineHeight: 0.98,
                    letterSpacing: "-0.03em",
                    color: "#F3F4F1",
                    marginBottom: 22,
                  }}
                >
                  Secure your site. Track your project.{" "}
                  <span style={{ color: "#FF6A1A" }}>Get a quote.</span>
                </h2>

                <p
                  style={{
                    fontSize: 17,
                    color: "#A7ADB5",
                    lineHeight: 1.55,
                    maxWidth: 480,
                    marginBottom: 48,
                  }}
                >
                  {QUOTE_FORM.subheadline}
                </p>
              </div>

              {/* Contact lines */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
                <ContactLine
                  icon={<IconRadar />}
                  label="Email"
                  value={BRAND.email}
                />
                <ContactLine
                  icon={<IconBolt />}
                  label="Phone"
                  value="Call to speak with a specialist"
                />
                <ContactLine
                  icon={<IconShieldSm />}
                  label="Service Area"
                  value="Los Angeles · Greater LA County"
                />
              </div>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  paddingTop: 24,
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {["Los Angeles", "Site Coverage", "Rent or Buy"].map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "5px 12px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      color: "#A7ADB5",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* ── RIGHT — form card ── */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  padding: "40px",
                  background:
                    "linear-gradient(180deg, #12161B 0%, #0e1115 100%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <RegCorners />

                {/* Card header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 28,
                    paddingBottom: 16,
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "#FF6A1A",
                      letterSpacing: "0.22em",
                    }}
                  >
                    QUOTE REQUEST · RENT OR BUY
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: "#6F7680",
                      letterSpacing: "0.22em",
                    }}
                  >
                    10 FIELDS
                  </span>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Name + Company */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 18,
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <label style={labelStyle}>Full Name</label>
                      <input
                        name="name"
                        type="text"
                        required
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Company</label>
                      <input name="company" type="text" style={inputStyle} />
                    </div>
                  </div>

                  {/* Phone + Email */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 18,
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <label style={labelStyle}>Phone</label>
                      <input
                        name="phone"
                        type="tel"
                        required
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email</label>
                      <input name="email" type="email" style={inputStyle} />
                    </div>
                  </div>

                  {/* Site Location + Trailers */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 18,
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <label style={labelStyle}>Site Location</label>
                      <input
                        name="location"
                        type="text"
                        placeholder="Address or ZIP"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Number of Trailers</label>
                      <input
                        name="trailers"
                        type="text"
                        placeholder="1"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Interested In */}
                  <div style={{ marginBottom: 18 }}>
                    <label style={labelStyle}>Interested In</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      {[
                        { v: "rent" as const, l: "Rent", sub: "PROJECT-BASED" },
                        { v: "buy" as const, l: "Buy", sub: "OWN OUTRIGHT" },
                        { v: "not-sure" as const, l: "Not sure", sub: "TELL US MORE" },
                      ].map((o) => (
                        <button
                          key={o.v}
                          type="button"
                          onClick={() => setInterest(o.v)}
                          style={{
                            flex: 1,
                            padding: "14px 16px",
                            textAlign: "left",
                            background:
                              interest === o.v
                                ? "rgba(255,106,26,0.08)"
                                : "rgba(255,255,255,0.02)",
                            border:
                              interest === o.v
                                ? "1px solid #FF6A1A"
                                : "1px solid rgba(255,255,255,0.1)",
                            color: "#F3F4F1",
                            cursor: "pointer",
                            borderRadius: 2,
                            display: "flex",
                            flexDirection: "column",
                            gap: 6,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "var(--font-space)",
                              fontSize: 16,
                              color: interest === o.v ? "#FF6A1A" : "#F3F4F1",
                            }}
                          >
                            {o.l}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 9,
                              color: "#6F7680",
                              letterSpacing: "0.18em",
                            }}
                          >
                            {o.sub}
                          </span>
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="interest" value={interest} />
                  </div>

                  {/* Project Type */}
                  <div style={{ marginBottom: 18 }}>
                    <label style={labelStyle}>Project Type</label>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 8,
                      }}
                    >
                      {PROJECT_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setProjectType(t)}
                          style={{
                            padding: "12px 10px",
                            background:
                              projectType === t
                                ? "rgba(255,106,26,0.1)"
                                : "rgba(255,255,255,0.02)",
                            border:
                              projectType === t
                                ? "1px solid #FF6A1A"
                                : "1px solid rgba(255,255,255,0.1)",
                            color: projectType === t ? "#FF6A1A" : "#A7ADB5",
                            fontFamily: "var(--font-mono)",
                            fontSize: 10,
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                            borderRadius: 2,
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="projectType" value={projectType} />
                  </div>

                  {/* Project Timeline */}
                  <div style={{ marginBottom: 18 }}>
                    <label style={labelStyle}>Project Timeline</label>
                    <input
                      name="timeline"
                      type="text"
                      placeholder="e.g. starts in 4 weeks · 6 month project"
                      style={inputStyle}
                    />
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom: 0 }}>
                    <label style={labelStyle}>Message (optional)</label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Perimeter notes, access constraints, existing power, etc."
                      style={{
                        ...inputStyle,
                        resize: "vertical",
                        minHeight: 80,
                      }}
                    />
                  </div>

                  {/* Footer row */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 32,
                      paddingTop: 24,
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        color: "#6F7680",
                        letterSpacing: "0.18em",
                        lineHeight: 1.8,
                      }}
                    >
                      A SPECIALIST WILL FOLLOW UP
                      <br />
                      <span style={{ color: "#36D399" }}>
                        ● NOW SERVING LA
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <a href={`tel:${BRAND.phone}`}>
                        <button
                          type="button"
                          style={{
                            padding: "11px 20px",
                            border: "1px solid rgba(255,255,255,0.15)",
                            background: "rgba(255,255,255,0.03)",
                            color: "#F3F4F1",
                            fontFamily: "var(--font-space)",
                            fontSize: 13,
                            cursor: "pointer",
                            borderRadius: 2,
                          }}
                        >
                          Call Now →
                        </button>
                      </a>
                      <a
                        href={BRAND.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button
                          type="button"
                          style={{
                            padding: "11px 20px",
                            border: "1px solid rgba(255,255,255,0.1)",
                            background: "transparent",
                            color: "#A7ADB5",
                            fontFamily: "var(--font-space)",
                            fontSize: 13,
                            cursor: "pointer",
                            borderRadius: 2,
                          }}
                        >
                          WhatsApp →
                        </button>
                      </a>
                      <button
                        type="submit"
                        style={{
                          padding: "11px 24px",
                          background: "#FF6A1A",
                          border: "1px solid #FF6A1A",
                          color: "#0B0D0F",
                          fontFamily: "var(--font-space)",
                          fontSize: 14,
                          fontWeight: 600,
                          cursor: "pointer",
                          borderRadius: 2,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        Request Quote →
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
