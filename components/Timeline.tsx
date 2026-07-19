"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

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
    year: "2026",
    label: "Present",
    title: "M.Sc. Artificial Intelligence",
    sub: "St. Xavier's College, Ahmedabad — 3rd Semester",
    type: "education",
  },
  {
    year: "2025",
    label: "2025",
    title: "Haus of DADA — AI Chatbot",
    sub: "Production RAG-based assistant with Multi-LLM fallback",
    type: "project",
  },
  {
    year: "2025",
    label: "2025",
    title: "Haus of DADA — Website",
    sub: "Full SEO audit, image-to-HTML, Vercel deployment",
    type: "project",
  },
  {
    year: "2024",
    label: "2024",
    title: "ThinkBridge — Founded",
    sub: "Independent AI & IT Consulting · India & Germany",
    type: "milestone",
  },
  {
    year: "2024",
    label: "2024",
    title: "MagnaFlow",
    sub: "Internal tool → multi-tenant SaaS transformation",
    type: "project",
  },
  {
    year: "2023",
    label: "2023",
    title: "B.Sc. Computer Applications & IT",
    sub: "Natubhai V. Patel College of Pure and Applied Sciences, Anand",
    type: "education",
  },
];

const typeColors: Record<string, string> = {
  education: "var(--gray-300)",
  project: "var(--orange)",
  milestone: "var(--white)",
};

const typeLabels: Record<string, string> = {
  education: "Education",
  project: "Project",
  milestone: "Milestone",
};

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="section"
      style={{ background: "var(--gray-900)", borderTop: "1px solid var(--gray-800)" }}
    >
      <div className="container">
        <FadeIn>
          <p
            className="mono"
            style={{
              fontSize: "11px",
              letterSpacing: "0.18em",
              color: "var(--orange)",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            06 — Operations
          </p>
          <h2
            className="display"
            style={{
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: "80px",
            }}
          >
            How it's been
            <br />
            <span style={{ color: "var(--gray-500)" }}>built</span>
            <span style={{ color: "var(--orange)" }}>.</span>
          </h2>
        </FadeIn>

        <div style={{ position: "relative", paddingLeft: "0" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "80px",
              top: 0,
              bottom: 0,
              width: "1px",
              background: "var(--gray-800)",
            }}
            className="timeline-line"
          />

          {events.map((ev, i) => (
            <TimelineRow key={`${ev.year}-${ev.title}`} ev={ev} index={i} />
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
  ev,
  index,
}: {
  ev: {
    year: string;
    label: string;
    title: string;
    sub: string;
    type: string;
  };
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "grid",
        gridTemplateColumns: "80px 40px 1fr",
        gap: "0 24px",
        alignItems: "flex-start",
        marginBottom: "40px",
        paddingBottom: "40px",
        borderBottom: index < 5 ? "1px solid var(--gray-800)" : "none",
      }}
      className="timeline-row"
    >
      {/* Year */}
      <div style={{ paddingTop: "2px" }}>
        <span
          className="mono"
          style={{
            fontSize: "12px",
            color: "var(--gray-500)",
            letterSpacing: "0.08em",
          }}
        >
          {ev.label}
        </span>
      </div>

      {/* Dot */}
      <div style={{ display: "flex", justifyContent: "center", paddingTop: "6px" }}>
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: typeColors[ev.type],
            flexShrink: 0,
          }}
        />
      </div>

      {/* Content */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <p
            style={{
              fontSize: "17px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--white)",
            }}
          >
            {ev.title}
          </p>
          <span
            className="mono"
            style={{
              fontSize: "9px",
              padding: "3px 8px",
              border: `1px solid ${typeColors[ev.type]}`,
              color: typeColors[ev.type],
              letterSpacing: "0.1em",
              opacity: 0.7,
            }}
          >
            {typeLabels[ev.type].toUpperCase()}
          </span>
        </div>
        <p style={{ fontSize: "13px", fontWeight: 300, color: "var(--gray-400)", lineHeight: 1.6 }}>
          {ev.sub}
        </p>
      </div>
    </motion.div>
  );
}
