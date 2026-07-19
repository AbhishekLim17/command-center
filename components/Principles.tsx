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

const principles = [
  {
    number: "I",
    title: "Systems over scripts.",
    body: "Every solution should be designed to grow. A working hack is a liability. A well-designed system is an asset. I build the asset.",
  },
  {
    number: "II",
    title: "Simplicity is the hardest thing to build.",
    body: "Complexity is easy — anyone can add more. The real work is making something powerful feel effortless. If it requires an explanation, it's not done yet.",
  },
  {
    number: "III",
    title: "Production is the only benchmark.",
    body: "I don't optimize for demos. I optimize for the moment a real user hits a real system under real conditions. That's when the architecture either holds or doesn't.",
  },
  {
    number: "IV",
    title: "Clean architecture is a business decision.",
    body: "Technical debt is financial debt. Every shortcut now costs twice later. I choose the approach that lets the client's business move faster six months from now.",
  },
  {
    number: "V",
    title: "Understand the problem before the solution.",
    body: "The most expensive mistakes happen when engineers build the wrong thing with perfect execution. I spend time understanding before I write a single line.",
  },
];

export default function Principles() {
  return (
    <section
      id="principles"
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
            04 — Principles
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
            How I think about
            <br />
            <span style={{ color: "var(--gray-500)" }}>building things</span>
            <span style={{ color: "var(--orange)" }}>.</span>
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {principles.map((p, i) => (
            <PrincipleRow key={p.number} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PrincipleRow({
  p,
  index,
}: {
  p: { number: string; title: string; body: string };
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "grid",
        gridTemplateColumns: "80px 1fr 1fr",
        gap: "40px",
        padding: "40px 0",
        borderBottom: "1px solid var(--gray-800)",
        alignItems: "start",
      }}
      className="principle-row"
    >
      <style>{`
        @media (max-width: 768px) {
          .principle-row {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
      {/* Roman numeral */}
      <div>
        <span
          className="mono"
          style={{
            fontSize: "13px",
            color: "var(--orange)",
            letterSpacing: "0.06em",
            fontWeight: 300,
          }}
        >
          {p.number}
        </span>
      </div>

      {/* Title */}
      <div>
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 22px)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            color: "var(--white)",
          }}
        >
          {p.title}
        </p>
      </div>

      {/* Body */}
      <div>
        <p
          style={{
            fontSize: "15px",
            fontWeight: 300,
            color: "var(--gray-400)",
            lineHeight: 1.75,
            letterSpacing: "-0.005em",
          }}
        >
          {p.body}
        </p>
      </div>
    </motion.div>
  );
}
