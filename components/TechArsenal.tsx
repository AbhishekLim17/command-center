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

const ROW1 = [
  "Python", "JavaScript", "Node.js", "React", "Next.js", "FastAPI",
  "LLMs", "RAG", "Prompt Engineering", "Multi-LLM Fallback", "NLP", "OCR",
  "Python", "JavaScript", "Node.js", "React", "Next.js", "FastAPI",
  "LLMs", "RAG", "Prompt Engineering", "Multi-LLM Fallback", "NLP", "OCR",
];

const ROW2 = [
  "Firebase", "Firestore", "Supabase", "PostgreSQL",
  "Vercel", "Git / GitHub", "GitHub Actions", "Vite", "Streamlit",
  "Gemini", "Groq API", "OpenRouter", "Microsoft 365",
  "Firebase", "Firestore", "Supabase", "PostgreSQL",
  "Vercel", "Git / GitHub", "GitHub Actions", "Vite", "Streamlit",
  "Gemini", "Groq API", "OpenRouter", "Microsoft 365",
];

function MarqueeItem({ label }: { label: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "20px",
        padding: "0 24px",
        flexShrink: 0,
      }}
    >
      <span className="mono" style={{ fontSize: "13px", color: "var(--gray-300)", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
        {label}
      </span>
      <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--orange)", opacity: 0.5, flexShrink: 0 }} />
    </div>
  );
}

export default function TechArsenal() {
  return (
    <section
      id="stack"
      className="section"
      style={{ background: "var(--black)", borderTop: "1px solid var(--line)", overflow: "hidden" }}
    >
      <div className="container">
        <FadeIn>
          <p className="mono" style={{ fontSize: "11px", letterSpacing: "0.18em", color: "var(--orange)", textTransform: "uppercase", marginBottom: "16px" }}>
            05 — Systems
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "80px", flexWrap: "wrap", gap: "16px" }}>
            <h2 className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              The real stack<span style={{ color: "var(--orange)" }}>.</span>
            </h2>
            <p className="mono" style={{ fontSize: "12px", color: "var(--gray-500)", fontStyle: "italic", maxWidth: "240px", lineHeight: 1.6, textAlign: "right" }}>
              No percentage bars.<br />No invented expertise.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Marquee Row 1 — left */}
      <FadeIn delay={0.1}>
        <div
          style={{
            display: "flex",
            overflow: "hidden",
            padding: "20px 0",
            borderTop: "1px solid var(--gray-800)",
            borderBottom: "1px solid var(--gray-800)",
            marginBottom: "2px",
          }}
        >
          <div className="marquee-track">
            {ROW1.map((item, i) => (
              <MarqueeItem key={`r1-${i}`} label={item} />
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Marquee Row 2 — right */}
      <FadeIn delay={0.15}>
        <div
          style={{
            display: "flex",
            overflow: "hidden",
            padding: "20px 0",
            borderBottom: "1px solid var(--gray-800)",
          }}
        >
          <div className="marquee-track-reverse">
            {ROW2.map((item, i) => (
              <MarqueeItem key={`r2-${i}`} label={item} />
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Caption */}
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          style={{ paddingTop: "48px", display: "flex", gap: "40px", flexWrap: "wrap" }}
        >
          {[
            { label: "Languages & Frameworks", count: "6" },
            { label: "AI / LLM Tools", count: "9" },
            { label: "Databases & Backend", count: "4" },
            { label: "Tools & Deployment", count: "6" },
          ].map((cat) => (
            <div key={cat.label}>
              <p className="display" style={{ fontSize: "32px", fontWeight: 700, color: "var(--white)", letterSpacing: "-0.04em" }}>
                {cat.count}
              </p>
              <p className="mono" style={{ fontSize: "10px", color: "var(--gray-500)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "4px" }}>
                {cat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
