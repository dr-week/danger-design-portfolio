"use client";

import { useEffect, useRef, useState } from "react";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

const MAX_PARTICLES = 100;

export default function DigitalFireTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const isSmall = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isTouch && !isSmall && !reduced) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const emitter = { x: target.x, y: target.y };
    const particles: Ember[] = [];
    let hasMoved = false;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      if (!hasMoved) {
        emitter.x = e.clientX;
        emitter.y = e.clientY;
        hasMoved = true;
      }
      target.x = e.clientX;
      target.y = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const dx = target.x - emitter.x;
      const dy = target.y - emitter.y;
      emitter.x += dx * 0.14;
      emitter.y += dy * 0.14;

      if (hasMoved && Math.hypot(dx, dy) > 0.8) {
        const count = particles.length < MAX_PARTICLES - 2 ? 3 : 1;
        for (let i = 0; i < count && particles.length < MAX_PARTICLES; i += 1) {
          const maxLife = 20 + Math.floor(Math.random() * 19);
          particles.push({
            x: emitter.x + (Math.random() - 0.5) * 8,
            y: emitter.y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -0.6 - Math.random() * 1.2,
            size: 2 + Math.floor(Math.random() * 3),
            life: maxLife,
            maxLife,
          });
        }
      }

      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx + (Math.random() - 0.5) * 0.5;
        p.y += p.vy;
        p.life -= 1;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const ratio = p.life / p.maxLife;
        ctx.globalAlpha = ratio * 0.85;
        ctx.fillStyle = ratio > 0.68 ? "#FFD28A" : ratio > 0.34 ? "#FF9500" : "#FF4D00";
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
    />
  );
}
