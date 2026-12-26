"use client";

import { useEffect, useRef } from "react";

const POINTS = 26;

/**
 * One thin line that trails the pointer across the hero.
 * Runs only with a real mouse, on wide screens, and when motion is allowed.
 * The frame loop stops as soon as the line has caught up and faded.
 */
export function CursorLine() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !ctx) return;

    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 60rem) and (prefers-reduced-motion: no-preference)",
    );
    const color = getComputedStyle(canvas).color;
    let points: { x: number; y: number }[] = [];
    const target = { x: 0, y: 0 };
    let frame = 0;
    let lastMove = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const clear = () => ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      points = [];
      clear();
    };

    const draw = (now: number) => {
      points.forEach((p, i) => {
        const lead = i === 0 ? target : points[i - 1];
        const pull = i === 0 ? 0.35 : 0.42;
        p.x += (lead.x - p.x) * pull;
        p.y += (lead.y - p.y) * pull;
      });

      const idle = now - lastMove;
      const alpha = Math.max(0, 1 - Math.max(0, idle - 250) / 500);
      clear();
      if (alpha === 0) return stop();

      ctx.globalAlpha = alpha * 0.7;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i++) {
        const next = points[i + 1];
        ctx.quadraticCurveTo(points[i].x, points[i].y, (points[i].x + next.x) / 2, (points[i].y + next.y) / 2);
      }
      ctx.stroke();
      frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      lastMove = performance.now();
      if (points.length === 0) points = Array.from({ length: POINTS }, () => ({ ...target }));
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      hero.removeEventListener("pointermove", move);
      stop();
      if (allowed.matches) {
        resize();
        hero.addEventListener("pointermove", move, { passive: true });
      }
    };

    sync();
    allowed.addEventListener("change", sync);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      stop();
      observer.disconnect();
      allowed.removeEventListener("change", sync);
      hero.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="cursor-line" aria-hidden="true" />;
}
