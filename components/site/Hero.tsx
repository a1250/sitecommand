"use client";

import { motion } from "framer-motion";
import { HERO } from "@/lib/site-copy";
import Container from "@/components/ui/Container";

// ─── Geometric trailer scene ported from artboard primitives ──────────────────

function TrailerScene({ height = 460 }: { height?: number }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
        background:
          "linear-gradient(180deg,#0a0c0f 0%, #0e1115 55%, #07080a 100%)",
      }}
    >
      {/* horizon / distant haze */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "58%",
          height: 1,
          background: "rgba(255,106,26,0.18)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "58%",
          height: 140,
          background:
            "linear-gradient(180deg, rgba(255,106,26,0.08), transparent 70%)",
        }}
      />

      {/* distant LA skyline — flat geometric forms */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "42%",
          height: "18%",
          display: "flex",
          alignItems: "flex-end",
          gap: 3,
          padding: "0 6%",
        }}
      >
        {[18, 28, 40, 22, 55, 32, 68, 44, 30, 60, 38, 24, 46, 52, 22, 34, 28].map(
          (h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                background: "rgba(255,255,255,0.045)",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            />
          )
        )}
      </div>

      {/* ground plane perspective grid */}
      <div
        style={{
          position: "absolute",
          left: "-10%",
          right: "-10%",
          top: "58%",
          bottom: 0,
          background: `linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 80%),
            repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 32px),
            radial-gradient(ellipse at 50% 0%, rgba(255,106,26,0.06), transparent 60%)`,
          transform: "perspective(700px) rotateX(62deg)",
          transformOrigin: "top",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 60px)",
          }}
        />
      </div>

      {/* ground shadow under trailer */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "14%",
          transform: "translateX(-50%)",
          width: "70%",
          height: 24,
          background: "radial-gradient(ellipse, rgba(0,0,0,0.7), transparent 70%)",
          filter: "blur(8px)",
        }}
      />

      {/* TRAILER assembly */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "14%",
          transform: "translateX(-50%)",
          width: "68%",
          height: "46%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Telescoping mast (3 segments) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "58%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column-reverse",
            alignItems: "center",
            height: "120%",
          }}
        >
          <div
            style={{
              width: 10,
              flex: "0 0 38%",
              background: "linear-gradient(180deg, #2a2e35, #1c2026)",
              borderLeft: "1px solid rgba(255,255,255,0.18)",
              borderRight: "1px solid rgba(0,0,0,0.7)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: -2,
                height: 2,
                background: "rgba(0,0,0,0.7)",
              }}
            />
          </div>
          <div
            style={{
              width: 7,
              flex: "0 0 34%",
              background: "linear-gradient(180deg, #20242a, #14171b)",
              borderLeft: "1px solid rgba(255,255,255,0.14)",
              borderRight: "1px solid rgba(0,0,0,0.7)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: -2,
                height: 2,
                background: "rgba(0,0,0,0.7)",
              }}
            />
          </div>
          <div
            style={{
              width: 4.5,
              flex: "0 0 28%",
              background: "linear-gradient(180deg, #14171b, #0a0c0f)",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
              borderRight: "1px solid rgba(0,0,0,0.7)",
            }}
          />
        </div>

        {/* Camera head */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "-26%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* PTZ dome */}
          <div
            style={{
              width: 24,
              height: 12,
              marginBottom: -1,
              background:
                "radial-gradient(ellipse at 50% 30%, #2a2e35, #07080a 70%)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "50% 50% 0 0",
              position: "relative",
              zIndex: 2,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "45%",
                transform: "translate(-50%,-50%)",
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "#0a0c0f",
                border: "1px solid rgba(255,106,26,0.4)",
              }}
            />
          </div>
          {/* main camera box */}
          <div
            style={{
              width: 130,
              height: 44,
              background: "linear-gradient(180deg, #20242a, #0e1115)",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: 3,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              padding: "0 10px",
              boxShadow: "0 8px 16px rgba(0,0,0,0.6)",
            }}
          >
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle at 35% 30%, #3a3f48, #07080a 70%)",
                  border: "1.5px solid rgba(255,255,255,0.22)",
                  boxShadow:
                    "inset 0 0 0 3px #0a0c0f, inset 0 0 0 5px rgba(255,106,26,0.35), 0 0 4px rgba(0,0,0,0.7)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: "34%",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(255,106,26,0.7), rgba(255,106,26,0) 70%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "18%",
                    left: "22%",
                    width: 3,
                    height: 3,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.4)",
                  }}
                />
              </div>
            ))}
            {/* status LEDs */}
            <div
              style={{
                position: "absolute",
                right: 6,
                top: 5,
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "#36D399",
                  boxShadow: "0 0 6px rgba(54,211,153,0.4)",
                }}
              />
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                }}
              />
            </div>
            {/* IR strip */}
            <div
              style={{
                position: "absolute",
                left: "8%",
                right: "8%",
                top: -3,
                height: 2,
                background: "rgba(255,106,26,0.18)",
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 3,
                    height: 2,
                    background: "rgba(255,106,26,0.7)",
                    borderRadius: 1,
                  }}
                />
              ))}
            </div>
          </div>
          {/* mount block */}
          <div
            style={{
              width: 18,
              height: 10,
              background: "#14171b",
              border: "1px solid rgba(255,255,255,0.1)",
              marginTop: -1,
            }}
          />
        </div>

        {/* Trailer body */}
        <div
          style={{
            marginTop: "auto",
            width: "100%",
            height: "58%",
            background: "linear-gradient(180deg, #1c2026 0%, #0e1115 100%)",
            border: "1px solid rgba(255,255,255,0.16)",
            borderRadius: 2,
            position: "relative",
            boxShadow:
              "inset 0 -20px 30px rgba(0,0,0,0.6), 0 20px 40px rgba(0,0,0,0.5)",
          }}
        >
          {/* solar panels on top */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: -12,
              height: 12,
              background: "linear-gradient(180deg,#0e1115,#070a0d)",
              borderTop: "1px solid rgba(255,255,255,0.14)",
              borderBottom: "1px solid rgba(0,0,0,0.6)",
              display: "flex",
            }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  borderRight: i < 11 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  background:
                    "linear-gradient(180deg, rgba(70,90,140,0.18), rgba(20,30,55,0.6))",
                }}
              />
            ))}
          </div>
          {/* side panel */}
          <div
            style={{
              position: "absolute",
              inset: "12% 6% 18% 6%",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "grid",
              gridTemplateColumns: "1.6fr 1fr",
            }}
          >
            <div
              style={{
                borderRight: "1px solid rgba(255,255,255,0.06)",
                padding: "10px 14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-space)",
                  fontSize: 18,
                  color: "rgba(255,255,255,0.85)",
                  letterSpacing: "-0.02em",
                  fontWeight: 600,
                }}
              >
                SITECOMMAND
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 8,
                  color: "rgba(255,255,255,0.4)",
                  letterSpacing: "0.3em",
                }}
              >
                MOBILE SURVEILLANCE TRAILER
              </div>
            </div>
            <div
              style={{
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 4,
                  alignItems: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 8,
                  color: "#36D399",
                  letterSpacing: "0.2em",
                }}
              >
                <span
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#36D399",
                    boxShadow: "0 0 6px rgba(54,211,153,0.4)",
                  }}
                />{" "}
                ONLINE
              </div>
              <div
                style={{
                  width: "100%",
                  height: 24,
                  background: "rgba(0,0,0,0.4)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      borderRight:
                        i < 7 ? "1px solid rgba(255,255,255,0.04)" : "none",
                      background:
                        i < 6
                          ? "linear-gradient(180deg,#ff6a1a,#c0480a)"
                          : "transparent",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          {/* lower vents */}
          <div
            style={{
              position: "absolute",
              left: "6%",
              right: "6%",
              bottom: "4%",
              height: 8,
              display: "flex",
              gap: 3,
            }}
          >
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: "rgba(0,0,0,0.5)",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Wheels */}
        <div
          style={{
            position: "absolute",
            left: "8%",
            right: "8%",
            bottom: "-8%",
            height: "18%",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{
                width: "14%",
                aspectRatio: "1/1",
                background:
                  "radial-gradient(circle at 35% 30%, #2a2e35, #07080a 70%)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "40%",
                  height: "40%",
                  background: "#14171b",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "50%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Drawbar / tow hitch */}
        <div
          style={{
            position: "absolute",
            left: "-12%",
            bottom: "4%",
            width: "18%",
            height: "8%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "72%",
              height: 5,
              background: "linear-gradient(180deg,#2a2e35,#14171b)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 30%, #2a2e35, #07080a 70%)",
              border: "1px solid rgba(255,255,255,0.18)",
              marginLeft: -3,
            }}
          />
        </div>

        {/* Stabilizer feet */}
        {[{ s: "2%" }, { e: "2%" }].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              ...(i === 0 ? { left: "2%" } : { right: "2%" }),
              bottom: "-2%",
              width: 6,
              height: "18%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ width: 2, flex: 1, background: "#2a2e35" }} />
            <div
              style={{
                width: 12,
                height: 3,
                background: "#2a2e35",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Light pole on left */}
      <div
        style={{
          position: "absolute",
          left: "8%",
          bottom: "14%",
          width: 2,
          height: "58%",
          background: "linear-gradient(180deg, #2a2e35, #14171b)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -2,
            left: -14,
            width: 30,
            height: 6,
            background: "rgba(255,200,140,0.18)",
            filter: "blur(2px)",
          }}
        />
      </div>

      {/* Scene annotations */}
      {/* A — camera mast */}
      <div
        style={{
          position: "absolute",
          left: "58%",
          top: "10%",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "#FF6A1A",
            letterSpacing: "0.22em",
            whiteSpace: "nowrap",
          }}
        >
          A · CAMERA MAST
        </span>
        <div style={{ width: 60, height: 1, background: "#FF6A1A" }} />
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            border: "1px solid #FF6A1A",
          }}
        />
      </div>

      {/* B — solar bank */}
      <div
        style={{
          position: "absolute",
          left: "12%",
          top: "58%",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            border: "1px solid #F3F4F1",
          }}
        />
        <div
          style={{ width: 60, height: 1, background: "rgba(255,255,255,0.4)" }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "#F3F4F1",
            letterSpacing: "0.22em",
            whiteSpace: "nowrap",
          }}
        >
          B · SOLAR + BATTERY
        </span>
      </div>

      {/* C — towable chassis */}
      <div
        style={{
          position: "absolute",
          right: "10%",
          bottom: "22%",
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexDirection: "row-reverse",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "#F3F4F1",
            letterSpacing: "0.22em",
            whiteSpace: "nowrap",
          }}
        >
          C · TOWABLE CHASSIS
        </span>
        <div
          style={{ width: 60, height: 1, background: "rgba(255,255,255,0.4)" }}
        />
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            border: "1px solid #F3F4F1",
          }}
        />
      </div>

      {/* Command overlays */}
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 24,
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          color: "#A7ADB5",
          letterSpacing: "0.18em",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#36D399",
              boxShadow: "0 0 6px rgba(54,211,153,0.4)",
            }}
          />
          <span style={{ color: "#36D399" }}>LIVE FEED · ALL CAMERAS</span>
        </div>
        <div>LOS ANGELES · ACTIVE SITE</div>
        <div style={{ color: "#6F7680" }}>SURVEILLANCE TRAILER · DEPLOYED</div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 24,
          right: 24,
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.18em",
          color: "#A7ADB5",
          textAlign: "right",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div>UPLINK · CONNECTED</div>
        <div>POWER · SELF-CONTAINED</div>
        <div style={{ color: "#FF6A1A" }}>MOTION DETECTED · ZONE 2</div>
      </div>

      {/* Bottom HUD strip */}
      <div
        style={{
          position: "absolute",
          left: 24,
          right: 24,
          bottom: 18,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {["CAM A", "CAM B", "CAM C", "CAM D"].map((c, i) => (
            <div
              key={c}
              style={{
                width: 62,
                height: 42,
                background: "rgba(10,12,15,0.7)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "4px 6px",
                backdropFilter: "blur(6px)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 8,
                  color: i === 1 ? "#FF6A1A" : "#A7ADB5",
                  letterSpacing: "0.15em",
                }}
              >
                {c}
              </span>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: i === 1 ? "#FF6A1A" : "#36D399",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 7,
                    color: "#6F7680",
                  }}
                >
                  LIVE
                </span>
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "#6F7680",
            letterSpacing: "0.2em",
            textAlign: "right",
          }}
        >
          <div>LIVE FEED</div>
          <div>LOS ANGELES · CA</div>
        </div>
      </div>

      {/* Crosshair — zone 2 */}
      <div
        style={{
          position: "absolute",
          left: "34%",
          top: "52%",
          color: "#FF6A1A",
          opacity: 0.9,
        }}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <rect x="2" y="2" width="40" height="40" />
          <path d="M22 0v8M22 36v8M0 22h8M36 22h8" />
        </svg>
        <div
          style={{
            position: "absolute",
            top: -14,
            left: 46,
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            letterSpacing: "0.15em",
            whiteSpace: "nowrap",
            color: "#FF6A1A",
          }}
        >
          ZONE 2 · MOTION
        </div>
      </div>
    </div>
  );
}

function ValueBlock({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 140 }}>
      <span style={{ width: 24, height: 1, background: "#B8AA95", display: "block" }} />
      <span
        style={{
          fontFamily: "var(--font-space)",
          fontSize: 15,
          color: "#F3F4F1",
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Hero section ─────────────────────────────────────────────────────────────

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-bg">
      {/* Ambient grid + glows */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-online/3 rounded-full blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        {/* ── Main 2-col grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-12 pt-28 pb-0">
          {/* LEFT — copy */}
          <div className="flex flex-col justify-center">
            {/* Kicker / eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "#36D399",
                    boxShadow: "0 0 6px rgba(54,211,153,0.5)",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "#A7ADB5",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                  }}
                >
                  {HERO.eyebrow}
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                fontSize: "clamp(44px, 7vw, 96px)",
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
                fontWeight: 500,
                fontFamily: "var(--font-space)",
                color: "#F3F4F1",
                marginBottom: 36,
              }}
            >
              Command
              <br />
              Every Jobsite.
              <br />
              <span style={{ color: "#FF6A1A" }}>From Anywhere.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: 19,
                lineHeight: 1.5,
                color: "#A7ADB5",
                marginBottom: 40,
                maxWidth: 580,
              }}
            >
              {HERO.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-5"
            >
              <button
                onClick={() => handleScroll("#quote")}
                style={{
                  padding: "14px 28px",
                  background: "#FF6A1A",
                  border: "1px solid #FF6A1A",
                  color: "#0B0D0F",
                  fontFamily: "var(--font-space)",
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                {HERO.ctaPrimary}
                <span style={{ fontFamily: "var(--font-mono)" }}>→</span>
              </button>
              <button
                onClick={() => handleScroll("#rent-buy")}
                style={{
                  padding: "14px 28px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#F3F4F1",
                  fontFamily: "var(--font-space)",
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                {HERO.ctaSecondary}
                <span style={{ fontFamily: "var(--font-mono)" }}>→</span>
              </button>
            </motion.div>

            {/* Mono sub-line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "#6F7680",
                letterSpacing: "0.22em",
                marginBottom: 52,
              }}
            >
              OR{" "}
              <button
                onClick={() => handleScroll("#solutions")}
                style={{
                  background: "none",
                  border: "none",
                  color: "#F3F4F1",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                SEE HOW IT WORKS →
              </button>
            </motion.div>

            {/* Trust value strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="flex flex-wrap gap-8 pt-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
            >
              <ValueBlock label="24/7 site visibility" />
              <ValueBlock label="Rent or purchase options" />
              <ValueBlock label="Fast field deployment" />
              <ValueBlock label="Remote monitoring ready" />
            </motion.div>
          </div>

          {/* RIGHT — trailer scene panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative mt-8 lg:mt-0"
          >
            {/* Main HUD panel */}
            <div
              style={{
                position: "relative",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 4,
                overflow: "hidden",
                background: "#07080a",
                boxShadow:
                  "0 30px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.02)",
              }}
            >
              {/* HUD top bar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 14px",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(0,0,0,0.5)",
                }}
              >
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.22em",
                      color: "#F3F4F1",
                    }}
                  >
                    MOBILE SURVEILLANCE TRAILER
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "3px 7px",
                      border: "1px solid rgba(54,211,153,0.3)",
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      color: "#36D399",
                      letterSpacing: "0.15em",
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
                    LIVE
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    letterSpacing: "0.22em",
                    color: "#6F7680",
                  }}
                >
                  ACTIVE SITE · LA
                </span>
              </div>
              <TrailerScene height={480} />
            </div>

            {/* Hardware caption strip */}
            <div
              className="grid grid-cols-3 gap-3 mt-3"
            >
              {[
                { k: "A", l: "Camera mast" },
                { k: "B", l: "Solar + battery" },
                { k: "C", l: "Towable chassis" },
              ].map((c) => (
                <div
                  key={c.k}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.015)",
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
                    {c.k}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-space)",
                      fontSize: 13,
                      color: "#F3F4F1",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {c.l}
                  </span>
                </div>
              ))}
            </div>

            {/* Floating motion ticker */}
            <div
              className="hidden lg:flex"
              style={{
                position: "absolute",
                left: -20,
                top: 60,
                padding: "10px 14px",
                background: "rgba(10,12,15,0.88)",
                border: "1px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(6px)",
                alignItems: "center",
                gap: 10,
                zIndex: 10,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#FF6A1A",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "#F3F4F1",
                  letterSpacing: "0.18em",
                }}
              >
                MOTION DETECTED · ZONE 2
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Coverage strip ── */}
        <div
          className="flex flex-wrap gap-4 lg:gap-6 items-center py-6 mt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#FF6A1A",
              letterSpacing: "0.22em",
              flexShrink: 0,
            }}
          >
            COVERAGE
          </span>
          <div
            className="hidden lg:block flex-1 h-px"
            style={{ background: "rgba(255,255,255,0.08)" }}
          />
          {[
            "Construction",
            "Infrastructure",
            "Parking",
            "Real Estate",
            "Municipal",
            "Public Works",
            "Logistics",
            "Temporary",
          ].map((u) => (
            <span
              key={u}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "#A7ADB5",
                letterSpacing: "0.18em",
              }}
            >
              {u.toUpperCase()}
            </span>
          ))}
        </div>
      </Container>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg to-transparent pointer-events-none" />
    </section>
  );
}
