import { useEffect, useRef } from "react";

// Generates Manhattan-style circuit traces and animates glowing "electrons"
// travelling along them. Pure canvas, no deps — kept light for perf.

function buildTraces(width, height) {
  const cols = Math.max(6, Math.floor(width / 160));
  const rows = Math.max(6, Math.floor(height / 160));
  const cellW = width / cols;
  const cellH = height / rows;
  const traceCount = Math.min(26, Math.floor((cols * rows) / 3));
  const traces = [];

  for (let i = 0; i < traceCount; i++) {
    let cx = Math.floor(Math.random() * cols);
    let cy = Math.floor(Math.random() * rows);
    const points = [{ x: cx * cellW, y: cy * cellH }];
    const segments = 2 + Math.floor(Math.random() * 4);
    let horizontal = Math.random() > 0.5;

    for (let s = 0; s < segments; s++) {
      const step = 1 + Math.floor(Math.random() * 3);
      if (horizontal) {
        cx = Math.min(cols - 1, Math.max(0, cx + (Math.random() > 0.5 ? step : -step)));
      } else {
        cy = Math.min(rows - 1, Math.max(0, cy + (Math.random() > 0.5 ? step : -step)));
      }
      points.push({ x: cx * cellW, y: cy * cellH });
      horizontal = !horizontal;
    }

    const colorMix = Math.random() > 0.55;
    traces.push({
      points,
      color: colorMix ? "87,224,201" : "227,162,99",
      speed: 0.12 + Math.random() * 0.22,
      offset: Math.random(),
      width: Math.random() > 0.85 ? 1.4 : 0.8,
    });
  }
  return traces;
}

function pathLength(points) {
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    len += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  return len;
}

function pointAt(points, t) {
  const total = pathLength(points);
  let target = t * total;
  for (let i = 1; i < points.length; i++) {
    const segLen = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    if (target <= segLen) {
      const ratio = segLen === 0 ? 0 : target / segLen;
      return {
        x: points[i - 1].x + (points[i].x - points[i - 1].x) * ratio,
        y: points[i - 1].y + (points[i].y - points[i - 1].y) * ratio,
      };
    }
    target -= segLen;
  }
  return points[points.length - 1];
}

export default function CircuitBackground() {
  const canvasRef = useRef(null);
  const tracesRef = useRef([]);
  const rafRef = useRef(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tracesRef.current = buildTraces(width, height);
    }
    resize();
    window.addEventListener("resize", resize);

    let start = performance.now();

    function draw(now) {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      tracesRef.current.forEach((trace) => {
        ctx.beginPath();
        trace.points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = `rgba(${trace.color}, 0.10)`;
        ctx.lineWidth = trace.width;
        ctx.stroke();

        // node dots at vertices
        trace.points.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${trace.color}, 0.18)`;
          ctx.fill();
        });

        if (!reducedMotion.current) {
          const progress = ((t * trace.speed) + trace.offset) % 1;
          const pos = pointAt(trace.points, progress);
          const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 7);
          grad.addColorStop(0, `rgba(${trace.color}, 0.9)`);
          grad.addColorStop(1, `rgba(${trace.color}, 0)`);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 7, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${trace.color}, 1)`;
          ctx.fill();
        }
      });

      rafRef.current = requestAnimationFrame(draw);
    }
    rafRef.current = requestAnimationFrame(draw);

    function handleVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
      } else {
        start = performance.now();
        rafRef.current = requestAnimationFrame(draw);
      }
    }
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
}
