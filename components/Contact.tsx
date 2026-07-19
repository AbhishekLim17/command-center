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

const links = [
  {
    id: "contact-github",
    label: "GitHub",
    href: "https://github.com/AbhishekLim17",
    mono: "github.com/AbhishekLim17",
    desc: "Code, repos, open-source",
  },
  {
    id: "contact-email",
    label: "Email",
    href: "mailto:abhishek.limbachiya.edu@gmail.com",
    mono: "abhishek.limbachiya.edu@gmail.com",
    desc: "For project inquiries",
  },
  {
    id: "contact-linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/abhishek-limbachiya",
    mono: "linkedin.com/in/abhishek-limbachiya",
    desc: "Professional profile",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="section"
      style={{ background: "var(--black)", borderTop: "1px solid var(--gray-800)" }}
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
            07 — Communication
          </p>
        </FadeIn>

        {/* Big CTA */}
        <FadeIn delay={0.1}>
          <h2
            className="display"
            style={{
              fontSize: "clamp(40px, 7vw, 100px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
              marginBottom: "48px",
            }}
          >
            Let's build
            <br />
            <span style={{ color: "var(--gray-600)" }}>something</span>
            <br />
            <span style={{ color: "var(--gray-400)" }}>real</span>
            <span style={{ color: "var(--orange)" }}>.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p
            style={{
              fontSize: "17px",
              fontWeight: 300,
              color: "var(--gray-400)",
              lineHeight: 1.7,
              maxWidth: "480px",
              marginBottom: "72px",
              letterSpacing: "-0.005em",
            }}
          >
            I'm available for AI engineering projects, consulting, and technical
            collaboration. If you have a problem worth solving, I want to hear about it.
          </p>
        </FadeIn>

        {/* Primary CTA */}
        <FadeIn delay={0.3}>
          <a
            id="contact-primary-email"
            href="mailto:abhishek.limbachiya.edu@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "16px",
              padding: "20px 40px",
              background: "var(--orange)",
              color: "var(--black)",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background 0.2s ease, transform 0.2s ease",
              marginBottom: "80px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--white)";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--orange)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Send me a message
            <span style={{ fontSize: "18px" }}>→</span>
          </a>
        </FadeIn>

        {/* Links */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {links.map((link, i) => (
            <FadeIn key={link.id} delay={0.35 + i * 0.08}>
              <a
                id={link.id}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr auto",
                  gap: "24px",
                  alignItems: "center",
                  padding: "24px 0",
                  borderBottom: "1px solid var(--gray-800)",
                  textDecoration: "none",
                  transition: "border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderBottomColor = "var(--gray-500)";
                  const mono = e.currentTarget.querySelector(".link-mono") as HTMLElement;
                  if (mono) mono.style.color = "var(--orange)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderBottomColor = "var(--gray-800)";
                  const mono = e.currentTarget.querySelector(".link-mono") as HTMLElement;
                  if (mono) mono.style.color = "var(--gray-300)";
                }}
                className="contact-link"
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--gray-200)",
                  }}
                >
                  {link.label}
                </span>
                <span
                  className="mono link-mono"
                  style={{
                    fontSize: "13px",
                    color: "var(--gray-300)",
                    letterSpacing: "-0.01em",
                    transition: "color 0.2s ease",
                  }}
                >
                  {link.mono}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    color: "var(--gray-600)",
                    fontWeight: 300,
                    textAlign: "right",
                  }}
                >
                  {link.desc}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* Footer */}
        <FadeIn delay={0.6}>
          <div
            style={{
              marginTop: "80px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <span
              className="mono"
              style={{ fontSize: "11px", color: "var(--gray-600)", letterSpacing: "0.06em" }}
            >
              © 2026 Abhishek Limbachiya · Ahmedabad, Gujarat, India
            </span>
            <span
              className="mono"
              style={{ fontSize: "11px", color: "var(--gray-700)", letterSpacing: "0.06em" }}
            >
              Built with Next.js · Deployed on Vercel
            </span>
          </div>
        </FadeIn>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .contact-link {
            grid-template-columns: 80px 1fr !important;
          }
          .contact-link > span:last-child {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
