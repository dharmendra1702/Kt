import { motion } from "framer-motion";
import { profile, strengths } from "../data/content";
import { Reveal, SectionHeading } from "./Reveal";
import profileImg from "../assets/images/profile.jpg";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="ABOUT // 01" title="About Me" />

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <Reveal delay={0.1}>
            <div className="relative mx-auto md:mx-0 w-60 sm:w-72">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 rounded-3xl border border-copper/20"
              />
              <div className="relative chip-surface rounded-2xl p-3 glow-copper">
                <img
                  src={profileImg}
                  alt="T Keerthana"
                  className="w-full aspect-square object-cover rounded-xl"
                />
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-silkdim px-1">
                  <span>REF.001</span>
                  <span className="text-signal">● ACTIVE</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.15}>
              <h3 className="font-display font-semibold text-2xl text-silk mb-1">
                Hi, I&apos;m {profile.name}
              </h3>
              <p className="font-mono text-signal text-sm mb-5">Web Developer</p>
              <p className="text-silkdim leading-relaxed mb-6">{profile.tagline}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <h4 className="font-mono text-[12px] tracking-widest text-copper mb-2">
                CAREER OBJECTIVE
              </h4>
              <p className="text-silkdim leading-relaxed mb-7">{profile.objective}</p>
            </Reveal>

            <Reveal delay={0.35}>
              <h4 className="font-mono text-[12px] tracking-widest text-copper mb-3">
                STRENGTHS
              </h4>
              <div className="flex flex-wrap gap-2">
                {strengths.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[12px] px-3 py-1.5 rounded-full border border-signal/25 text-silk/90 hover:border-signal hover:text-signal transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
