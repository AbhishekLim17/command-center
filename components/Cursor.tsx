"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function Cursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const cursorX = useRef(0);
  const cursorY = useRef(0);

  const springConfig = { damping: 22, stiffness: 400, mass: 0.5 };
  const dotX = useSpring(0, { damping: 30, stiffness: 800 });
  const dotY = useSpring(0, { damping: 30, stiffness: 800 });
  const ringX = useSpring(0, springConfig);
  const ringY = useSpring(0, springConfig);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      cursorX.current = e.clientX;
      cursorY.current = e.clientY;
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      setVisible(true);
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const onInteractableEnter = () => setHovering(true);
    const onInteractableLeave = () => setHovering(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // Track interactive elements
    const interactables = document.querySelectorAll("a, button, [role='button'], input, textarea");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", onInteractableEnter);
      el.addEventListener("mouseleave", onInteractableLeave);
    });

    // Observe DOM for new interactables
    const observer = new MutationObserver(() => {
      document.querySelectorAll("a, button, [role='button'], input, textarea").forEach((el) => {
        el.addEventListener("mouseenter", onInteractableEnter);
        el.addEventListener("mouseleave", onInteractableLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      observer.disconnect();
    };
  }, [dotX, dotY, ringX, ringY]);

  return (
    <>
      {/* Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          position: "fixed",
          top: 0,
          left: 0,
          width: clicking ? "6px" : "8px",
          height: clicking ? "6px" : "8px",
          background: hovering ? "var(--violet)" : "var(--blue)",
          boxShadow: hovering ? "0 0 12px var(--violet)" : "0 0 12px var(--blue)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99998,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          transition: "width 0.15s ease, height 0.15s ease, opacity 0.2s ease",
        }}
      />

      {/* Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          position: "fixed",
          top: 0,
          left: 0,
          width: hovering ? "44px" : clicking ? "22px" : "32px",
          height: hovering ? "44px" : clicking ? "22px" : "32px",
          border: `1px solid ${hovering ? "var(--violet)" : "rgba(77,124,255,0.4)"}`,
          boxShadow: hovering ? "0 0 16px rgba(154,107,255,0.4)" : "0 0 12px rgba(77,124,255,0.2)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99997,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          transition: "width 0.25s ease, height 0.25s ease, border-color 0.2s ease, opacity 0.2s ease",
        }}
      />
    </>
  );
}
