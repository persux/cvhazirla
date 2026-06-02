"use client";

import { useEffect, useRef } from "react";

// Pure canvas particle system — sıfır harici bağımlılık, 60 FPS
export function CrystalScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    // Particles
    const COUNT = 80;
    const particles: {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      color: string;
    }[] = [];

    const colors = ["#7c3aed", "#6366f1", "#06b6d4", "#a78bfa", "#38bdf8"];

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Mouse parallax
    let mx = width / 2;
    let my = height / 2;
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let raf: number;
    let t = 0;

    function draw() {
      if (!ctx) return;
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Animated gradient orbs
      const orbs = [
        { x: width * 0.3 + Math.sin(t * 0.7) * 60, y: height * 0.4 + Math.cos(t * 0.5) * 40, r: 280, c1: "rgba(124,58,237,0.18)", c2: "transparent" },
        { x: width * 0.75 + Math.cos(t * 0.6) * 50, y: height * 0.3 + Math.sin(t * 0.8) * 35, r: 220, c1: "rgba(6,182,212,0.12)", c2: "transparent" },
        { x: width * 0.5 + Math.sin(t * 0.4) * 30, y: height * 0.7 + Math.cos(t * 0.9) * 25, r: 180, c1: "rgba(99,102,241,0.1)", c2: "transparent" },
      ];

      orbs.forEach(({ x, y, r, c1, c2 }) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, c1);
        g.addColorStop(1, c2);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      });

      // Particles + connections
      particles.forEach((p) => {
        // Subtle mouse attraction
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += dx * 0.00003;
          p.vy += dy * 0.00003;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Dampen
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#7c3aed";
            ctx.globalAlpha = (1 - d / 100) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    draw();

    const onResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
      style={{ opacity: 0.9 }}
    />
  );
}
