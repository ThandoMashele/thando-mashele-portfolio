import { ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  completedCertifications,
  educationEntries,
  ongoingLearningFocus,
} from '../data/education';
import { experienceEntries } from '../data/experience';
import { profile } from '../data/profile';

export function ExperiencePage() {
  return (
    <>
      <PageMeta
        title="Experience | Thandolwami Mashele"
        description="Explore the professional experience of Thandolwami Mashele, a BCom Information Systems (Cum Laude) graduate from the University of Johannesburg."
      />

      <section className="bg-transparent pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-tech text-[#64CEFB]">EXPERIENCE</p>
            <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="section-heading">
                  Experience<span className="text-[#64CEFB]">.</span>
                </h1>
                <p className="body-copy mt-6">
                  The experiences, projects and learning opportunities that have
                  shaped my technical journey.
                </p>
              </div>

              {profile.contact.cvUrl && (
                <a
                  href={profile.contact.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 bg-black/70 px-6 py-3 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black whitespace-nowrap"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="h-4 w-4 text-[#64CEFB]" aria-hidden="true" />
                </a>
              )}
            </div>
          </ScrollReveal>

          {/* Experience Timeline */}
          <div className="relative mt-16 border-l border-white/20 pl-6 md:pl-10">
            <div className="space-y-14">
              {experienceEntries.map((entry, idx) => (
                <ScrollReveal key={entry.id} delay={0.08 * idx}>
                  <article className="relative bg-gradient-to-r from-black/35 to-transparent p-3 md:p-5">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-[#64CEFB] bg-black md:-left-[45px]"
                    />

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-4">
                        <p className="font-tech text-[#A8B5C7]">
                          {entry.date} · {entry.engagementType}
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                          {entry.organisation}
                        </h2>
                        <p className="mt-1 font-tech text-[#64CEFB]">
                          {entry.role}
                        </p>
                      </div>

                      <div className="space-y-4 lg:col-span-8">
                        <p className="body-copy">{entry.description}</p>

                        {entry.highlights && entry.highlights.length > 0 && (
                          <ul className="list-disc space-y-1.5 pl-5 font-body text-sm leading-relaxed text-[#E2E8F0]">
                            {entry.highlights.map((highlight) => (
                              <li key={highlight}>{highlight}</li>
                            ))}
                          </ul>
                        )}

                        {entry.id === 'mwr-internship-2026' &&
                          profile.contact.mwrJournalUrl && (
                            <a
                              href={profile.contact.mwrJournalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-[#64CEFB] hover:underline"
                            >
                              <span>MWR Cybersecurity Journal</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <ScrollReveal className="mt-24 border-t border-white/15 pt-16">
            <h2 className="section-heading text-3xl md:text-5xl">
              Education<span className="text-[#64CEFB]">.</span>
            </h2>
            <div className="mt-10 divide-y divide-white/15 border-y border-white/15 bg-black/25">
              {educationEntries.map((edu) => (
                <div
                  key={edu.id}
                  className="grid grid-cols-1 gap-4 px-2 py-8 md:grid-cols-12 md:px-4"
                >
                  <div className="md:col-span-4">
                    <p className="font-tech text-[#64CEFB]">{edu.status}</p>
                    <p className="mt-2 font-display text-lg font-semibold text-white">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {edu.qualification}
                    </h3>
                    <p className="body-copy mt-2">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Completed Certifications (shown only when verified) */}
          {completedCertifications.length > 0 && (
            <ScrollReveal className="mt-24 border-t border-white/15 pt-16">
              <h2 className="section-heading text-3xl md:text-5xl">
                Certifications<span className="text-[#64CEFB]">.</span>
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {completedCertifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="border-t border-white/20 bg-black/30 p-6"
                  >
                    <p className="font-tech text-[#64CEFB]">{cert.dateEarned}</p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {cert.name}
                    </h3>
                    <p className="mt-1 font-body text-sm text-[#A8B5C7]">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Current Learning Focus */}
          <ScrollReveal className="mt-20 border-t border-white/15 pt-14">
            <h2 className="font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
              Current technical focus &amp; preparation
            </h2>
            <ul className="mt-4 space-y-2 font-body text-base text-[#E2E8F0]">
              {ongoingLearningFocus.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
