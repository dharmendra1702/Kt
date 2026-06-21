import { useEffect, useRef } from "react";

// Fades a copper/signal "solder trail" behind the cursor. Desktop (fine
// pointer) only — disabled on touch devices and respects reduced motion.

export default function CursorTrail() {
  const canvasRef = useRef(null);
  const pointsRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    function resize() {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function handleMove(e) {
      pointsRef.current.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (pointsRef.current.length > 28) pointsRef.current.shift();
    }
    window.addEventListener("pointermove", handleMove);

    function draw() {
      const now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pointsRef.current = pointsRef.current.filter((p) => now - p.t < 600);

      const pts = pointsRef.current;
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const age = (now - p1.t) / 600;
        const alpha = Math.max(0, 1 - age);
        const colorMix = i % 5 === 0 ? "87,224,201" : "227,162,99";
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(${colorMix}, ${alpha * 0.55})`;
        ctx.lineWidth = Math.max(0.6, 2.4 * alpha);
        ctx.lineCap = "round";
        ctx.stroke();
      }

      if (pts.length) {
        const head = pts[pts.length - 1];
        const grad = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 10);
        grad.addColorStop(0, "rgba(227,162,99,0.55)");
        grad.addColorStop(1, "rgba(227,162,99,0)");
        ctx.beginPath();
        ctx.arc(head.x, head.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    }
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none hidden md:block"
    />
  );
}
