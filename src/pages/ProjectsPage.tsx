import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ImageReveal } from '../components/ImageReveal';
import { MediaSlot } from '../components/MediaSlot';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  flagshipProject,
  projectFilterCategories,
  projects,
  type ProjectCategory,
} from '../data/projects';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCategory
  >('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.filterCategory === selectedCategory);

  const showFlagshipInFilter =
    selectedCategory === 'All' ||
    selectedCategory === flagshipProject.filterCategory;

  const gridProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <>
      <PageMeta
        title="Projects | Thandolwami Mashele"
        description="Projects by Thandolwami Mashele spanning systems architecture, cloud infrastructure, cybersecurity and artificial intelligence."
      />

      <section className="bg-transparent pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-tech text-[#64CEFB]">PROJECTS</p>
            <h1 className="section-heading mt-4">
              Featured <span className="text-[#64CEFB]">work.</span>
            </h1>
            <p className="body-copy mt-6">
              A closer look at the systems I design and the decisions behind them.
            </p>
          </ScrollReveal>

          {projects.length > 1 && 
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {projectFilterCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-2 font-body text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#64CEFB] bg-[#64CEFB]/15 text-white'
                      : 'border-white/20 bg-black/45 text-[#E2E8F0]/80 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          }
          {showFlagshipInFilter && (
            <article className="group mt-14 border-t border-white/15 pt-12">
              <ScrollReveal>
                <div className="flex flex-wrap items-center gap-2 font-tech">
                  <span className="text-[#64CEFB]">Flagship Project</span>
                  <span aria-hidden="true" className="text-[#A8B5C7]">
                    /
                  </span>
                  <span className="text-[#A8B5C7]">
                    {flagshipProject.categoryLabel}
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.05em] text-white">
                      {flagshipProject.title}
                    </h2>
                    {flagshipProject.subtitle && (
                      <p className="mt-2 font-display text-xl font-medium text-[#A5E4FF]">
                        {flagshipProject.subtitle}
                      </p>
                    )}
                  </div>
                  <p className="font-tech text-[#A8B5C7]">
                    ROLE: <span className="text-white">{flagshipProject.role}</span>
                  </p>
                </div>
              </ScrollReveal>

              <ImageReveal delay={0.1} className="mt-8">
                <Link to={`/projects/${flagshipProject.slug}`} className="block">
                  <MediaSlot
                    src={flagshipProject.thumbnailUrl}
                    alt={flagshipProject.title}
                    aspectClass="aspect-[1348/560]"
                    label="FLAGSHIP CASE STUDY"
                    sublabel="Wide landscape visual slot — ready for supplied EcoTrack Mpumalanga screenshots."
                  />
                </Link>
              </ImageReveal>

              <ScrollReveal
                delay={0.14}
                className="mt-8 flex flex-col gap-6 bg-gradient-to-b from-black/40 to-transparent p-2 md:p-4 lg:flex-row lg:items-end lg:justify-between"
              >
                <p className="body-copy">{flagshipProject.shortDescription}</p>
                <Link
                  to={`/projects/${flagshipProject.slug}`}
                  className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 bg-black/70 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black whitespace-nowrap"
                >
                  <span>Explore case study</span>
                  <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            </article>
          )}

          {/* Supporting Projects Grid */}
          {gridProjects.length > 0 && (
            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/15 pt-14 md:grid-cols-2 lg:gap-12">
              {gridProjects.map((project, index) => (
                <ScrollReveal key={project.slug} delay={0.08 * (index % 2)}>
                  <article className="group flex h-full flex-col justify-between border-b border-white/15 bg-gradient-to-b from-black/35 via-black/20 to-transparent pb-8">
                    <div>
                      <ImageReveal delay={0.04}>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="mb-6 block"
                        >
                          <MediaSlot
                            src={project.thumbnailUrl}
                            alt={project.title}
                            aspectClass="aspect-[16/10]"
                            label={project.categoryLabel.toUpperCase()}
                            sublabel={`${project.role} · ${project.date}`}
                          />
                        </Link>
                      </ImageReveal>

                      <div className="flex items-center gap-2 font-tech">
                        <span className="text-[#64CEFB]">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true" className="text-[#A8B5C7]">
                          ·
                        </span>
                        <span className="text-[#A8B5C7]">{project.date}</span>
                      </div>

                      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#64CEFB] md:text-3xl">
                        <Link to={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h2>

                      <p className="body-copy mt-3">{project.shortDescription}</p>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4 pt-4">
                      <p className="font-tech text-[11px] text-[#A8B5C7]">
                        {project.technologies.join(' · ')}
                      </p>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-white hover:text-[#64CEFB] whitespace-nowrap"
                      >
                        <span>Case study</span>
                        <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
