"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

function SlideIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -60 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
      transition={{ duration: 0.85, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

const cases = [
  {
    id: "magnaflow",
    number: "01",
    name: "MagnaFlow",
    type: "SaaS Transformation",
    year: "2024 → Present",
    headline: "From internal tool to multi-tenant SaaS platform.",
    description:
      "MagnaFlow began as a project and task management tool built for Magnetar. The real challenge: redesigning the Firestore schema for multi-tenancy, implementing RBAC, and shipping a master admin dashboard. Single codebase — multiple isolated clients, onboarding flows, centralized management.",
    tags: ["React", "Firebase", "Firestore", "Vite", "RBAC", "GitHub Actions"],
    arc: ["Single-tenant tool", "Firestore redesign", "RBAC", "Multi-tenant SaaS"],
    highlight: "Single-tenant → productized SaaS",
  },
  {
    id: "haus-website",
    number: "02",
    name: "Haus of DADA — Website",
    type: "Web Development & SEO",
    year: "2025",
    headline: "Visual design meets technical SEO for a digital agency.",
    description:
      "Built the website for Haus of DADA — integrating visual assets directly from design files into production HTML. Full SEO audit: canonical tags, Open Graph meta, Vercel redirect configuration, and JSON-LD structured data schema. Every fix backed by data, not guesswork.",
    tags: ["HTML/CSS", "JavaScript", "SEO", "JSON-LD", "Vercel", "OG Meta"],
    arc: ["Asset integration", "Image-to-HTML", "SEO audit", "Production deploy"],
    highlight: "Image-to-HTML + full SEO audit",
  },
  {
    id: "haus-chatbot",
    number: "03",
    name: "Haus of DADA — AI Chatbot",
    type: "Production AI System",
    year: "2025",
    headline: "A RAG-powered AI assistant shipped as an embeddable widget.",
    description:
      "Production RAG-based AI assistant embedded across the Haus of DADA site. Multi-LLM fallback (Gemini → Groq → OpenRouter) for high availability. Secure APIs, conversation memory, prompt engineering, rate limiting, multilingual routing, and lead capture — with real production bugs solved under load.",
    tags: ["Python", "FastAPI", "Gemini", "Groq", "OpenRouter", "RAG"],
    arc: ["RAG architecture", "Multi-LLM fallback", "Embeddable widget", "Lead capture"],
    highlight: "Multi-LLM fallback · RAG · shipped",
  },
];

export default function FeaturedSystems() {
  const [active, setActive] = useState(0);
  const c = cases[active];

  return (
    <section id="systems" className="section" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <SlideIn>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "56px", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: "18px" }}>02 — Missions</p>
              <h2 className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                Production{" "}
                <span className="neon-text">work</span>
                <span style={{ color: "var(--blue)" }}>.</span>
              </h2>
            </div>
            <p className="mono" style={{ fontSize: "12px", color: "var(--dim)", letterSpacing: "0.06em", maxWidth: "240px", lineHeight: 1.7, textAlign: "right" }}>
              SELECT A MISSION →<br />
              <span style={{ color: "var(--gray-600)" }}>{String(active + 1).padStart(2, "0")} / 03 ACTIVE</span>
            </p>
          </div>
        </SlideIn>

        {/* Console: selector rail + detail panel */}
        <div className="mission-console" style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "20px", alignItems: "stretch" }}>
          {/* Selector rail */}
          <div className="mission-rail" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {cases.map((m, i) => {
              const on = i === active;
              return (
                <button
                  key={m.id}
                  id={`mission-tab-${m.id}`}
                  onClick={() => setActive(i)}
                  className="mission-tab"
                  style={{
                    textAlign: "left", cursor: "pointer", width: "100%",
                    padding: "20px 22px", borderRadius: "6px",
                    background: on ? "linear-gradient(135deg, rgba(77,124,255,0.12), rgba(154,107,255,0.06))" : "transparent",
                    border: `1px solid ${on ? "rgba(77,124,255,0.5)" : "var(--line)"}`,
                    boxShadow: on ? "0 0 0 1px rgba(77,124,255,0.12), 0 20px 50px -35px rgba(77,124,255,0.6)" : "none",
                    transition: "background 0.35s, border-color 0.35s, box-shadow 0.35s, transform 0.2s",
                    position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={(e) => { if (!on) (e.currentTarget as HTMLElement).style.borderColor = "rgba(120,140,200,0.35)"; }}
                  onMouseLeave={(e) => { if (!on) (e.currentTarget as HTMLElement).style.borderColor = "var(--line)"; }}
                >
                  {/* active side bar */}
                  <span aria-hidden style={{
                    position: "absolute", left: 0, top: "16%", bottom: "16%", width: "2px",
                    background: "linear-gradient(180deg, var(--blue), var(--violet))",
                    transform: on ? "scaleY(1)" : "scaleY(0)", transformOrigin: "center",
                    transition: "transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
                    boxShadow: "0 0 12px var(--blue-glow)",
                  }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <span className={`mono ${on ? "neon-text" : ""}`} style={{ fontSize: "12px", letterSpacing: "0.1em", color: on ? undefined : "var(--dim)" }}>
                      MISSION {m.number}
                    </span>
                    <span aria-hidden style={{
                      width: "6px", height: "6px", borderRadius: "50%",
                      background: on ? "var(--blue)" : "var(--gray-600)",
                      boxShadow: on ? "0 0 10px var(--blue)" : "none",
                      animation: on ? "pulse 2s infinite" : "none",
                    }} />
                  </div>
                  <p style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "-0.01em", color: on ? "var(--text)" : "var(--gray-300)", lineHeight: 1.25, transition: "color 0.3s" }}>
                    {m.name}
                  </p>
                  <p className="mono" style={{ fontSize: "10px", letterSpacing: "0.08em", color: "var(--gray-600)", marginTop: "6px", textTransform: "uppercase" }}>
                    {m.type}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="holo-panel hud-frame" style={{ padding: "48px", position: "relative", overflow: "hidden", minHeight: "440px" }}>
            {/* top scan bar */}
            <div aria-hidden style={{
              position: "absolute", top: -1, left: 0, right: 0, height: "2px",
              background: "linear-gradient(90deg, var(--blue), var(--violet), transparent)",
              boxShadow: "0 0 16px rgba(77,124,255,0.5)", zIndex: 2,
            }} />
            {/* ghost numeral */}
            <span className="display" aria-hidden style={{
              position: "absolute", top: "10px", right: "34px", fontSize: "170px", fontWeight: 800,
              lineHeight: 1, color: "var(--gray-800)", letterSpacing: "-0.05em", opacity: 0.7,
              pointerEvents: "none", userSelect: "none",
            }}>
              {c.number}
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ position: "relative", zIndex: 1 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "18px", flexWrap: "wrap" }}>
                  <span className="mono" style={{ fontSize: "11px", color: "var(--blue)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                    {c.type}
                  </span>
                  <span className="mono" style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em" }}>· {c.year}</span>
                </div>

                <h3 className="display" style={{ fontSize: "clamp(26px, 3.2vw, 40px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08, marginBottom: "22px" }}>
                  {c.name}
                </h3>

                <p style={{ fontSize: "clamp(16px, 1.7vw, 19px)", fontWeight: 400, color: "var(--gray-200)", marginBottom: "18px", lineHeight: 1.5, letterSpacing: "-0.01em", maxWidth: "640px" }}>
                  {c.headline}
                </p>
                <p style={{ fontSize: "14px", fontWeight: 300, color: "var(--muted)", lineHeight: 1.8, marginBottom: "34px", maxWidth: "680px" }}>
                  {c.description}
                </p>

                {/* Arc — sequential reveal */}
                <div style={{ display: "flex", gap: "0", marginBottom: "30px", flexWrap: "wrap" }}>
                  {c.arc.map((step, i) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.09, duration: 0.35 }}
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      <span className="mono" style={{ fontSize: "11px", color: "var(--gray-300)", letterSpacing: "0.04em" }}>{step}</span>
                      {i < c.arc.length - 1 && <span style={{ color: "var(--violet)", margin: "0 10px", fontSize: "11px" }}>→</span>}
                    </motion.div>
                  ))}
                </div>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {c.tags.map((tag) => (
                    <span key={tag} className="mono" style={{
                      fontSize: "11px", padding: "6px 12px", borderRadius: "3px",
                      background: "var(--gray-800)", color: "var(--gray-300)", letterSpacing: "0.04em",
                      transition: "background 0.2s, color 0.2s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(77,124,255,0.14)"; (e.currentTarget as HTMLElement).style.color = "var(--blue)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--gray-800)"; (e.currentTarget as HTMLElement).style.color = "var(--gray-300)"; }}
                    >{tag}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .mission-console { grid-template-columns: 1fr !important; }
          .mission-rail { flex-direction: row !important; overflow-x: auto; padding-bottom: 4px; }
          .mission-rail .mission-tab { min-width: 210px; }
        }
      `}</style>
    </section>
  );
}
