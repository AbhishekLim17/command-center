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

const stack = [
  {
    category: "Languages & Frameworks",
    items: ["Python", "JavaScript", "Node.js", "React", "Next.js", "FastAPI"],
  },
  {
    category: "AI / LLM",
    items: [
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Multi-LLM Fallback",
      "NLP",
      "OCR",
      "Gemini",
      "Groq API",
      "OpenRouter",
    ],
  },
  {
    category: "Databases & Backend",
    items: ["Firebase", "Firestore", "Supabase", "PostgreSQL"],
  },
  {
    category: "Tools & Deployment",
    items: [
      "Vercel",
      "Git / GitHub",
      "GitHub Actions",
      "Vite",
      "Streamlit",
      "Microsoft 365",
    ],
  },
];

export default function TechArsenal() {
  return (
    <section
      id="stack"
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
            05 — Systems
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "80px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <h2
              className="display"
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              The real stack
              <span style={{ color: "var(--orange)" }}>.</span>
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "var(--gray-500)",
                fontWeight: 300,
                fontStyle: "italic",
                maxWidth: "260px",
                lineHeight: 1.6,
                textAlign: "right",
              }}
            >
              No percentage bars.
              <br />
              No invented expertise.
              <br />
              Just what I actually use.
            </p>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2px",
          }}
          className="stack-grid"
        >
          {stack.map((group, gi) => (
            <FadeIn key={group.category} delay={gi * 0.1}>
              <div
                style={{
                  padding: "40px",
                  border: "1px solid var(--gray-800)",
                  height: "100%",
                }}
              >
                <p
                  className="mono"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    color: "var(--orange)",
                    textTransform: "uppercase",
                    marginBottom: "24px",
                  }}
                >
                  {group.category}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  {group.items.map((item, ii) => (
                    <StackTag key={item} item={item} delay={gi * 0.1 + ii * 0.03} />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stack-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function StackTag({ item, delay }: { item: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      style={{
        fontSize: "13px",
        fontWeight: 400,
        padding: "8px 16px",
        border: "1px solid var(--gray-700)",
        color: "var(--gray-200)",
        letterSpacing: "0.02em",
        transition: "border-color 0.2s ease, color 0.2s ease",
        cursor: "default",
        display: "inline-block",
      }}
      whileHover={{
        borderColor: "var(--orange)",
        color: "var(--white)",
        transition: { duration: 0.2 },
      }}
    >
      {item}
    </motion.span>
  );
}
