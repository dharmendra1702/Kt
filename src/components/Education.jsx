import { education } from "../data/content";
import { Reveal, SectionHeading } from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="EDUCATION // 02" title="Education" />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-copper via-signal to-transparent" />

          <div className="space-y-10">
            {education.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1}>
                <div className="relative">
                  <span className="absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-board border-2 border-copper pad-dot" />
                  <div className="chip-surface rounded-xl p-5 sm:p-6 hover:border-copper/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-display font-semibold text-lg text-silk">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] text-signal px-2 py-1 border border-signal/30 rounded">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-silkdim text-sm mb-2">{item.org}</p>
                    <p className="font-mono text-[12px] text-copper">SCORE — {item.score}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
