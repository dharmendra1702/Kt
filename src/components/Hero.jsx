import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Send, Download } from "lucide-react";
import { profile } from "../data/content";
import profileImg from "../assets/images/profile.jpg";

function useTypewriter(words, typeSpeed = 70, pauseTime = 1400, deleteSpeed = 35) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pauseTime);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)));
      }, deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, pauseTime, deleteSpeed]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-mono text-[12px] tracking-[0.2em] text-signal mb-4"
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display font-bold text-[12vw] sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-silk"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="h-9 mt-4 font-mono text-lg sm:text-xl text-gradient font-medium"
          >
            {typed}
            <span className="inline-block w-[2px] h-5 bg-signal ml-1 animate-pulse align-middle" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-5 max-w-md text-silkdim leading-relaxed text-[15px]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href={`mailto:${profile.email}?subject=Job Opportunity`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-copper text-void font-mono text-[13px] font-semibold tracking-wide hover:bg-signal transition-colors"
            >
              <Send size={15} /> HIRE ME
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-copper/40 text-silk font-mono text-[13px] font-semibold tracking-wide hover:border-signal hover:text-signal transition-colors"
            >
              <Download size={15} /> RESUME
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative mx-auto w-56 h-56 sm:w-72 sm:h-72"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-full border border-dashed border-copper/30"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 rounded-full border border-dotted border-signal/20"
          />
          {[0, 90, 180, 270].map((deg) => (
            <span
              key={deg}
              className="absolute w-2 h-2 rounded-full bg-copper pad-dot"
              style={{
                top: `${50 - 50 * Math.cos((deg * Math.PI) / 180)}%`,
                left: `${50 + 50 * Math.sin((deg * Math.PI) / 180)}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
          <div className="absolute inset-2 rounded-full overflow-hidden border-2 border-board chip-surface">
            <img
              src={profileImg}
              alt="Portrait of T Keerthana"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-silkdim hover:text-signal"
        aria-label="Scroll to About section"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  );
}
