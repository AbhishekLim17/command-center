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

const cases = [
  {
    id: "magnaflow",
    number: "01",
    name: "MagnaFlow",
    type: "SaaS Transformation",
    headline: "From internal tool to multi-tenant SaaS platform.",
    description:
      "MagnaFlow began as a project and task management tool built for Magnetar. The real challenge was transforming it — redesigning the Firestore schema for multi-tenancy, implementing role-based access control, building Cloud Functions for business logic, and shipping a master admin dashboard. The result: a single codebase that now powers multiple clients with full isolation, onboarding flows, and centralized management.",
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
      "Built the website for Haus of DADA, a digital agency — integrating visual assets directly from design files into production HTML. Beyond the build, executed a full SEO audit: canonical tags, Open Graph meta, Vercel redirect configuration, and JSON-LD structured data schema. Every fix was backed by data, not guesswork.",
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
      "Built and shipped a production RAG-based AI assistant for Haus of DADA — embedded across their site as a widget. Multi-LLM fallback architecture (Gemini → Groq → OpenRouter) ensures high availability. Features include secure APIs with conversation memory, prompt engineering for brand voice, rate limiting, multilingual routing, session storage, and lead capture. Solved real production bugs: language-switch history wipe, missing script injection across pages, Windows flag-emoji rendering, and Groq rate-limiting under load.",
    tags: ["Python", "FastAPI", "Gemini", "Groq", "OpenRouter", "Firebase", "RAG", "Prompt Engineering"],
    arc: ["RAG architecture", "Multi-LLM fallback", "Embeddable widget", "Multilingual + lead capture"],
    highlight: "Multi-LLM fallback · RAG · Production bugs solved",
  },
];

function CaseCard({ c, index }: { c: typeof cases[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      id={`case-${c.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? "var(--gray-500)" : "var(--gray-800)"}`,
        padding: "48px",
        position: "relative",
        transition: "border-color 0.3s ease",
        cursor: "default",
      }}
    >
      {/* Orange accent line */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: "absolute",
          top: -1,
          left: 0,
          right: 0,
          height: "2px",
          background: "var(--orange)",
          transformOrigin: "left",
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "32px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <p
            className="mono"
            style={{ fontSize: "11px", color: "var(--orange)", letterSpacing: "0.12em", marginBottom: "12px" }}
          >
            {c.number} — {c.type}
          </p>
          <h3
            className="display"
            style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {c.name}
          </h3>
        </div>
        <span
          style={{
            fontSize: "11px",
            padding: "6px 14px",
            border: "1px solid var(--gray-700)",
            color: "var(--gray-400)",
            letterSpacing: "0.06em",
            fontWeight: 300,
            whiteSpace: "nowrap",
            alignSelf: "flex-start",
          }}
        >
          {c.highlight}
        </span>
      </div>

      {/* Headline */}
      <p
        style={{
          fontSize: "20px",
          fontWeight: 400,
          color: "var(--gray-200)",
          letterSpacing: "-0.01em",
          lineHeight: 1.4,
          marginBottom: "20px",
        }}
      >
        {c.headline}
      </p>

      {/* Description */}
      <p
        style={{
          fontSize: "15px",
          fontWeight: 300,
          color: "var(--gray-400)",
          lineHeight: 1.8,
          marginBottom: "36px",
        }}
      >
        {c.description}
      </p>

      {/* Narrative arc */}
      <div style={{ marginBottom: "32px" }}>
        <p
          className="mono"
          style={{ fontSize: "10px", color: "var(--gray-600)", letterSpacing: "0.12em", marginBottom: "12px" }}
        >
          NARRATIVE ARC
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "0", flexWrap: "wrap" }}>
          {c.arc.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "12px",
                  color: i === c.arc.length - 1 ? "var(--white)" : "var(--gray-500)",
                  fontWeight: i === c.arc.length - 1 ? 500 : 300,
                }}
              >
                {step}
              </span>
              {i < c.arc.length - 1 && (
                <span style={{ margin: "0 10px", color: "var(--orange)", fontSize: "12px" }}>→</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {c.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: "11px",
              padding: "5px 12px",
              background: "var(--gray-800)",
              color: "var(--gray-300)",
              letterSpacing: "0.04em",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function FeaturedSystems() {
  return (
    <section
      id="systems"
      className="section"
      style={{ background: "var(--gray-900)", borderTop: "1px solid var(--gray-800)" }}
    >
      <div className="container">
        {/* Section label */}
        <FadeIn>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "64px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div>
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
                02 — Missions
              </p>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                }}
              >
                Production work
                <span style={{ color: "var(--orange)" }}>.</span>
              </h2>
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "var(--gray-500)",
                fontWeight: 300,
                maxWidth: "260px",
                lineHeight: 1.6,
                textAlign: "right",
              }}
            >
              Real systems. Real clients.
              <br />
              Real problems solved.
            </p>
          </div>
        </FadeIn>

        {/* Case cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {cases.map((c, i) => (
            <CaseCard key={c.id} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
