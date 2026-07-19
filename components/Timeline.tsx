"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

const events = [
  {
    label: "Present",
    title: "MagnaFlow → Multi-tenant SaaS",
    sub: "Productizing internal tooling into an isolated, multi-client AI platform.",
    type: "milestone",
    active: true,
  },
  {
    label: "2025",
    title: "Haus of DADA — Website",
    sub: "Full technical SEO audit, image-to-HTML build, Vercel deployment.",
    type: "project",
  },
  {
    label: "2025",
    title: "Haus of DADA — AI Chatbot",
    sub: "Production RAG assistant with multi-LLM fallback, shipped as an embeddable widget.",
    type: "project",
  },
  {
    label: "2024",
    title: "Independent Practice — Launched",
    sub: "Independent AI & IT consulting · India & Europe (Germany).",
    type: "milestone",
  },
  {
    label: "2024",
    title: "MagnaFlow — Origin",
    sub: "Internal project & task-management tool built for Magnetar.",
    type: "project",
  },
];

const typeColors: Record<string, string> = {
  project: "var(--blue)",
  milestone: "var(--violet)",
};

const typeLabels: Record<string, string> = {
  project: "Project",
  milestone: "Milestone",
};

export default function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 70%", "end 70%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="timeline" className="section" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <FadeIn>
          <p className="eyebrow" style={{ marginBottom: "16px" }}>05 — Trajectory</p>
          <h2 className="display" style={{
            fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em",
            lineHeight: 1.1, marginBottom: "80px",
          }}>
            How it&apos;s been{" "}
            <span className="neon-text">built</span>
            <span style={{ color: "var(--blue)" }}>.</span>
          </h2>
        </FadeIn>

        <div ref={trackRef} style={{ position: "relative" }}>
          {/* Base rail */}
          <div className="timeline-line" style={{
            position: "absolute", left: "90px", top: "6px", bottom: "6px", width: "1px",
            background: "var(--line)",
          }} />
          {/* Progress fill */}
          <motion.div className="timeline-line" style={{
            position: "absolute", left: "90px", top: "6px", bottom: "6px", width: "1px",
            transformOrigin: "top", scaleY: lineScale,
            background: "linear-gradient(180deg, var(--blue), var(--violet))",
            boxShadow: "0 0 14px rgba(77,124,255,0.6)",
          }} />

          {events.map((ev, i) => (
            <TimelineRow key={ev.title} ev={ev} index={i} last={i === events.length - 1} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-line { display: none; }
        }
      `}</style>
    </section>
  );
}

function TimelineRow({
  ev, index, last,
}: {
  ev: { label: string; title: string; sub: string; type: string; active?: boolean };
  index: number;
  last: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const color = typeColors[ev.type];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "grid", gridTemplateColumns: "90px 40px 1fr", gap: "0 24px",
        alignItems: "flex-start", marginBottom: last ? 0 : "36px",
        paddingBottom: last ? 0 : "36px",
        borderBottom: last ? "none" : "1px solid var(--line-soft)",
      }}
      className="timeline-row"
    >
      {/* Year */}
      <div style={{ paddingTop: "2px", textAlign: "right", paddingRight: "6px" }}>
        <span className="mono" style={{
          fontSize: "12px", letterSpacing: "0.08em",
          color: ev.active ? "var(--blue)" : "var(--dim)",
        }}>
          {ev.label}
        </span>
      </div>

      {/* Node */}
      <div style={{ display: "flex", justifyContent: "center", paddingTop: "4px" }}>
        <span style={{ position: "relative", width: "12px", height: "12px" }}>
          {ev.active && (
            <span aria-hidden style={{
              position: "absolute", inset: "-5px", borderRadius: "50%",
              border: `1px solid ${color}`, opacity: 0.5, animation: "pulse 2s infinite",
            }} />
          )}
          <span style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background: color, boxShadow: `0 0 14px ${color}`,
          }} />
        </span>
      </div>

      {/* Content */}
      <div className="sheen-host" style={{ borderRadius: "4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
          <p style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--text)" }}>
            {ev.title}
          </p>
          <span className="mono" style={{
            fontSize: "9px", padding: "3px 9px", borderRadius: "3px",
            border: `1px solid ${color}`, color, letterSpacing: "0.12em", opacity: 0.85,
          }}>
            {(ev.active ? "ACTIVE" : typeLabels[ev.type]).toUpperCase()}
          </span>
        </div>
        <p style={{ fontSize: "14px", fontWeight: 300, color: "var(--muted)", lineHeight: 1.65, maxWidth: "620px" }}>
          {ev.sub}
        </p>
      </div>
    </motion.div>
  );
}
