import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { homepageJourneyItems } from '../../data/experience';
import { ScrollReveal } from '../ScrollReveal';

export function JourneySection() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="border-t border-white/15 bg-transparent py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-tech text-[#64CEFB]">04 / JOURNEY</p>
          <h2 id="journey-heading" className="section-heading mt-4">
            Experience
            <br />
            and <span className="text-[#64CEFB]">education.</span>
          </h2>
        </ScrollReveal>

        <div className="relative mt-16 border-l border-white/20 pl-6 md:pl-10">
          <div className="space-y-12">
            {homepageJourneyItems.map((item, index) => (
              <ScrollReveal key={item.id} delay={0.09 * index}>
                <article className="relative bg-gradient-to-r from-black/35 to-transparent p-3 md:p-4">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-5 h-2.5 w-2.5 rounded-full border border-[#64CEFB] bg-black md:-left-[45px]"
                  />

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                      <p className="font-tech text-[#A8B5C7]">{item.date}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                        {item.organisation}
                      </h3>
                      <p className="mt-1 font-tech text-[#64CEFB]">
                        {item.role}
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <p className="body-copy">{item.description}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delay={0.14} className="mt-12">
          <Link
            to="/experience"
            className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-white transition-colors hover:text-[#64CEFB] md:text-base"
          >
            <span>Explore my experience</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
