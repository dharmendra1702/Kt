import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      {eyebrow && (
        <p className="font-mono text-[12px] tracking-[0.2em] text-signal mb-3">{eyebrow}</p>
      )}
      <div className="flex items-center gap-4">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-silk tracking-tight">
          {title}
        </h2>
        <span className="trace-line flex-1" />
      </div>
    </Reveal>
  );
}
