"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const LOG_TEMPLATES = [
  "connecting to firestore...",
  "connection established.",
  "fetching active session tokens...",
  "session handshake complete.",
  "routing llm fallback query...",
  "groq api responding in 118ms.",
  "gemini system healthy.",
  "initiating rag pipeline for haus of dada...",
  "embedding context vector similarity > 0.89.",
  "magnaflow: active tenant count = 12.",
  "magnaflow: checking tenant database constraints...",
  "onboarding new tenant 'thinkbridge-europe'...",
  "assigning rbac rules: group admin -> active.",
  "vercel edge function cache hit.",
  "warming edge locations: bom, cdg, muc...",
  "starting candidate parse job #4812...",
  "ocr completed on candidate_resume.pdf.",
  "nlp extractor output parsed successfully.",
  "lead gen: crawling directory target...",
  "auto-drafting outreach sequence via fallback routing...",
  "all systems operational."
];

export default function Hero() {
  const [logs, setLogs] = useState<string[]>([]);
  const logIndexRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Background System Log Effect
  useEffect(() => {
    // Start with a few initial lines
    setLogs([
      `[sys] system initialization sequence alpha v1.0.4`,
      `[sys] systems online · ahmedabad, gujarat, india`,
      `[sys] check connection status: ok`
    ]);

    const interval = setInterval(() => {
      const nextTemplate = LOG_TEMPLATES[logIndexRef.current % LOG_TEMPLATES.length];
      logIndexRef.current += 1;
      
      const timestamp = new Date().toISOString().slice(11, 19);
      const logLine = `[${timestamp}] ${nextTemplate}`;

      setLogs((prev) => {
        const updated = [...prev, logLine];
        // Keep last 40 logs to prevent DOM overload
        return updated.slice(-40);
      });
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "750px",
        display: "flex",
        alignItems: "center",
        background: "var(--black)",
        overflow: "hidden",
      }}
    >
      {/* Background System Logs */}
      <div
        ref={containerRef}
        className="mono select-none pointer-events-none"
        style={{
          position: "absolute",
          inset: 0,
          padding: "40px",
          paddingTop: "120px",
          fontSize: "12px",
          lineHeight: "1.8",
          color: "var(--orange)",
          opacity: 0.04,
          overflowY: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          whiteSpace: "pre-wrap",
        }}
      >
        {logs.map((log, idx) => (
          <div key={idx}>{log}</div>
        ))}
      </div>

      {/* Main Content */}
      <div className="container" style={{ position: "relative", zIndex: 2, width: "100%" }}>
        {/* Eyebrow Line */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "32px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--orange)",
              display: "inline-block",
              animation: "pulse 2s infinite",
            }}
          />
          <span
            className="mono"
            style={{
              fontSize: "11px",
              color: "var(--muted)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            SYSTEMS ONLINE · AHMEDABAD, IN
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="display"
          style={{
            fontSize: "clamp(48px, 6.8vw, 92px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            color: "var(--white)",
            marginBottom: "28px",
            maxWidth: "920px",
          }}
        >
          I build production AI systems.
          <br />
          Not <span style={{ color: "var(--orange)" }}>demos.</span>
        </motion.h1>

        {/* One-Line Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ maxWidth: "480px", marginBottom: "48px" }}
        >
          <p
            style={{
              fontSize: "clamp(16px, 1.8vw, 18px)",
              fontWeight: 300,
              color: "var(--muted)",
              lineHeight: 1.6,
              letterSpacing: "-0.01em",
            }}
          >
            Founder of ThinkBridge. Bridging high-performance architecture with real-world deployments for startups and enterprises.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
            flexWrap: "wrap",
            marginBottom: "80px"
          }}
        >
          <a
            id="hero-view-work-btn"
            href="#systems"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#systems")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mono"
            style={{
              padding: "14px 28px",
              background: "var(--orange)",
              color: "var(--black)",
              fontSize: "12px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background 0.2s ease, transform 0.2s ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--white)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--orange)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Missions
          </a>
          <a
            id="hero-contact-btn"
            href="mailto:abhishek.limbachiya.edu@gmail.com"
            className="mono"
            style={{
              padding: "13px 28px",
              border: "1px solid var(--gray-700)",
              color: "var(--white)",
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "border-color 0.2s ease, background 0.2s ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--orange)";
              e.currentTarget.style.background = "rgba(255, 66, 19, 0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--gray-700)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Establish Contact
          </a>
        </motion.div>

        {/* Footer Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          style={{
            borderTop: "1px solid var(--gray-800)",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          {/* Tech tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {["Next.js", "Firestore", "Supabase", "Groq", "Gemini", "Vercel"].map((tech) => (
              <span
                key={tech}
                className="mono"
                style={{
                  fontSize: "11px",
                  color: "var(--gray-500)",
                  letterSpacing: "0.06em",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Scroll Cue */}
          <a
            href="#systems"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#systems")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mono"
            style={{
              fontSize: "11px",
              color: "var(--gray-400)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--orange)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--gray-400)")}
          >
            MISSIONS ↓
          </a>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </section>
  );
}
