import { motion } from "framer-motion";
import { SiHtml5, SiCss, SiJavascript, SiPython, SiReact, SiGit } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { Database } from "lucide-react";
import { skills } from "../data/content";
import { Reveal, SectionHeading } from "./Reveal";
import TiltCard from "./TiltCard";

const ICONS = {
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  python: SiPython,
  java: FaJava,
  sql: Database,
  react: SiReact,
  git: SiGit,
};

const RADIUS = 30;
const CIRC = 2 * Math.PI * RADIUS;

function Gauge({ level }) {
  return (
    <svg width="76" height="76" viewBox="0 0 76 76" className="-rotate-90">
      <circle cx="38" cy="38" r={RADIUS} fill="none" stroke="rgba(236,239,234,0.08)" strokeWidth="5" />
      <motion.circle
        cx="38"
        cy="38"
        r={RADIUS}
        fill="none"
        stroke="url(#gaugeGradient)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={CIRC}
        initial={{ strokeDashoffset: CIRC }}
        whileInView={{ strokeDashoffset: CIRC - (level / 100) * CIRC }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
      <defs>
        <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E3A263" />
          <stop offset="100%" stopColor="#57E0C9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="SKILLS // 03" title="My Work Skills" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {skills.map((skill, idx) => {
            const Icon = ICONS[skill.icon];
            return (
              <Reveal key={skill.name} delay={idx * 0.05}>
                <TiltCard className="p-5 sm:p-6 flex flex-col items-center text-center" maxTilt={8}>
                  <Icon className="text-copper mb-3" size={26} />
                  <div className="relative w-[76px] h-[76px] flex items-center justify-center mb-1">
                    <Gauge level={skill.level} />
                    <span className="absolute font-mono text-xs text-silk">{skill.level}%</span>
                  </div>
                  <h3 className="font-display font-semibold text-silk text-sm mt-2">
                    {skill.name}
                  </h3>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
