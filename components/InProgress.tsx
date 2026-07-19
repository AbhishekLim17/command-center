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

const inProgress = [
  {
    id: "outreach",
    name: "Outreach",
    status: "In Progress",
    headline: "AI lead-generation platform at scale.",
    description:
      "Discovers businesses, generates company profiles, and auto-drafts personalized B2B outreach emails. Built for volume — web crawling, LLM-powered copy, email automation.",
    tags: ["Python", "LLMs", "FastAPI", "Web Crawling", "Email Automation"],
  },
  {
    id: "resume-parser",
    name: "Resume Parser",
    status: "In Progress",
    headline: "AI resume parsing & candidate analysis.",
    description:
      "Extracts skills, education, and experience from raw resumes into structured, ATS-ready formats. Handles messy, real-world documents via OCR + NLP pipelines.",
    tags: ["Python", "OCR", "NLP", "LLMs", "FastAPI"],
  },
];

export default function InProgress() {
  return (
    <section
      id="in-progress"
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
            03 — Active Builds
          </p>
          <h2
            className="display"
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: "64px",
            }}
          >
            What I'm building now
            <span style={{ color: "var(--orange)" }}>.</span>
          </h2>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2px",
          }}
          className="inprogress-grid"
        >
          {inProgress.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.12}>
              <div
                id={`inprogress-${item.id}`}
                style={{
                  padding: "40px",
                  border: "1px solid var(--gray-800)",
                  height: "100%",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Status badge */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "24px",
                  }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "var(--orange)",
                      display: "inline-block",
                      animation: "pulse 2s infinite",
                    }}
                  />
                  <span
                    className="mono"
                    style={{ fontSize: "10px", color: "var(--orange)", letterSpacing: "0.12em" }}
                  >
                    {item.status.toUpperCase()}
                  </span>
                </div>

                <h3
                  className="display"
                  style={{
                    fontSize: "22px",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    marginBottom: "12px",
                  }}
                >
                  {item.name}
                </h3>

                <p
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "var(--gray-200)",
                    marginBottom: "12px",
                    letterSpacing: "-0.005em",
                  }}
                >
                  {item.headline}
                </p>

                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "var(--gray-400)",
                    lineHeight: 1.7,
                    marginBottom: "28px",
                  }}
                >
                  {item.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "10px",
                        padding: "4px 10px",
                        border: "1px solid var(--gray-700)",
                        color: "var(--gray-400)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 768px) {
          .inprogress-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
