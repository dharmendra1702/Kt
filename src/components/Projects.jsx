import { projects } from "../data/content";
import { Reveal, SectionHeading } from "./Reveal";
import TiltCard from "./TiltCard";

import atmImg from "../assets/images/atm-simulator.jpg";
import quickbiteImg from "../assets/images/quickbite-food.jpg";
import iotImg from "../assets/images/iot-vehicle.jpg";

const IMAGE_MAP = {
  "atm-simulator": atmImg,
  "quickbite-food": quickbiteImg,
  "iot-vehicle": iotImg,
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="PROJECTS // 04" title="My Projects" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.1}>
              <TiltCard className="overflow-hidden h-full flex flex-col" glow="signal" maxTilt={6}>
                <div className="overflow-hidden rounded-t-2xl -m-px">
                  <img
                    src={IMAGE_MAP[project.image]}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-44 object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="font-display font-semibold text-lg text-silk mb-2">
                    {project.title}
                  </h3>
                  <p className="text-silkdim text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border border-copper/30 text-copper"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
