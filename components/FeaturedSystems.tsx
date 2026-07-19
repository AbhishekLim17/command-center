"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

function SlideIn({
  children,
  delay = 0,
  from = "left",
}: {
  children: React.ReactNode;
  delay?: number;
  from?: "left" | "right" | "bottom";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const x = from === "left" ? -60 : from === "right" ? 60 : 0;
  const y = from === "bottom" ? 50 : 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x, y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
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
    headline: "From internal tool to multi-tenant SaaS platform.",
    description:
      "MagnaFlow began as a project and task management tool built for Magnetar. The real challenge: redesigning the Firestore schema for multi-tenancy, implementing RBAC, building Cloud Functions, and shipping a master admin dashboard. Single codebase — multiple isolated clients, onboarding flows, centralized management.",
    tags: ["React", "Firebase", "Firestore", "Vite", "RBAC", "Cloud Functions", "GitHub Actions"],
    arc: ["Single-tenant internal tool", "Firestore schema redesign", "RBAC implementation", "Multi-tenant SaaS"],
    highlight: "Single-tenant → productized SaaS",
  },
  {
    id: "haus-website",
    number: "02",
    name: "Haus of DADA — Website",
    type: "Web Development & SEO",
    headline: "Visual design meets technical SEO for a digital agency.",
    description:
      "Built the website for Haus of DADA — integrating visual assets directly from design files into production HTML. Full SEO audit: canonical tags, Open Graph meta, Vercel redirect configuration, and JSON-LD structured data schema. Every fix backed by data, not guesswork.",
    tags: ["HTML/CSS", "JavaScript", "SEO", "JSON-LD", "Vercel", "OG Meta", "Canonical Tags"],
    arc: ["Visual asset integration", "Image-to-HTML build", "SEO audit", "Production deployment"],
    highlight: "Image-to-HTML + full SEO audit",
  },
  {
    id: "haus-chatbot",
    number: "03",
    name: "Haus of DADA — AI Chatbot",
    type: "Production AI System",
    headline: "A RAG-powered AI assistant shipped as an embeddable widget.",
    description:
      "Production RAG-based AI assistant embedded across the Haus of DADA site. Multi-LLM fallback (Gemini → Groq → OpenRouter) for high availability. Secure APIs, conversation memory, prompt engineering, rate limiting, multilingual routing, session storage, and lead capture. Solved production bugs: language-switch history wipe, missing script injection, Windows flag-emoji rendering, Groq rate-limiting under load.",
    tags: ["Python", "FastAPI", "Gemini", "Groq", "OpenRouter", "Firebase", "RAG", "Prompt Engineering"],
    arc: ["RAG architecture", "Multi-LLM fallback", "Embeddable widget", "Multilingual + lead capture"],
    highlight: "Multi-LLM fallback · RAG · Production bugs solved",
  },
];

function CaseCard({ c, index }: { c: typeof cases[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.04);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.04);
  };
  const handleLeave = () => { x.set(0); y.set(0); setHovered(false); };

  const from = index % 2 === 0 ? "left" : "right";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: from === "left" ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        id={`case-${c.id}`}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        onMouseEnter={() => setHovered(true)}
        style={{
          x: springX,
          y: springY,
          border: "1px solid var(--gray-800)",
          padding: "52px",
          position: "relative",
          overflow: "hidden",
          transition: "border-color 0.3s ease",
          borderColor: hovered ? "var(--gray-600)" : "var(--gray-800)",
        }}
      >
        {/* Orange top bar — slides in from left on hover */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position: "absolute",
            top: -1,
            left: 0,
            right: 0,
            height: "2px",
            background: "var(--orange)",
            transformOrigin: "left",
            boxShadow: hovered ? "0 0 16px rgba(255,66,19,0.4)" : "none",
            transition: "box-shadow 0.3s",
          }}
        />

        {/* Orange glow on hover — ambient corner */}
        <div
          style={{
            position: "absolute",
            top: -60,
            left: -60,
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(255,66,19,0.06), transparent 70%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.4s ease",
            pointerEvents: "none",
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <p className="mono" style={{ fontSize: "11px", color: "var(--orange)", letterSpacing: "0.12em", marginBottom: "14px" }}>
              {c.number} — {c.type}
            </p>
            <h3 className="display" style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              {c.name}
            </h3>
          </div>
          <span
            style={{
              fontSize: "11px",
              padding: "6px 14px",
              border: "1px solid var(--gray-700)",
              color: hovered ? "var(--orange)" : "var(--gray-400)",
              letterSpacing: "0.05em",
              fontWeight: 300,
              whiteSpace: "nowrap",
              alignSelf: "flex-start",
              transition: "color 0.3s, border-color 0.3s",
              borderColor: hovered ? "rgba(255,66,19,0.3)" : "var(--gray-700)",
            }}
          >
            {c.highlight}
          </span>
        </div>

        {/* Headline */}
        <p style={{ fontSize: "clamp(15px, 1.6vw, 18px)", fontWeight: 400, color: "var(--gray-200)", marginBottom: "20px", lineHeight: 1.5, letterSpacing: "-0.01em" }}>
          {c.headline}
        </p>

        {/* Description */}
        <p style={{ fontSize: "14px", fontWeight: 300, color: "var(--gray-400)", lineHeight: 1.8, marginBottom: "36px", maxWidth: "680px" }}>
          {c.description}
        </p>

        {/* Arc */}
        <div style={{ display: "flex", gap: "0", marginBottom: "28px", flexWrap: "wrap" }}>
          {c.arc.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: "11px", color: "var(--gray-500)", letterSpacing: "0.04em" }}>
                {step}
              </span>
              {i < c.arc.length - 1 && (
                <span style={{ color: "var(--orange)", margin: "0 10px", fontSize: "11px" }}>→</span>
              )}
            </div>
          ))}
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {c.tags.map((tag) => (
            <span
              key={tag}
              className="mono"
              style={{
                fontSize: "11px",
                padding: "5px 12px",
                background: "var(--gray-800)",
                color: "var(--gray-300)",
                letterSpacing: "0.04em",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,66,19,0.1)";
                (e.currentTarget as HTMLElement).style.color = "var(--orange)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--gray-800)";
                (e.currentTarget as HTMLElement).style.color = "var(--gray-300)";
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FeaturedSystems() {
  return (
    <section
      id="systems"
      className="section"
      style={{ background: "var(--gray-900)", borderTop: "1px solid var(--line)" }}
    >
      <div className="container">
        {/* Header */}
        <SlideIn>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "72px", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <p className="mono" style={{ fontSize: "11px", letterSpacing: "0.18em", color: "var(--orange)", textTransform: "uppercase", marginBottom: "16px" }}>
                02 — Missions
              </p>
              <h2 className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                Production work<span style={{ color: "var(--orange)" }}>.</span>
              </h2>
            </div>
            <p style={{ fontSize: "14px", color: "var(--gray-500)", fontWeight: 300, maxWidth: "240px", lineHeight: 1.6, textAlign: "right" }}>
              Real systems. Real clients.<br />Real problems solved.
            </p>
          </div>
        </SlideIn>

        {/* Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {cases.map((c, i) => (
            <CaseCard key={c.id} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
