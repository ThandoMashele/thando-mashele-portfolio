import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ImageReveal } from '../components/ImageReveal';
import { MediaSlot } from '../components/MediaSlot';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { educationEntries } from '../data/education';
import { profile } from '../data/profile';
import { technicalToolkit } from '../data/skills';

const approachPrinciples = [
  {
    title: 'Understanding the underlying business problem',
    detail:
      'Every technical system serves an organisational context. I start by clarifying operational goals, constraints and stakeholder needs.',
  },
  {
    title: 'Designing practical technical solutions',
    detail:
      'Translating requirements into structured architectures with clear boundaries, maintainable components and realistic delivery scope.',
  },
  {
    title: 'Considering security throughout development',
    detail:
      'Treating identity, access control and data integrity as foundational design concerns rather than late-stage additions.',
  },
  {
    title: 'Learning through hands-on implementation',
    detail:
      'Building multi-tier cloud workloads, serverless patterns and documented cybersecurity exercises to test concepts in practice.',
  },
  {
    title: 'Collaborating with others',
    detail:
      'Working across multidisciplinary teams, from a nine-member final-year BCom Information Systems project to collaborative hackathon sprints.',
  },
  {
    title: 'Documenting technical work',
    detail:
      'Producing clear system and user documentation so architectures remain understandable, reproducible and ready for handover.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About | Thandolwami Mashele"
        description="Learn about Thandolwami Mashele, a BCom Information Systems (Cum Laude) graduate from the University of Johannesburg focused on cloud computing, cybersecurity and AI."
      />

      <section className="bg-transparent pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-tech text-[#64CEFB]">ABOUT</p>
            <h1 className="section-heading mt-4">
              About <span className="text-[#64CEFB]">me.</span>
            </h1>
            <p className="body-copy mt-6 max-w-3xl text-lg md:text-2xl">
              I&apos;m interested in the space where business, technology and
              security intersect.
            </p>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {profile.portraitUrl && <ImageReveal className="lg:col-span-5">
              <MediaSlot
                src={profile.portraitUrl}
                alt={profile.portraitAlt}
                variant="portrait"
                aspectClass="aspect-[4/5]"
                label="PORTRAIT"
                sublabel="Ready for supplied professional photograph in public/portraits/."
              />
            </ImageReveal>}

            <div className="space-y-10 bg-gradient-to-b from-black/35 via-black/20 to-transparent p-2 md:p-4 lg:col-span-10 max-w-3xl">
              <ScrollReveal>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Personal introduction
                </h2>
                <div className="mt-4 space-y-4">
                  <p className="body-copy">
                    I&apos;m Thandolwami Mashele. I graduated Cum Laude with a BCom Information Systems from the University of Johannesburg and have been admitted to BComHons Information Systems. My interests include cloud computing, artificial intelligence and cybersecurity.
                  </p>
                  <p className="body-copy">
                    My academic and practical path bridges business
                    understanding with systems architecture, cloud development
                    and defensive security learning.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.08} className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  My journey
                </h2>
                <p className="body-copy mt-4">
                  My BCom Information Systems degree taught me how
                  organisations operate, manage data and coordinate processes.
                  Through final-year system architecture work on EcoTrack
                  Mpumalanga, collaborative problem solving at the Vodacom
                  Hackathon, and hands-on cybersecurity internship experience
                  at MWR, that foundation has steadily evolved toward cloud
                  infrastructure and security engineering.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.12} className="border-t border-white/15 pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  Looking ahead
                </h2>
                <p className="body-copy mt-4">
                  Over the long term, my ambition is to deepen expertise in
                  securing cloud infrastructure and artificial intelligence
                  systems—with the goal of eventually establishing a Cloud and
                  AI Security consultancy that helps organisations adopt
                  intelligent systems responsibly and securely.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* How I approach technology */}
          <ScrollReveal className="mt-24 border-t border-white/15 pt-16">
            <h2 className="section-heading text-3xl md:text-5xl">
              How I approach <span className="text-[#64CEFB]">technology.</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {approachPrinciples.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-white/15 bg-gradient-to-b from-black/30 to-transparent pt-6 pb-2"
                >
                  <p className="font-tech tabular-nums text-[#64CEFB]">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#E2E8F0]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Education */}
          <ScrollReveal className="mt-24 border-t border-white/15 pt-16">
            <h2 className="section-heading text-3xl md:text-5xl">
              Education<span className="text-[#64CEFB]">.</span>
            </h2>
            <div className="mt-10 divide-y divide-white/15 border-y border-white/15 bg-black/25">
              {educationEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="grid grid-cols-1 gap-4 px-2 py-8 md:grid-cols-12 md:px-4"
                >
                  <div className="md:col-span-4">
                    <p className="font-tech text-[#64CEFB]">{entry.status}</p>
                    <p className="mt-2 font-display text-lg font-semibold text-white">
                      {entry.institution}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {entry.qualification}
                    </h3>
                    <p className="body-copy mt-2">{entry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Technical Toolkit */}
          <ScrollReveal className="mt-24 border-t border-white/15 pt-16">
            <h2 className="section-heading text-3xl md:text-5xl">
              Technical <span className="text-[#64CEFB]">toolkit.</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {technicalToolkit.map((group) => (
                <div
                  key={group.category}
                  className="border-t border-white/20 bg-black/30 p-6"
                >
                  <h3 className="font-tech text-[#64CEFB]">{group.category}</h3>
                  <ul className="mt-4 space-y-2 font-body text-sm text-[#E2E8F0]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-20 border-t border-white/15 pt-12">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black"
            >
              <span>Explore my work</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
