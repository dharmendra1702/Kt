import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  "INIT POWER RAIL ......... OK",
  "LOADING SILKSCREEN ...... OK",
  "MAPPING SIGNAL TRACES ... OK",
  "CALIBRATING DISPLAY ..... OK",
  "MOUNTING PORTFOLIO ...... OK",
];

export default function Loader({ onDone }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      finish();
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleLines(i);
      if (i >= BOOT_LINES.length) {
        clearInterval(interval);
        setTimeout(finish, 350);
      }
    }, 260);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    setExiting(true);
    setTimeout(onDone, 500);
  }

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
        >
          <button
            onClick={finish}
            className="absolute top-6 right-6 font-mono text-[11px] tracking-wider text-silkdim hover:text-signal transition-colors"
          >
            SKIP &gt;&gt;
          </button>
          <div className="font-mono text-xs sm:text-sm text-left w-[280px] sm:w-[360px]">
            {BOOT_LINES.slice(0, visibleLines).map((line, idx) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className={
                  idx === visibleLines - 1
                    ? "text-signal mb-1.5"
                    : "text-silkdim mb-1.5"
                }
              >
                {line}
              </motion.p>
            ))}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="inline-block w-2 h-3.5 bg-copper align-middle"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
