"use client";

import { useRef, useState } from "react";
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

const principles = [
  {
    number: "01",
    title: "Systems over scripts.",
    body: "Every solution should be designed to grow. A working hack is a liability. A well-designed system is an asset. I build the asset.",
  },
  {
    number: "02",
    title: "Simplicity is the hardest thing to build.",
    body: "Complexity is easy — anyone can add more. The real work is making something powerful feel effortless. If it needs an explanation, it isn't done yet.",
  },
  {
    number: "03",
    title: "Production is the only benchmark.",
    body: "I don't optimize for demos. I optimize for the moment a real user hits a real system under real conditions. That's when the architecture either holds or it doesn't.",
  },
  {
    number: "04",
    title: "Clean architecture is a business decision.",
    body: "Technical debt is financial debt. Every shortcut now costs twice later. I choose the approach that lets the client's business move faster six months from now.",
  },
  {
    number: "05",
    title: "Understand the problem before the solution.",
    body: "The most expensive mistakes happen when engineers build the wrong thing with perfect execution. I spend time understanding before I write a single line.",
  },
];

export default function Principles() {
  return (
    <section id="principles" className="section" style={{ borderTop: "1px solid var(--line)" }}>
      {/* faint corner glow */}
      <div aria-hidden style={{
        position: "absolute", top: "10%", right: "-10%", width: "45vw", height: "45vw",
        background: "radial-gradient(circle, var(--violet-glow), transparent 70%)",
        opacity: 0.5, pointerEvents: "none", filter: "blur(20px)",
      }} />

      <div className="container" style={{ position: "relative" }}>
        <FadeIn>
          <p className="eyebrow" style={{ marginBottom: "16px" }}>03 — Doctrine</p>
          <h2 className="display" style={{
            fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em",
            lineHeight: 1.1, marginBottom: "72px",
          }}>
            How I think about{" "}
            <span className="neon-text">building things</span>
            <span style={{ color: "var(--blue)" }}>.</span>
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {principles.map((p, i) => (
            <PrincipleRow key={p.number} p={p} index={i} last={i === principles.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PrincipleRow({
  p, index, last,
}: {
  p: { number: string; title: string; body: string };
  index: number;
  last: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "grid", gridTemplateColumns: "110px 1fr 1.1fr", gap: "40px",
        padding: "34px 24px 34px 0",
        borderBottom: last ? "none" : "1px solid var(--line-soft)",
        alignItems: "center",
        transition: "background 0.4s ease",
        background: hovered ? "linear-gradient(90deg, rgba(77,124,255,0.06), transparent 70%)" : "transparent",
      }}
      className="principle-row"
    >
      <style>{`
        @media (max-width: 768px) {
          .principle-row { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>

      {/* Left growing indicator */}
      <div aria-hidden style={{
        position: "absolute", left: 0, top: "18%", bottom: "18%", width: "2px",
        background: "linear-gradient(180deg, var(--blue), var(--violet))",
        transform: hovered ? "scaleY(1)" : "scaleY(0)", transformOrigin: "center",
        transition: "transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)",
        boxShadow: "0 0 12px var(--blue-glow)",
      }} />

      {/* Number */}
      <div style={{ paddingLeft: "22px" }}>
        <span
          className={`mono ${hovered ? "neon-text" : ""}`}
          style={{
            fontSize: "clamp(30px, 3.4vw, 46px)", letterSpacing: "-0.02em", fontWeight: 300,
            color: hovered ? undefined : "var(--gray-600)",
            transition: "color 0.35s ease", display: "inline-block",
          }}
        >
          {p.number}
        </span>
      </div>

      {/* Title */}
      <p style={{
        fontSize: "clamp(17px, 2vw, 24px)", fontWeight: 600, letterSpacing: "-0.02em",
        lineHeight: 1.25, color: hovered ? "var(--text)" : "var(--gray-200)", transition: "color 0.35s",
      }}>
        {p.title}
      </p>

      {/* Body */}
      <p style={{
        fontSize: "15px", fontWeight: 300, color: hovered ? "var(--muted)" : "var(--gray-400)",
        lineHeight: 1.75, letterSpacing: "-0.005em", transition: "color 0.35s",
      }}>
        {p.body}
      </p>
    </motion.div>
  );
}
