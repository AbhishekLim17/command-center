"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import ParticleField from "./ParticleField";

const HEADLINE = "I build production AI systems. Not demos.";

const LOG_LINES = [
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
  "onboarding new tenant 'northwind-europe'...",
  "assigning rbac rules: group admin -> active.",
  "vercel edge function cache hit.",
  "warming edge locations: bom, cdg, muc...",
  "starting candidate parse job #4812...",
  "ocr completed on candidate_resume.pdf.",
  "nlp extractor output parsed successfully.",
  "lead gen: crawling directory target...",
  "auto-drafting outreach sequence...",
  "all systems operational.",
];

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);
  const logIndexRef = useRef(0);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Typewriter
  useEffect(() => {
    let i = 0;
    const start = setTimeout(() => {
      const iv = setInterval(() => {
        i++;
        setDisplayed(HEADLINE.slice(0, i));
        if (i >= HEADLINE.length) {
          clearInterval(iv);
          setTypingDone(true);
          setTimeout(() => setShowCursor(false), 2400);
        }
      }, 36);
      return () => clearInterval(iv);
    }, 900);
    return () => clearTimeout(start);
  }, []);

  // System logs
  useEffect(() => {
    setLogs(["[sys] systems online · ahmedabad, gujarat, india", "[sys] consulting pipeline: active"]);
    const iv = setInterval(() => {
      const ts = new Date().toISOString().slice(11, 19);
      setLogs((prev) => [...prev, `[${ts}] ${LOG_LINES[logIndexRef.current % LOG_LINES.length]}`].slice(-40));
      logIndexRef.current++;
    }, 1600);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const notIndex = displayed.indexOf("Not");
  const beforeNot = notIndex === -1 ? displayed : displayed.slice(0, notIndex);
  const fromNot = notIndex === -1 ? "" : displayed.slice(notIndex);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "800px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "var(--base)",
        overflow: "hidden",
      }}
    >
      {/* Drifting grid */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "-20px",
          backgroundImage:
            "linear-gradient(rgba(77,124,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(77,124,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          animation: "gridDrift 18s linear infinite",
          maskImage: "radial-gradient(ellipse at 50% 45%, #000 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, #000 30%, transparent 78%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* 3D particle field */}
      <ParticleField />

      {/* Radial vignette */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(7,8,16,0.85) 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Scan line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(77,124,255,0.35), transparent)",
          animation: "scanline 7s linear infinite",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Floating system-log holo panel (top-right) */}
      <div
        ref={logContainerRef}
        className="mono select-none hero-log"
        aria-hidden
        style={{
          position: "absolute",
          top: "108px",
          right: "40px",
          width: "300px",
          height: "220px",
          padding: "16px 18px",
          fontSize: "10px",
          lineHeight: "1.9",
          color: "var(--blue)",
          background: "linear-gradient(180deg, rgba(14,17,25,0.55), rgba(10,12,18,0.35))",
          border: "1px solid var(--line)",
          backdropFilter: "blur(6px)",
          opacity: 0.55,
          overflowY: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          pointerEvents: "none",
          zIndex: 3,
          boxShadow: "0 20px 60px -30px rgba(77,124,255,0.5)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "8px",
            left: "16px",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "var(--dim)",
          }}
        >
          ● LIVE · SYSTEM LOG
        </div>
        {logs.map((log, i) => (
          <div key={i} style={{ opacity: 0.35 + (i / logs.length) * 0.65 }}>{log}</div>
        ))}
      </div>

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 4, width: "100%" }}>
        {/* Eyebrow — HUD status chip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="holo-panel"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "40px",
            padding: "9px 16px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--blue)",
              boxShadow: "0 0 10px var(--blue)",
              animation: "pulse 2s infinite",
            }}
          />
          <span className="mono" style={{ fontSize: "11px", color: "var(--blue)", letterSpacing: "0.16em" }}>
            SYSTEMS ONLINE · AHMEDABAD, IN
          </span>
        </motion.div>

        {/* Typewriter headline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{ marginBottom: "32px" }}
        >
          <h1
            className="display"
            style={{
              fontSize: "clamp(44px, 6.2vw, 90px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              maxWidth: "1050px",
            }}
          >
            <span style={{ color: "var(--text)" }}>{beforeNot}</span>
            <span className="neon-text" style={{ animation: typingDone ? "flicker 4s infinite" : "none" }}>
              {fromNot}
            </span>
            {showCursor && (
              <span
                style={{
                  display: "inline-block",
                  width: "3px",
                  height: "0.82em",
                  background: "var(--blue)",
                  boxShadow: "0 0 10px var(--blue)",
                  marginLeft: "3px",
                  verticalAlign: "middle",
                  animation: typingDone ? "blink 0.75s step-end infinite" : "none",
                }}
              />
            )}
          </h1>
        </motion.div>

        {/* Mission statement */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.65 }}
          style={{
            fontSize: "clamp(16px, 1.6vw, 19px)",
            fontWeight: 300,
            color: "var(--muted)",
            lineHeight: 1.65,
            maxWidth: "460px",
            marginBottom: "48px",
          }}
        >
          Independent AI engineer bridging high-performance architecture
          with real-world deployments for startups and enterprises.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap", marginBottom: "68px" }}
        >
          <MagButton id="hero-missions-btn" href="#systems" label="View Missions" variant="filled" />
          <MagButton id="hero-contact-btn" href="mailto:abhishek.limbachiya.edu@gmail.com" label="Establish Contact" variant="outline" />
        </motion.div>

        {/* Footer bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          style={{
            borderTop: "1px solid var(--line)",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {["Next.js", "Firestore", "Supabase", "Groq", "Gemini", "Vercel"].map((t) => (
              <span key={t} className="mono" style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.06em" }}>
                {t}
              </span>
            ))}
          </div>
          <a
            href="#systems"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#systems")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mono"
            style={{
              fontSize: "11px",
              color: "var(--muted)",
              letterSpacing: "0.14em",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "color 0.2s, text-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--blue)";
              e.currentTarget.style.textShadow = "0 0 12px rgba(77,124,255,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--muted)";
              e.currentTarget.style.textShadow = "none";
            }}
          >
            MISSIONS ↓
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-log { display: none !important; }
        }
      `}</style>
    </section>
  );
}

function MagButton({
  id,
  href,
  label,
  variant,
}: {
  id: string;
  href: string;
  label: string;
  variant: "filled" | "outline";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  const isEmail = href.startsWith("mailto");

  return (
    <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} style={{ display: "inline-block" }}>
      <motion.a
        id={id}
        href={href}
        style={{ x: springX, y: springY, display: "inline-block" }}
        whileTap={{ scale: 0.95 }}
        onClick={
          !isEmail
            ? (e) => {
                e.preventDefault();
                document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
              }
            : undefined
        }
      >
        <span
          className="mono"
          style={{
            display: "inline-block",
            padding: "13px 28px",
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            textDecoration: "none",
            background: variant === "filled" ? "var(--blue)" : "transparent",
            color: variant === "filled" ? "var(--base)" : "var(--text)",
            border: variant === "outline" ? "1px solid var(--line)" : "none",
            boxShadow: variant === "filled" ? "0 0 24px -4px var(--blue-glow)" : "none",
            transition: "background 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            if (variant === "filled") {
              el.style.background = "var(--violet)";
              el.style.boxShadow = "0 0 32px 0 var(--violet-glow)";
            } else {
              el.style.borderColor = "var(--blue)";
              el.style.color = "var(--blue)";
              el.style.boxShadow = "0 0 24px -6px var(--blue-glow)";
            }
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            if (variant === "filled") {
              el.style.background = "var(--blue)";
              el.style.boxShadow = "0 0 24px -4px var(--blue-glow)";
            } else {
              el.style.borderColor = "var(--line)";
              el.style.color = "var(--text)";
              el.style.boxShadow = "none";
            }
          }}
        >
          {label}
        </span>
      </motion.a>
    </div>
  );
}
