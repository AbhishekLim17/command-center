"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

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

const GithubIcon = (
  <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.21.7.82.58C20.56 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
);
const MailIcon = (
  <path d="M2 4h20c.55 0 1 .45 1 1v14c0 .55-.45 1-1 1H2c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1zm10 7.1L3.3 6H20.7L12 11.1zM3 7.5V18h18V7.5l-9 5.2-9-5.2z" />
);
const LinkedInIcon = (
  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
);

const channels = [
  { id: "contact-github", tag: "01 / GITHUB", label: "GitHub", handle: "AbhishekLim17", href: "https://github.com/AbhishekLim17", desc: "Code, repos, open-source", icon: GithubIcon },
  { id: "contact-email", tag: "02 / EMAIL", label: "Email", handle: "abhishek.limbachiya.edu", href: "mailto:abhishek.limbachiya.edu@gmail.com", desc: "For project inquiries", icon: MailIcon },
  { id: "contact-linkedin", tag: "03 / LINKEDIN", label: "LinkedIn", handle: "abhishek-limbachiya", href: "https://linkedin.com/in/abhishek-limbachiya", desc: "Professional profile", icon: LinkedInIcon },
];

function ChannelCard({ ch, index }: { ch: typeof channels[0]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const inViewRef = useRef(null);
  const inView = useInView(inViewRef, { once: true, margin: "-40px" });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 16 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 16 });

  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); setHovered(false); };

  const isExternal = ch.href.startsWith("http");

  return (
    <div ref={inViewRef}>
      <motion.a
        ref={ref}
        id={ch.id}
        href={ch.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onMouseMove={move}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={reset}
        initial={{ opacity: 0, y: 26 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="holo-panel hud-frame sheen-host"
        style={{
          rotateX: rotX, rotateY: rotY, transformPerspective: 900, transformStyle: "preserve-3d",
          display: "block", padding: "30px", textDecoration: "none", minHeight: "200px", position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "34px", transform: "translateZ(24px)" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "46px", height: "46px", borderRadius: "8px",
            border: `1px solid ${hovered ? "rgba(77,124,255,0.5)" : "var(--line)"}`,
            background: hovered ? "rgba(77,124,255,0.10)" : "transparent",
            transition: "border-color 0.3s, background 0.3s",
          }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill={hovered ? "var(--blue)" : "var(--gray-300)"} style={{ transition: "fill 0.3s", filter: hovered ? "drop-shadow(0 0 8px var(--blue-glow))" : "none" }}>
              {ch.icon}
            </svg>
          </span>
          <span className="link-arrow" style={{
            color: "var(--blue)", fontSize: "17px",
            opacity: hovered ? 1 : 0.25, transform: hovered ? "translate(0,0)" : "translate(-4px,4px)",
            transition: "opacity 0.3s, transform 0.3s",
          }}>
            ↗
          </span>
        </div>

        <p className="mono" style={{ fontSize: "10px", letterSpacing: "0.16em", color: "var(--dim)", marginBottom: "8px", transform: "translateZ(18px)" }}>
          {ch.tag}
        </p>
        <p style={{ fontSize: "20px", fontWeight: 600, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: "6px", transform: "translateZ(18px)" }}>
          {ch.label}
        </p>
        <p className="mono" style={{ fontSize: "12px", color: hovered ? "var(--blue)" : "var(--gray-400)", letterSpacing: "-0.01em", transition: "color 0.3s", transform: "translateZ(12px)" }}>
          {ch.handle}
        </p>
      </motion.a>
    </div>
  );
}

function MagneticCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });

  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };

  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ display: "inline-block", marginBottom: "72px" }}>
      <motion.a
        id="contact-primary-email"
        href="mailto:abhishek.limbachiya.edu@gmail.com"
        style={{ x: sx, y: sy, display: "inline-flex", alignItems: "center", gap: "16px", padding: "22px 44px",
          background: "var(--blue)", color: "var(--base)", fontSize: "14px", fontWeight: 700,
          letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
          boxShadow: "0 0 40px -6px var(--blue-glow)", borderRadius: "4px",
          transition: "background 0.25s ease, box-shadow 0.25s ease" }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--violet)"; e.currentTarget.style.boxShadow = "0 0 52px 0 var(--violet-glow)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "var(--blue)"; e.currentTarget.style.boxShadow = "0 0 40px -6px var(--blue-glow)"; }}
      >
        Establish contact
        <span style={{ fontSize: "18px" }}>→</span>
      </motion.a>
    </div>
  );
}

export default function Contact() {
  const toTop = (e: React.MouseEvent) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <section id="contact" className="section" style={{ borderTop: "1px solid var(--line)" }}>
      {/* ambient floor glow */}
      <div aria-hidden style={{
        position: "absolute", bottom: "-30%", left: "50%", transform: "translateX(-50%)",
        width: "80vw", height: "60vw",
        background: "radial-gradient(ellipse at center, var(--blue-glow), transparent 65%)",
        opacity: 0.5, pointerEvents: "none", filter: "blur(30px)",
      }} />

      <div className="container" style={{ position: "relative" }}>
        <FadeIn>
          <p className="eyebrow" style={{ marginBottom: "28px" }}>06 — Communication</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="display" style={{ fontSize: "clamp(44px, 8vw, 112px)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.9, marginBottom: "44px" }}>
            <span style={{ color: "var(--text)" }}>Let&apos;s build</span>
            <br />
            <span style={{ color: "var(--dim)" }}>something </span>
            <span className="neon-text">real</span>
            <span style={{ color: "var(--blue)" }}>.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p style={{ fontSize: "18px", fontWeight: 300, color: "var(--muted)", lineHeight: 1.7, maxWidth: "500px", marginBottom: "56px", letterSpacing: "-0.005em" }}>
            Open for AI engineering, consulting, and technical collaboration. If you have a problem
            worth solving, I want to hear about it.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <MagneticCTA />
        </FadeIn>

        {/* Channel cards */}
        <div className="channel-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {channels.map((ch, i) => (
            <ChannelCard key={ch.id} ch={ch} index={i} />
          ))}
        </div>

        {/* Footer */}
        <FadeIn delay={0.5}>
          <div style={{ marginTop: "80px", paddingTop: "28px", borderTop: "1px solid var(--line-soft)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <span className="mono" style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.06em" }}>
              © 2026 Abhishek Limbachiya · Ahmedabad, Gujarat, India
            </span>
            <a href="#" onClick={toTop} className="mono" style={{
              fontSize: "11px", color: "var(--gray-500)", letterSpacing: "0.14em", textTransform: "uppercase",
              textDecoration: "none", transition: "color 0.2s, text-shadow 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "var(--blue)"; e.currentTarget.style.textShadow = "0 0 12px rgba(77,124,255,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "var(--gray-500)"; e.currentTarget.style.textShadow = "none"; }}
            >
              ↑ Back to top
            </a>
          </div>
        </FadeIn>
      </div>

      <style>{`
        @media (max-width: 820px) { .channel-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
