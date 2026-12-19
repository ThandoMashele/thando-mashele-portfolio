import { Cloud, Cpu, Layers, Shield } from 'lucide-react';
import { expertisePillars } from '../../data/skills';
import { ScrollReveal } from '../ScrollReveal';

const pillarIcons = [Cloud, Shield, Cpu, Layers];

export function ExpertiseSection() {
  return (
    <section
      aria-labelledby="expertise-heading"
      className="border-t border-white/15 bg-transparent py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-tech text-[#64CEFB]">03 / EXPERTISE</p>
          <h2 id="expertise-heading" className="section-heading mt-4">
            Technical <span className="text-[#64CEFB]">focus.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 divide-y divide-white/15 border-y border-white/15 bg-gradient-to-b from-black/30 via-black/20 to-black/30">
          {expertisePillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? Layers;
            return (
              <ScrollReveal
                key={pillar.number}
                delay={0.08 * index}
                className="px-2 py-8 md:px-4 md:py-10"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="font-tech tabular-nums text-[#64CEFB]">
                      {pillar.number}.
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#A5E4FF]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="md:col-span-5">
                    <p className="body-copy">{pillar.description}</p>
                  </div>

                  <div className="md:col-span-3 md:text-right">
                    <p className="font-tech text-[11px] leading-relaxed text-[#A8B5C7]">
                      {pillar.focusAreas.join(' · ')}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
