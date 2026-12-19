import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ImageReveal } from '../components/ImageReveal';
import { MediaSlot } from '../components/MediaSlot';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { projects } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl bg-transparent px-6 pt-36 pb-24 lg:px-8">
        <PageMeta title="Project Not Found | Thandolwami Mashele" />
        <h1 className="section-heading">Project not found.</h1>
        <p className="body-copy mt-4">
          The requested case study could not be located.
        </p>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 font-body text-sm font-semibold text-[#64CEFB] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>
      </section>
    );
  }

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <PageMeta
        title={`${project.title} | Thandolwami Mashele`}
        description={project.shortDescription}
      />

      <article className="bg-transparent pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#E2E8F0]/80 transition-colors hover:text-[#64CEFB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All projects</span>
          </Link>

          <ScrollReveal className="mt-8">
            <p className="font-tech text-[#64CEFB]">{project.categoryLabel}</p>
            <h1 className="section-heading mt-4">{project.title}</h1>
            {project.subtitle && (
              <p className="mt-3 font-display text-xl font-medium text-[#A5E4FF] md:text-2xl">
                {project.subtitle}
              </p>
            )}
          </ScrollReveal>

          {/* Metadata summary strip */}
          <ScrollReveal
            delay={0.08}
            className="mt-10 grid grid-cols-1 gap-6 border-y border-white/15 bg-black/30 px-2 py-6 sm:grid-cols-3 md:px-4"
          >
            <div>
              <p className="font-tech text-[#A8B5C7]">Role</p>
              <p className="mt-1.5 font-body text-sm font-semibold text-white">
                {project.role}
              </p>
            </div>
            <div>
              <p className="font-tech text-[#A8B5C7]">Timeline / Context</p>
              <p className="mt-1.5 font-body text-sm font-semibold text-white">
                {project.date}
              </p>
            </div>
            <div>
              <p className="font-tech text-[#A8B5C7]">Focus &amp; Stack</p>
              <p className="mt-1.5 font-body text-sm text-[#E2E8F0]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </ScrollReveal>

          <ImageReveal delay={0.12} className="mt-12">
            <a href={project.thumbnailUrl ?? undefined} target="_blank" rel="noopener noreferrer"><MediaSlot
              src={project.thumbnailUrl}
              alt={project.slug === 'ecotrack-mpumalanga' ? 'Demo mine dashboard showing four emissions gauges and critical alerts' : project.title}
              aspectClass="aspect-[1348/560]"
              label="CASE STUDY VISUAL"
              sublabel="Ready for verified project screenshot when supplied."
            /></a>
          </ImageReveal>
          {project.screenshots.length > 0 && <section className="mt-8 space-y-10">
            <p className="text-[#A5E4FF]">Prototype screens · Demonstration data. Open any screenshot for the full-size view.</p>
            {[{src:project.thumbnailUrl!,alt:'Site emissions dashboard',caption:'Inspect a site. Four gauges show which readings cross the demo thresholds.'}, ...project.screenshots].map((shot,i) =>
              <figure key={shot.src}>
                {i>0 && <a href={shot.src} target="_blank" rel="noopener noreferrer"><img className="w-full rounded-2xl" src={shot.src} alt={shot.alt} width="1348" height="560" loading="lazy"/></a>}
                <figcaption className="body-copy mt-4 max-w-3xl">{shot.caption}</figcaption>
              </figure>)}
          </section>}

          <div className="mt-14 space-y-12 bg-gradient-to-b from-black/35 via-black/25 to-transparent p-2 md:p-6">
            <ScrollReveal>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Overview &amp; context
              </h2>
              <p className="mt-3 font-tech text-[#A8B5C7]">{project.context}</p>
              <div className="mt-4 space-y-4">
                {project.fullDescription.map((para, idx) => (
                  <p key={idx} className="body-copy">
                    {para}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            {project.problemStatement && (
              <ScrollReveal className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  The problem
                </h2>
                <p className="body-copy mt-4">{project.problemStatement}</p>
              </ScrollReveal>
            )}

            {project.solution && (
              <ScrollReveal className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  The proposed solution
                </h2>
                <p className="body-copy mt-4">{project.solution}</p>
              </ScrollReveal>
            )}

            {project.personalContributions &&
              project.personalContributions.length > 0 && (
                <ScrollReveal className="border-t border-white/15 pt-10">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    Personal contributions
                  </h2>
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-[1.65] text-[#E2E8F0]">
                    {project.personalContributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ScrollReveal>
              )}

            {project.functionalityBreakdown && (
              <ScrollReveal className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Implementation scope &amp; verification
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div className="border-t border-[#64CEFB]/50 bg-black/40 p-5">
                    <h3 className="font-tech text-[#64CEFB]">
                      Tested functionality
                    </h3>
                    <ul className="mt-3 space-y-2 font-body text-sm text-[#E2E8F0]">
                      {project.functionalityBreakdown.tested.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-white/30 bg-black/40 p-5">
                    <h3 className="font-tech text-white">
                      Seed-data demonstration
                    </h3>
                    <ul className="mt-3 space-y-2 font-body text-sm text-[#E2E8F0]">
                      {project.functionalityBreakdown.demonstrated.map(
                        (item) => (
                          <li key={item}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>
                  <div className="border-t border-white/15 bg-black/40 p-5">
                    <h3 className="font-tech text-[#A8B5C7]">
                      Proposed future scope
                    </h3>
                    <ul className="mt-3 space-y-2 font-body text-sm text-[#E2E8F0]">
                      {project.functionalityBreakdown.proposed.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {project.challengesAndDecisions &&
              project.challengesAndDecisions.length > 0 && (
                <ScrollReveal className="border-t border-white/15 pt-10">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    Challenges &amp; engineering decisions
                  </h2>
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-[1.65] text-[#E2E8F0]">
                    {project.challengesAndDecisions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ScrollReveal>
              )}

            {project.limitationsAndScope &&
              project.limitationsAndScope.length > 0 && (
                <ScrollReveal className="border-t border-white/15 pt-10">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    Scope &amp; limitations
                  </h2>
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-[1.65] text-[#E2E8F0]">
                    {project.limitationsAndScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ScrollReveal>
              )}

            {project.lessonsLearned && project.lessonsLearned.length > 0 && (
              <ScrollReveal className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Lessons learned
                </h2>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-[1.65] text-[#E2E8F0]">
                  {project.lessonsLearned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ScrollReveal>
            )}

            {(project.githubUrl ||
              project.liveUrl ||
              project.documentationUrl) && (
              <ScrollReveal className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Links &amp; documentation
                </h2>
                <div className="mt-4 flex flex-wrap gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2.5 font-body text-sm font-semibold text-white hover:border-[#64CEFB]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2.5 font-body text-sm font-semibold text-white hover:border-[#64CEFB]"
                    >
                      <span>Live Demonstration</span>
                      <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                    </a>
                  )}
                  {project.documentationUrl && (
                    <a
                      href={project.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2.5 font-body text-sm font-semibold text-white hover:border-[#64CEFB]"
                    >
                      <span>Documentation</span>
                      <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </ScrollReveal>
            )}

            {/* Next project */}
            {nextProject && nextProject.slug !== project.slug && (
              <div className="border-t border-white/15 pt-12">
                <p className="font-tech text-[#A8B5C7]">Next project</p>
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group mt-3 inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#64CEFB] md:text-4xl"
                >
                  <span>{nextProject.title}</span>
                  <ArrowRight
                    className="h-5 w-5 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
