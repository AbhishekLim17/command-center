"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Soft round glow sprite generated at runtime (no external asset)
function makeSprite() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.85)");
  g.addColorStop(0.5, "rgba(255,255,255,0.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const BLUE = new THREE.Color("#4D7CFF");
const VIOLET = new THREE.Color("#9A6BFF");
const DEEP = new THREE.Color("#2b3b7a");

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const { size, viewport } = useThree();
  const sprite = useMemo(() => makeSprite(), []);

  // Spatial bounds
  const RANGE_X = 26;
  const RANGE_Y = 16;
  const RANGE_Z = 20;

  const { positions, colors, velocities, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    const phases = new Float32Array(count);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * RANGE_X;
      positions[i * 3 + 1] = (Math.random() - 0.5) * RANGE_Y;
      positions[i * 3 + 2] = (Math.random() - 0.5) * RANGE_Z;

      // Colour: mostly blue, some violet, a few deep — weighted
      const r = Math.random();
      if (r > 0.82) c.copy(VIOLET);
      else if (r > 0.35) c.copy(BLUE);
      else c.copy(DEEP);
      c.offsetHSL(0, 0, (Math.random() - 0.5) * 0.12);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      velocities[i] = 0.4 + Math.random() * 1.1; // flow speed along -Z (toward camera)
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, colors, velocities, phases };
  }, [count]);

  // Live mouse in normalized device coords (-1..1)
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Smooth mouse
    mouse.current.x += (mouse.current.tx - mouse.current.x) * 0.06;
    mouse.current.y += (mouse.current.ty - mouse.current.y) * 0.06;

    // Mouse world target on the field plane
    const mWorldX = mouse.current.x * (RANGE_X / 2) * 0.9;
    const mWorldY = mouse.current.y * (RANGE_Y / 2) * 0.9;

    const arr = (pts.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      if (!reduced) {
        // Flow toward the camera (data stream) + gentle lateral sway
        arr[ix + 2] += velocities[i] * dt * 2.2;
        arr[ix] += Math.sin(t * 0.3 + phases[i]) * dt * 0.25;
        arr[ix + 1] += Math.cos(t * 0.25 + phases[i]) * dt * 0.2;

        // Cursor repulsion in XY near the particle
        const dx = arr[ix] - mWorldX;
        const dy = arr[ix + 1] - mWorldY;
        const d2 = dx * dx + dy * dy;
        if (d2 < 22) {
          const f = (1 - d2 / 22) * dt * 6;
          const inv = 1 / (Math.sqrt(d2) + 0.001);
          arr[ix] += dx * inv * f;
          arr[ix + 1] += dy * inv * f;
        }

        // Wrap when it passes the camera
        if (arr[ix + 2] > RANGE_Z / 2) {
          arr[ix + 2] = -RANGE_Z / 2;
          arr[ix] = (Math.random() - 0.5) * RANGE_X;
          arr[ix + 1] = (Math.random() - 0.5) * RANGE_Y;
        }
      }
    }
    (pts.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    // Parallax the whole field toward the cursor
    pts.rotation.y = mouse.current.x * 0.18;
    pts.rotation.x = -mouse.current.y * 0.12;
  });

  const pixelScale = Math.min(size.width, 1600) / 1600;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14 * (0.7 + pixelScale)}
        map={sprite}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

export default function ParticleField() {
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState(4500);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersReduced);
    setCount(isMobile ? 1800 : prefersReduced ? 2500 : 5000);
  }, []);

  // Some browsers don't fire the initial ResizeObserver measure R3F relies on,
  // leaving the canvas at its 300x150 default. Nudge a resize once mounted.
  useEffect(() => {
    if (!mounted) return;
    const nudge = () => window.dispatchEvent(new Event("resize"));
    const r1 = requestAnimationFrame(nudge);
    const t1 = setTimeout(nudge, 200);
    return () => {
      cancelAnimationFrame(r1);
      clearTimeout(t1);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 14], fov: 62 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Particles count={count} reduced={reduced} />
      </Canvas>
    </div>
  );
}
