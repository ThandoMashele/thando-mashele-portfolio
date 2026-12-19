import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { flagshipProject, supportingProjects } from '../../data/projects';
import { ImageReveal } from '../ImageReveal';
import { MediaSlot } from '../MediaSlot';
import { ScrollReveal } from '../ScrollReveal';

export function FeaturedWorkSection() {
  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="border-t border-white/15 bg-transparent py-24 md:py-36 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-tech text-[#64CEFB]">02 / SELECTED WORK</p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="selected-work-heading" className="section-heading">
              Featured <span className="text-[#64CEFB]">work.</span>
            </h2>
            <p className="body-copy max-w-lg text-[#E2E8F0]">
              How can a provincial team follow a climate project from its first milestone to its environmental impact?
            </p>
          </div>
        </ScrollReveal>

        {/* Cinematic Flagship Feature: EcoTrack Mpumalanga */}
        <article className="group mt-16 border-t border-white/15 pt-12 md:mt-20 md:pt-16">
          <ScrollReveal>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-tech">
              <span className="text-[#64CEFB]">Flagship Project</span>
              <span aria-hidden="true" className="text-[#A8B5C7]">
                /
              </span>
              <span className="text-[#A8B5C7]">
                {flagshipProject.categoryLabel}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h3 className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.05em] text-white">
                  {flagshipProject.title}
                </h3>
                {flagshipProject.subtitle && (
                  <p className="mt-3 font-display text-xl font-medium text-[#A5E4FF] md:text-2xl">
                    {flagshipProject.subtitle}
                  </p>
                )}
              </div>

              <div className="space-y-1 font-tech text-[#A8B5C7] lg:col-span-4 lg:text-right">
                <p>
                  ROLE: <span className="text-white">{flagshipProject.role}</span>
                </p>
                <p>{flagshipProject.date}</p>
              </div>
            </div>
          </ScrollReveal>

          <ImageReveal delay={0.12} className="mt-10">
            <Link
              to={`/projects/${flagshipProject.slug}`}
              className="block focus-visible:outline-2 focus-visible:outline-[#64CEFB]"
            >
              <MediaSlot
                src={flagshipProject.thumbnailUrl}
                alt={`${flagshipProject.title} — ${flagshipProject.subtitle ?? ''}`}
                aspectClass="aspect-[1348/560]"
                label="FLAGSHIP CASE STUDY"
                sublabel="Wide landscape visual slot — ready for supplied EcoTrack Mpumalanga screenshots."
              />
            </Link>
          </ImageReveal>

          <ScrollReveal
            delay={0.16}
            className="mt-10 grid grid-cols-1 gap-8 bg-gradient-to-b from-black/40 to-transparent p-2 md:p-4 lg:grid-cols-12 lg:items-end"
          >
            <div className="space-y-4 lg:col-span-8">
              <p className="font-tech text-[#A8B5C7]">
                {flagshipProject.context}
              </p>
              {flagshipProject.fullDescription.map((para, idx) => (
                <p key={idx} className="body-copy">
                  {para}
                </p>
              ))}
              <p className="pt-2 font-tech text-[#A8B5C7]">
                {flagshipProject.technologies.join(' · ')}
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                to={`/projects/${flagshipProject.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black whitespace-nowrap"
              >
                <span>Explore case study</span>
                <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </article>

        {supportingProjects.length > 0 && <>
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/15 pt-14 md:grid-cols-2 lg:gap-12">
          {supportingProjects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={0.1 * (index % 2)}>
              <article className="group flex h-full flex-col justify-between border-b border-white/15 bg-gradient-to-b from-black/35 via-black/20 to-transparent pb-8">
                <div>
                  <ImageReveal delay={0.05}>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="mb-6 block focus-visible:outline-2 focus-visible:outline-[#64CEFB]"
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

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#64CEFB] md:text-3xl">
                    <Link to={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="body-copy mt-3 text-[#E2E8F0]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4">
                  <p className="font-tech text-[11px] text-[#A8B5C7]">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="flex items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-xs font-semibold text-[#E2E8F0] hover:text-[#64CEFB]"
                      >
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-xs font-semibold text-[#E2E8F0] hover:text-[#64CEFB]"
                      >
                        Live Demo
                      </a>
                    )}
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-white transition-colors hover:text-[#64CEFB] whitespace-nowrap"
                    >
                      <span>Case study</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.12} className="mt-12 flex justify-start">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-white transition-colors hover:text-[#64CEFB] md:text-base"
          >
            <span>View all projects</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </ScrollReveal></>}
      </div>
    </section>
  );
}
