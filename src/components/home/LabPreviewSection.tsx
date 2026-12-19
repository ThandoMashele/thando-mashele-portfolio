import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';

const labFocusAreas = [
  'Cloud Architecture',
  'AI Security',
  'Interactive Web',
  'Security Research',
];

export function LabPreviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-labelledby="lab-preview-heading"
      className="border-t border-white/15 bg-transparent py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <p className="font-tech text-[#64CEFB]">05 / LAB</p>
            <h2 id="lab-preview-heading" className="section-heading mt-4">
              Beyond the
              <br />
              <span className="text-[#64CEFB]">portfolio.</span>
            </h2>
            <p className="body-copy mt-6">
              A space for experiments, prototypes and ideas in progress. From
              interactive websites to cloud and AI explorations, this is where
              I document what I&apos;m learning and what I&apos;m building next.
            </p>
            <div className="mt-10">
              <Link
                to="/lab"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black"
              >
                <span>Enter the Lab</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>

          {/* Restrained interactive typographic index */}
          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <div className="border-y border-white/15 bg-black/35 p-6 backdrop-blur-[2px] md:p-8">
              <p className="font-tech text-[#A8B5C7]">
                Active exploration domains
              </p>
              <div className="mt-6 divide-y divide-white/15">
                {labFocusAreas.map((topic, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      className="flex w-full items-center justify-between py-4 text-left transition-colors"
                    >
                      <span
                        className={`font-display text-lg font-semibold tracking-tight transition-transform duration-200 md:text-2xl ${
                          isActive
                            ? 'translate-x-2 text-[#64CEFB]'
                            : 'text-[#E2E8F0] hover:text-white'
                        }`}
                      >
                        {topic}
                      </span>
                      <span className="font-tech tabular-nums text-[#A8B5C7]">
                        0{index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
