"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";


function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number,number,number,number] }}
    >
      {children}
    </motion.div>
  );
}

const education = [
  {
    degree: "M.Sc. Artificial Intelligence",
    institution: "St. Xavier's College, Ahmedabad",
    period: "In Progress",
    status: "active",
  },
  {
    degree: "B.Sc. Computer Applications & IT",
    institution: "Natubhai V. Patel College, Anand",
    period: "Completed",
    status: "done",
  },
];

const certificates = [
  "Intro to Machine Learning",
  "Feature Engineering",
  "Data Cleaning",
];

export default function About() {
  return (
    <section
      id="about"
      className="section"
      style={{ background: "var(--black)", borderTop: "1px solid var(--line)" }}
    >
      <div className="container">
        {/* Section label */}
        <FadeIn>
          <p
            className="mono"
            style={{
              fontSize: "11px",
              letterSpacing: "0.18em",
              color: "var(--orange)",
              textTransform: "uppercase",
              marginBottom: "64px",
            }}
          >
            01 — Operations
          </p>
        </FadeIn>

        {/* Main grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Left — bio */}
          <div>
            <FadeIn delay={0.1}>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  marginBottom: "32px",
                }}
              >
                Engineer by discipline
                <br />
                <span style={{ color: "var(--gray-500)" }}>founder by choice</span>
                <span style={{ color: "var(--orange)" }}>.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p
                style={{
                  fontSize: "17px",
                  fontWeight: 300,
                  color: "var(--gray-300)",
                  lineHeight: 1.75,
                  marginBottom: "24px",
                  letterSpacing: "-0.005em",
                }}
              >
                I'm Abhishek Limbachiya — AI Engineer and founder of{" "}
                <span style={{ color: "var(--white)", fontWeight: 500 }}>ThinkBridge</span>, an
                independent AI & IT consultancy. I work with SMBs, startups, and educational
                institutions across India and Europe, building systems that actually work in
                production.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p
                style={{
                  fontSize: "17px",
                  fontWeight: 300,
                  color: "var(--gray-400)",
                  lineHeight: 1.75,
                  letterSpacing: "-0.005em",
                }}
              >
                My practice spans full-stack development, AI integration, and IT infrastructure
                setup — always with an emphasis on clean architecture, real business value, and
                systems designed to last. Currently completing my Master's in Artificial
                Intelligence at St. Xavier's College, Ahmedabad.
              </p>
            </FadeIn>

            {/* ThinkBridge badge */}
            <FadeIn delay={0.4}>
              <div
                style={{
                  marginTop: "40px",
                  padding: "24px",
                  border: "1px solid var(--gray-700)",
                  display: "inline-block",
                }}
              >
                <p className="mono" style={{ fontSize: "10px", color: "var(--orange)", letterSpacing: "0.12em", marginBottom: "8px" }}>
                  PRACTICE
                </p>
                <p style={{ fontSize: "20px", fontWeight: 600, letterSpacing: "-0.02em", marginBottom: "4px" }}>
                  ThinkBridge
                </p>
                <p style={{ fontSize: "13px", color: "var(--gray-400)", fontWeight: 300 }}>
                  AI & IT Consulting · India · Europe (Germany)
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right — education, certs, languages */}
          <div>
            {/* Education */}
            <FadeIn delay={0.2}>
              <p
                className="mono"
                style={{ fontSize: "10px", letterSpacing: "0.14em", color: "var(--gray-500)", textTransform: "uppercase", marginBottom: "20px" }}
              >
                Education
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1px", marginBottom: "48px" }}>
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    style={{
                      padding: "20px 0",
                      borderBottom: "1px solid var(--gray-800)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "16px",
                    }}
                  >
                    <div>
                      <p style={{ fontSize: "15px", fontWeight: 500, marginBottom: "4px", letterSpacing: "-0.01em" }}>
                        {edu.degree}
                      </p>
                      <p style={{ fontSize: "13px", color: "var(--gray-400)", fontWeight: 300 }}>
                        {edu.institution}
                      </p>
                    </div>
                    <span
                      className="mono"
                      style={{
                        fontSize: "10px",
                        padding: "4px 10px",
                        border: `1px solid ${edu.status === "active" ? "var(--orange)" : "var(--gray-700)"}`,
                        color: edu.status === "active" ? "var(--orange)" : "var(--gray-500)",
                        letterSpacing: "0.08em",
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Certificates */}
            <FadeIn delay={0.3}>
              <p
                className="mono"
                style={{ fontSize: "10px", letterSpacing: "0.14em", color: "var(--gray-500)", textTransform: "uppercase", marginBottom: "16px" }}
              >
                Certificates
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "48px" }}>
                {certificates.map((cert) => (
                  <span
                    key={cert}
                    style={{
                      fontSize: "12px",
                      padding: "6px 14px",
                      border: "1px solid var(--gray-700)",
                      color: "var(--gray-300)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </FadeIn>

            {/* Languages */}
            <FadeIn delay={0.4}>
              <p
                className="mono"
                style={{ fontSize: "10px", letterSpacing: "0.14em", color: "var(--gray-500)", textTransform: "uppercase", marginBottom: "16px" }}
              >
                Languages
              </p>
              <div style={{ display: "flex", gap: "20px" }}>
                {["Gujarati", "Hindi", "English"].map((lang) => (
                  <span key={lang} style={{ fontSize: "14px", fontWeight: 300, color: "var(--gray-300)" }}>
                    {lang}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
