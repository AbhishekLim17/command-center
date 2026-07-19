"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Sparse reactive point grid
    const COUNT = 80;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(COUNT * COUNT * 3);
    const originalY = new Float32Array(COUNT * COUNT);

    let idx = 0;
    for (let i = 0; i < COUNT; i++) {
      for (let j = 0; j < COUNT; j++) {
        const x = (i / COUNT - 0.5) * 18;
        const y = (j / COUNT - 0.5) * 18;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = 0;
        originalY[idx] = y;
        idx++;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0x333333,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let time = 0;
    const animate = () => {
      time += 0.008;
      animFrameRef.current = requestAnimationFrame(animate);

      const pos = geometry.attributes.position.array as Float32Array;
      const mx = mouseRef.current.x * 5;
      const my = mouseRef.current.y * 5;

      for (let i = 0; i < COUNT * COUNT; i++) {
        const x = pos[i * 3];
        const y = originalY[i];
        const dist = Math.sqrt((x - mx) ** 2 + (y - my) ** 2);
        const wave = Math.sin(dist * 0.5 - time * 2) * 0.12;
        const mouseEffect = Math.max(0, 1 - dist / 4) * 0.4;
        pos[i * 3 + 2] = wave + mouseEffect;
      }

      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "700px",
        display: "flex",
        alignItems: "center",
        background: "var(--black)",
        overflow: "hidden",
      }}
    >
      {/* Three.js canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "40px",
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
            style={{ fontSize: "12px", color: "var(--gray-400)", letterSpacing: "0.1em" }}
          >
            Available for new projects
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            fontSize: "clamp(52px, 8vw, 120px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 0.92,
            color: "var(--white)",
            marginBottom: "32px",
          }}
        >
          Abhishek
          <br />
          <span style={{ color: "var(--gray-500)" }}>Limbachiya</span>
          <span style={{ color: "var(--orange)" }}>.</span>
        </motion.h1>

        {/* Title + one-liner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ maxWidth: "600px" }}
        >
          <p
            style={{
              fontSize: "16px",
              fontWeight: 400,
              color: "var(--gray-400)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Founder · AI Engineer
          </p>
          <p
            style={{
              fontSize: "clamp(18px, 2.2vw, 24px)",
              fontWeight: 300,
              color: "var(--gray-200)",
              lineHeight: 1.5,
              letterSpacing: "-0.01em",
            }}
          >
            I build production-grade AI systems
            <br />
            that solve real business problems.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "52px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            id="hero-view-work-btn"
            href="#systems"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#systems")?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              padding: "14px 32px",
              background: "var(--orange)",
              color: "var(--black)",
              fontSize: "13px",
              fontWeight: 600,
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
            View My Work
          </a>
          <a
            id="hero-contact-btn"
            href="mailto:abhishek.limbachiya.edu@gmail.com"
            style={{
              padding: "13px 32px",
              border: "1px solid var(--gray-600)",
              color: "var(--gray-300)",
              fontSize: "13px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "border-color 0.2s ease, color 0.2s ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--white)";
              e.currentTarget.style.color = "var(--white)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--gray-600)";
              e.currentTarget.style.color = "var(--gray-300)";
            }}
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span className="mono" style={{ fontSize: "10px", color: "var(--gray-600)", letterSpacing: "0.1em" }}>
          SCROLL
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "var(--gray-700)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "var(--orange)",
            }}
          />
        </div>
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </section>
  );
}
