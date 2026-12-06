"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  lightBlue: boolean;
}

export function AmbientGoldMotion() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    const pointer = { x: width * 0.5, y: height * 0.35, active: false };

    const nodeCount = width < 768 ? 22 : 44;
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: i % 4 === 0 ? 2.2 : 1.5,
      lightBlue: i % 2 === 0,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.25,
        20,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, "rgba(56, 189, 248, 0.08)");
      grad.addColorStop(0.5, "rgba(59, 130, 246, 0.04)");
      grad.addColorStop(1, "rgba(9, 9, 11, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const maxDist = width < 768 ? 120 : 165;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;

          if (pointer.active) {
            const dx = pointer.x - a.x;
            const dy = pointer.y - a.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 1) {
              a.x += (dx / dist) * 0.28;
              a.y += (dy / dist) * 0.28;
            }
          }

          if (a.x < -20) a.x = width + 20;
          if (a.x > width + 20) a.x = -20;
          if (a.y < -20) a.y = height + 20;
          if (a.y > height + 20) a.y = -20;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.lightBlue || b.lightBlue
                ? `rgba(125, 211, 252, ${alpha})`
                : `rgba(96, 165, 250, ${alpha * 0.85})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.lightBlue
          ? "rgba(125, 211, 252, 0.6)"
          : "rgba(148, 163, 184, 0.35)";
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090b]"
    >
      <div className="animate-gold-orb-a absolute -top-32 right-[10%] h-[440px] w-[440px] rounded-full bg-sky-400/15 blur-[130px]" />
      <div className="animate-gold-orb-b absolute bottom-[-120px] left-[6%] h-[400px] w-[400px] rounded-full bg-blue-500/12 blur-[130px]" />
      <div className="animate-gold-scan absolute inset-y-0 left-0 w-80 bg-gradient-to-r from-transparent via-sky-300/10 to-transparent blur-2xl" />
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
    </div>
  );
}
