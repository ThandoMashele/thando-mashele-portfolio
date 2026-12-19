import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { homepageContactCopy, profile } from '../../data/profile';
import { ScrollReveal } from '../ScrollReveal';

export function ContactSection() {
  const { email, linkedinUrl, githubUrl, cvUrl } = profile.contact;

  return (
    <section
      aria-labelledby="contact-heading"
      className="border-t border-white/15 bg-transparent py-24 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-tech text-[#64CEFB]">
            {homepageContactCopy.label}
          </p>
          <h2 id="contact-heading" className="section-heading mt-4">
            Let&apos;s <span className="text-[#64CEFB]">connect.</span>
          </h2>
          <p className="body-copy mt-6 md:text-xl">
            {homepageContactCopy.supportingCopy}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.12} className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#64CEFB] hover:bg-black md:text-base"
          >
            <span>Open contact details</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-6 py-3.5 font-body text-sm font-semibold text-[#E2E8F0] transition-colors hover:border-[#64CEFB]/60 hover:text-white"
            >
              <span>{email}</span>
            </a>
          )}

          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 font-body text-sm font-semibold text-[#E2E8F0] transition-colors hover:text-[#64CEFB]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 font-body text-sm font-semibold text-[#E2E8F0] transition-colors hover:text-[#64CEFB]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 font-body text-sm font-semibold text-[#E2E8F0] transition-colors hover:text-[#64CEFB]"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
