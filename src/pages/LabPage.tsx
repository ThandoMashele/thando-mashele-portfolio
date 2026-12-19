import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ImageReveal } from '../components/ImageReveal';
import { MediaSlot } from '../components/MediaSlot';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  labCategories,
  labEmptyState,
  labExperiments,
  type LabCategory,
} from '../data/lab';

export function LabPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | LabCategory>(
    'All'
  );

  const visibleExperiments =
    selectedCategory === 'All'
      ? labExperiments
      : labExperiments.filter((exp) => exp.category === selectedCategory);

  return (
    <>
      <PageMeta
        title="The Lab | Thandolwami Mashele"
        description="An evolving collection of experiments, prototypes and ideas in progress across cloud computing, artificial intelligence and interactive development."
      />

      <section className="bg-transparent pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-tech text-[#64CEFB]">LAB</p>
            <h1 className="section-heading mt-4">
              The <span className="text-[#64CEFB]">Lab.</span>
            </h1>
            <p className="body-copy mt-6">
              An evolving collection of experiments, prototypes and ideas in
              progress.
            </p>
          </ScrollReveal>

          {labExperiments.length > 0 ? (
            <>
              <div
                role="group"
                aria-label="Filter Lab experiments"
                className="mt-10 flex flex-wrap gap-2"
              >
                {labCategories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      aria-pressed={active}
                      className={`rounded-full border px-4 py-2 font-body text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#64CEFB] bg-[#64CEFB]/15 text-white'
                          : 'border-white/20 bg-black/45 text-[#E2E8F0]/80 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                {visibleExperiments.map((exp) => (
                  <article
                    key={exp.slug}
                    className="group flex flex-col justify-between border-b border-white/15 bg-black/35 p-6 transition-colors hover:border-white/30 md:p-8"
                  >
                    <div>
                      {exp.previewImage && (
                        <ImageReveal className="mb-6">
                          <MediaSlot
                            src={exp.previewImage}
                            alt={exp.title}
                            aspectClass="aspect-[16/10]"
                            label={exp.category.toUpperCase()}
                          />
                        </ImageReveal>
                      )}
                      <div className="flex items-center gap-2 font-tech">
                        <span className="text-[#64CEFB]">{exp.category}</span>
                        <span aria-hidden="true" className="text-[#A8B5C7]">
                          ·
                        </span>
                        <span className="text-[#A8B5C7]">{exp.status}</span>
                        <span aria-hidden="true" className="text-[#A8B5C7]">
                          ·
                        </span>
                        <span className="text-[#A8B5C7]">{exp.date}</span>
                      </div>
                      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
                        <Link to={`/lab/${exp.slug}`}>{exp.title}</Link>
                      </h2>
                      <p className="body-copy mt-3">{exp.description}</p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
                      <p className="font-tech text-[11px] text-[#A8B5C7]">
                        {exp.stack.join(' · ')}
                      </p>
                      <Link
                        to={`/lab/${exp.slug}`}
                        className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-white hover:text-[#64CEFB]"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <ScrollReveal delay={0.1} className="mt-16">
              <div className="border-y border-white/15 bg-black/35 p-8 md:p-16">
                <div className="max-w-2xl space-y-5">
                  <p className="font-tech text-[#64CEFB]">In Progress</p>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-4xl">
                    {labEmptyState.heading}
                  </h2>
                  <p className="body-copy">{labEmptyState.description}</p>
                  <div className="pt-4">
                    <Link
                      to="/projects"
                      className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-white transition-colors hover:text-[#64CEFB]"
                    >
                      <span>View selected projects</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </>
  );
}
