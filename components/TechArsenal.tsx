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

const categories = [
  { tag: "LANG", label: "Languages & Frameworks", items: ["Python", "JavaScript", "Node.js", "React", "Next.js", "FastAPI"] },
  { tag: "AI", label: "AI / LLM", items: ["LLMs", "RAG", "Prompt Engineering", "Multi-LLM Fallback", "NLP", "OCR", "Gemini", "Groq", "OpenRouter"] },
  { tag: "DATA", label: "Data & Backend", items: ["Firebase", "Firestore", "Supabase", "PostgreSQL"] },
  { tag: "OPS", label: "Tools & Deployment", items: ["Vercel", "Git / GitHub", "GitHub Actions", "Vite", "Streamlit", "Microsoft 365"] },
];

function MarqueeItem({ label, i }: { label: string; i: number }) {
  const color = i % 2 === 0 ? "var(--blue)" : "var(--violet)";
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "20px", padding: "0 24px", flexShrink: 0 }}>
      <span className="mono" style={{ fontSize: "13px", color: "var(--gray-300)", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
        {label}
      </span>
      <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}`, opacity: 0.8, flexShrink: 0 }} />
    </div>
  );
}

const edgeFade = {
  maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
  WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
} as const;

function CategoryCard({ cat, index }: { cat: typeof categories[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="holo-panel"
      style={{ padding: "26px", height: "100%" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
        <span className="mono neon-text" style={{ fontSize: "12px", letterSpacing: "0.14em" }}>{cat.tag}</span>
        <span className="mono" style={{ fontSize: "10px", letterSpacing: "0.08em", color: "var(--dim)", textTransform: "uppercase" }}>
          {cat.label}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {cat.items.map((it) => (
          <span key={it} className="mono" style={{
            fontSize: "11px", padding: "5px 11px", borderRadius: "3px",
            border: `1px solid ${hovered ? "rgba(77,124,255,0.35)" : "var(--line)"}`,
            color: hovered ? "var(--gray-200)" : "var(--gray-400)",
            letterSpacing: "0.03em", transition: "border-color 0.3s, color 0.3s",
          }}>
            {it}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function TechArsenal() {
  return (
    <section id="stack" className="section" style={{ borderTop: "1px solid var(--line)", overflow: "hidden" }}>
      <div className="container">
        <FadeIn>
          <p className="eyebrow" style={{ marginBottom: "16px" }}>04 — Systems</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "64px", flexWrap: "wrap", gap: "16px" }}>
            <h2 className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              The real{" "}
              <span className="neon-text">stack</span>
              <span style={{ color: "var(--blue)" }}>.</span>
            </h2>
            <p style={{ fontSize: "14px", color: "var(--dim)", maxWidth: "260px", lineHeight: 1.6, textAlign: "right", fontWeight: 300 }}>
              Every tool here is running in production somewhere — nothing aspirational.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Marquee Row 1 */}
      <FadeIn delay={0.1}>
        <div style={{ display: "flex", overflow: "hidden", padding: "20px 0", borderTop: "1px solid var(--line-soft)", borderBottom: "1px solid var(--line-soft)", marginBottom: "2px", ...edgeFade }}>
          <div className="marquee-track">
            {ROW1.map((item, i) => <MarqueeItem key={`r1-${i}`} label={item} i={i} />)}
          </div>
        </div>
      </FadeIn>

      {/* Marquee Row 2 */}
      <FadeIn delay={0.15}>
        <div style={{ display: "flex", overflow: "hidden", padding: "20px 0", borderBottom: "1px solid var(--line-soft)", ...edgeFade }}>
          <div className="marquee-track-reverse">
            {ROW2.map((item, i) => <MarqueeItem key={`r2-${i}`} label={item} i={i + 1} />)}
          </div>
        </div>
      </FadeIn>

      {/* Category cards */}
      <div className="container">
        <div className="stack-grid" style={{ paddingTop: "56px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {categories.map((cat, i) => (
            <CategoryCard key={cat.tag} cat={cat} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .stack-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 560px) { .stack-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
