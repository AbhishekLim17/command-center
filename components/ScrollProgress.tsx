"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      style={{
        scaleX,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        background: "linear-gradient(90deg, var(--blue), var(--violet))",
        boxShadow: "0 0 12px rgba(77,124,255,0.6)",
        transformOrigin: "0%",
        zIndex: 99999,
      }}
    />
  );
}
