import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// Wraps children in a 3D-tilting surface that follows the pointer, with a
// soft light "sheen" sweeping across — like inspecting a chip under light.
// Disabled gracefully on touch / reduced-motion via CSS + pointer checks.

export default function TiltCard({ children, className = "", glow = "copper", maxTilt = 10 }) {
  const ref = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConf = { stiffness: 220, damping: 22, mass: 0.4 };
  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), springConf);
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), springConf);
  const sheenX = useTransform(x, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(y, [0, 1], ["0%", "100%"]);

  function handleMove(e) {
    if (!ref.current || e.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  const glowClass = glow === "signal" ? "hover:shadow-[0_0_36px_-6px_rgba(87,224,201,0.45)]" : "hover:shadow-[0_0_36px_-6px_rgba(227,162,99,0.45)]";

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`relative chip-surface rounded-2xl transition-shadow duration-300 ${glowClass} ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [sheenX, sheenY],
            ([sx, sy]) => `radial-gradient(180px circle at ${sx} ${sy}, rgba(255,255,255,0.08), transparent 70%)`
          ),
        }}
      />
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </motion.div>
  );
}
