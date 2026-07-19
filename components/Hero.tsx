"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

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
  "onboarding new tenant 'thinkbridge-europe'...",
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const gridX = useSpring(useTransform(mouseX, [-1, 1], ["-12px", "12px"]), { stiffness: 80, damping: 20 });
  const gridY = useSpring(useTransform(mouseY, [-1, 1], ["-12px", "12px"]), { stiffness: 80, damping: 20 });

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
    setLogs(["[sys] systems online · ahmedabad, gujarat, india", "[sys] thinkbridge: consulting active"]);
    const iv = setInterval(() => {
      const ts = new Date().toISOString().slice(11, 19);
      setLogs((prev) => [...prev, `[${ts}] ${LOG_LINES[logIndexRef.current % LOG_LINES.length]}`].slice(-50));
      logIndexRef.current++;
    }, 1600);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Mouse parallax
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  const notIndex = displayed.indexOf("Not");
  const beforeNot = notIndex === -1 ? displayed : displayed.slice(0, notIndex);
  const fromNot = notIndex === -1 ? "" : displayed.slice(notIndex);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "800px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "var(--black)",
        overflow: "hidden",
      }}
    >
      {/* Parallax grid */}
      <motion.div
        aria-hidden
        style={{
          x: gridX,
          y: gridY,
          position: "absolute",
          inset: "-20px",
          backgroundImage:
            "linear-gradient(rgba(255,66,19,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,66,19,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Radial vignette */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 35%, rgba(10,10,10,0.9) 100%)",
          pointerEvents: "none",
          zIndex: 1,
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
          background: "linear-gradient(90deg, transparent, rgba(255,66,19,0.18), transparent)",
          animation: "scanline 6s linear infinite",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* System log background */}
      <div
        ref={logContainerRef}
        className="mono select-none"
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          padding: "80px 48px",
          fontSize: "11px",
          lineHeight: "1.9",
          color: "var(--orange)",
          opacity: 0.07,
          overflowY: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        {logs.map((log, i) => (
          <div key={i}>{log}</div>
        ))}
      </div>

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 3, width: "100%" }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "44px",
            padding: "8px 16px",
            border: "1px solid rgba(255,66,19,0.25)",
            background: "rgba(255,66,19,0.05)",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--orange)",
              boxShadow: "0 0 8px var(--orange)",
              animation: "pulse 2s infinite",
            }}
          />
          <span className="mono" style={{ fontSize: "11px", color: "var(--orange)", letterSpacing: "0.16em" }}>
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
              fontSize: "clamp(44px, 6vw, 86px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              maxWidth: "1050px",
            }}
          >
            <span style={{ color: "var(--white)" }}>{beforeNot}</span>
            <span style={{ color: "var(--orange)" }}>{fromNot}</span>
            {showCursor && (
              <span
                style={{
                  display: "inline-block",
                  width: "3px",
                  height: "0.82em",
                  background: "var(--orange)",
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
            marginBottom: "52px",
          }}
        >
          Founder of ThinkBridge. Bridging high-performance architecture
          with real-world deployments for startups and enterprises.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap", marginBottom: "72px" }}
        >
          <MagButton
            id="hero-missions-btn"
            href="#systems"
            label="View Missions"
            variant="filled"
          />
          <MagButton
            id="hero-contact-btn"
            href="mailto:abhishek.limbachiya.edu@gmail.com"
            label="Establish Contact"
            variant="outline"
          />
        </motion.div>

        {/* Footer bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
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
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {["Next.js", "Firestore", "Supabase", "Groq", "Gemini", "Vercel"].map((t) => (
              <span key={t} className="mono" style={{ fontSize: "11px", color: "var(--gray-500)", letterSpacing: "0.06em" }}>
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
              color: "var(--gray-400)",
              letterSpacing: "0.14em",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--orange)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--gray-400)")}
          >
            MISSIONS ↓
          </a>
        </motion.div>
      </div>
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
            background: variant === "filled" ? "var(--orange)" : "transparent",
            color: variant === "filled" ? "var(--black)" : "var(--white)",
            border: variant === "outline" ? "1px solid var(--gray-600)" : "none",
            transition: "background 0.2s, border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            if (variant === "filled") {
              (e.currentTarget as HTMLElement).style.background = "var(--white)";
            } else {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--orange)";
              (e.currentTarget as HTMLElement).style.color = "var(--orange)";
            }
          }}
          onMouseLeave={(e) => {
            if (variant === "filled") {
              (e.currentTarget as HTMLElement).style.background = "var(--orange)";
            } else {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--gray-600)";
              (e.currentTarget as HTMLElement).style.color = "var(--white)";
            }
          }}
        >
          {label}
        </span>
      </motion.a>
    </div>
  );
}
