import { useState } from "react";
import { Mail, Phone, Linkedin, Github, MapPin, Copy, Check } from "lucide-react";
import { contactPins } from "../data/content";
import { Reveal, SectionHeading } from "./Reveal";
import TiltCard from "./TiltCard";

const ICONS = { mail: Mail, phone: Phone, linkedin: Linkedin, github: Github, pin: MapPin };

export default function Contact() {
  const [copied, setCopied] = useState(null);

  function handleCopy(pin) {
    if (pin.href) return;
    navigator.clipboard?.writeText(pin.value);
    setCopied(pin.id);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="CONTACT // 05" title="Let's Connect" />

        <Reveal>
          <p className="text-silkdim max-w-xl mb-10 -mt-6 leading-relaxed">
            Every good circuit needs a connection. Reach out through any pin below —
            I&apos;m open to opportunities, collaborations, and a good conversation about code.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {contactPins.map((pin, idx) => {
            const Icon = ICONS[pin.icon];
            const isCopyable = !pin.href;
            const Wrapper = pin.href ? "a" : "button";
            return (
              <Reveal key={pin.id} delay={idx * 0.07}>
                <TiltCard maxTilt={6} className="h-full">
                  <Wrapper
                    href={pin.href || undefined}
                    target={pin.href?.startsWith("http") ? "_blank" : undefined}
                    rel={pin.href?.startsWith("http") ? "noreferrer" : undefined}
                    onClick={isCopyable ? () => handleCopy(pin) : undefined}
                    className="block w-full text-left p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <span className="font-mono text-[10px] text-signal border border-signal/30 px-1.5 py-0.5 rounded">
                        {pin.id}
                      </span>
                      <Icon size={18} className="text-copper" />
                    </div>
                    <h3 className="font-display font-semibold text-silk text-sm mb-1">
                      {pin.label}
                    </h3>
                    <p className="text-silkdim text-[13px] break-words">{pin.value}</p>
                    {isCopyable && (
                      <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-silkdim">
                        {copied === pin.id ? (
                          <>
                            <Check size={12} className="text-signal" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy
                          </>
                        )}
                      </span>
                    )}
                  </Wrapper>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
