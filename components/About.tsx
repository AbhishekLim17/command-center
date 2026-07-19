"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
    >
      {children}
    </motion.div>
  );
}

const readout = [
  { k: "STATUS", v: "OPERATIONAL", accent: true },
  { k: "BASE", v: "Ahmedabad · IN" },
  { k: "PRACTICE", v: "Independent" },
  { k: "DISCIPLINE", v: "AI Systems" },
  { k: "REACH", v: "India · Europe (DE)" },
  { k: "TRACK", v: "M.Sc. AI — active" },
];

const certificates = ["Intro to Machine Learning", "Feature Engineering", "Data Cleaning"];
const languages = ["Gujarati", "Hindi", "English"];

/* 3D tilt holographic identity card */
function IdentityCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  const handleMouse = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); setHovered(false); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={reset}
      className="holo-panel hud-frame"
      style={{
        rotateX: rotX,
        rotateY: rotY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
        padding: "40px",
      }}
    >
      {/* scanning glow line */}
      <div
        aria-hidden
        style={{
          position: "absolute", left: 0, right: 0, height: "2px",
          background: "linear-gradient(90deg, transparent, var(--blue), transparent)",
          opacity: hovered ? 0.7 : 0,
          animation: "scanline 3.5s linear infinite",
          transition: "opacity 0.4s",
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px", transform: "translateZ(30px)" }}>
        <span style={{
          width: "7px", height: "7px", borderRadius: "50%", background: "var(--blue)",
          boxShadow: "0 0 12px var(--blue)", animation: "pulse 2s infinite",
        }} />
        <span className="mono" style={{ fontSize: "10px", letterSpacing: "0.22em", color: "var(--blue)" }}>
          IDENTITY // A.LIMBACHIYA
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1px", transform: "translateZ(20px)" }}>
        {readout.map((row) => (
          <div
            key={row.k}
            style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "13px 0", borderBottom: "1px solid var(--line-soft)",
            }}
          >
            <span className="mono" style={{ fontSize: "10px", letterSpacing: "0.14em", color: "var(--dim)" }}>
              {row.k}
            </span>
            <span
              className={row.accent ? "mono neon-text" : "mono"}
              style={{ fontSize: "12px", letterSpacing: "0.04em", color: row.accent ? undefined : "var(--muted)", fontWeight: 500 }}
            >
              {row.v}
            </span>
          </div>
        ))}
      </div>

      {/* Certificates */}
      <div style={{ marginTop: "30px", transform: "translateZ(15px)" }}>
        <p className="mono" style={{ fontSize: "9px", letterSpacing: "0.18em", color: "var(--dim)", textTransform: "uppercase", marginBottom: "12px" }}>
          Certifications
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {certificates.map((c) => (
            <span key={c} style={{
              fontSize: "11px", padding: "5px 11px", border: "1px solid var(--line)",
              color: "var(--muted)", letterSpacing: "0.02em", borderRadius: "3px",
            }}>
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div style={{ marginTop: "22px", transform: "translateZ(15px)", display: "flex", alignItems: "center", gap: "14px" }}>
        <span className="mono" style={{ fontSize: "9px", letterSpacing: "0.18em", color: "var(--dim)", textTransform: "uppercase" }}>
          LANG
        </span>
        {languages.map((l) => (
          <span key={l} style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 300 }}>{l}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section" style={{ borderTop: "1px solid var(--line)" }}>
      {/* ambient grid */}
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative" }}>
        <FadeIn>
          <p className="eyebrow" style={{ marginBottom: "56px" }}>01 — Operator Profile</p>
        </FadeIn>

        <div
          className="about-grid"
          style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "72px", alignItems: "center" }}
        >
          {/* Left — bio */}
          <div>
            <FadeIn delay={0.05}>
              <h2 className="display" style={{
                fontSize: "clamp(34px, 4.6vw, 60px)", fontWeight: 700, letterSpacing: "-0.035em",
                lineHeight: 1.05, marginBottom: "36px",
              }}>
                Engineer by discipline,
                <br />
                <span style={{ color: "var(--dim)" }}>founder by </span>
                <span className="neon-text">choice</span>
                <span style={{ color: "var(--blue)" }}>.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p style={{ fontSize: "18px", fontWeight: 300, color: "var(--gray-200)", lineHeight: 1.75, marginBottom: "24px", letterSpacing: "-0.005em", maxWidth: "560px" }}>
                I'm Abhishek Limbachiya — an independent AI engineer with one{" "}
                <span style={{ color: "var(--text)", fontWeight: 500 }}>obsession</span>: turning
                ambitious ideas into systems that survive contact with real users.
              </p>
            </FadeIn>

            <FadeIn delay={0.25}>
              <p style={{ fontSize: "16px", fontWeight: 300, color: "var(--muted)", lineHeight: 1.8, marginBottom: "44px", letterSpacing: "-0.005em", maxWidth: "560px" }}>
                Full-stack development, AI integration, and the unglamorous infrastructure work in
                between — for SMBs, startups, and institutions across India and Europe. Clean
                architecture isn't an aesthetic here; it's the reason the systems keep running after
                launch day.
              </p>
            </FadeIn>

            {/* Signature keywords */}
            <FadeIn delay={0.35}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {["AI Systems", "Engineering", "Clean Architecture", "Simplicity"].map((w) => (
                  <span key={w} className="mono sheen-host" style={{
                    fontSize: "11px", padding: "8px 14px", borderRadius: "3px",
                    border: "1px solid var(--line)", color: "var(--gray-300)", letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}>
                    {w}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right — identity card */}
          <FadeIn delay={0.2}>
            <IdentityCard />
          </FadeIn>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
