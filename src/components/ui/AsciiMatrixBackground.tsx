"use client";

import { useEffect, useRef } from "react";

interface AsciiMatrixBackgroundProps {
  color?: string;
  opacity?: number;
  fontSize?: number;
  interactive?: boolean;
}

const RAMP = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@", "$"];

export default function AsciiMatrixBackground({
  color = "#f59e0b",
  opacity = 0.08,
  fontSize = 12,
  interactive = true,
}: AsciiMatrixBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    window.addEventListener("resize", handleResize);
    if (interactive) window.addEventListener("mousemove", handleMouseMove);

    let time = 0;
    let lastFrameTime = 0;
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const render = (now = 0) => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible || now - lastFrameTime < 42) return;
      lastFrameTime = now;
      time += 0.04;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;
      ctx.fillStyle = color;

      const cols = Math.floor(width / (fontSize * 0.75));
      const rows = Math.floor(height / (fontSize * 1.15));

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * fontSize * 0.75;
          const y = r * fontSize * 1.15;
          const phase = (c * 0.37 + r * 0.19) % 6.28;
          let wave = Math.sin(c * 0.11 + time + phase) * Math.cos(r * 0.13 + time * 0.9);

          if (interactive) {
            const dx = x - mouseRef.current.x;
            const dy = y - mouseRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) wave += (1 - dist / 140) * 1.9;
          }

          const idx = Math.floor(Math.min(Math.max((wave + 1) / 2, 0), 0.99) * RAMP.length);
          if (RAMP[idx] !== " ") ctx.fillText(RAMP[idx], x, y);
        }
      }
    };

    animationFrameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [color, opacity, fontSize, interactive]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 75% at 72% 55%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.08) 100%)",
        maskImage:
          "radial-gradient(ellipse 80% 75% at 72% 55%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.08) 100%)",
      }}
    >
      <canvas ref={canvasRef} style={{ opacity }} className="w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 28% 50%, rgba(14,14,17,0.86) 0%, rgba(14,14,17,0.4) 55%, rgba(14,14,17,0.85) 100%)",
        }}
      />
    </div>
  );
}
