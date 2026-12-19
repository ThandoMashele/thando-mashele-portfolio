import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollReveal';
import { profile } from '../data/profile';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const { email, linkedinUrl, githubUrl, cvUrl } = profile.contact;
  const hasAnyVerifiedMethod = Boolean(email || linkedinUrl || githubUrl || cvUrl);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <>
      <PageMeta
        title="Contact | Thandolwami Mashele"
        description="Connect with Thandolwami Mashele for graduate opportunities, technical collaborations, and conversations on cloud computing, cybersecurity and AI."
      />

      <section className="bg-transparent pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-tech text-[#64CEFB]">CONTACT</p>
            <h1 className="section-heading mt-4">
              Let&apos;s <span className="text-[#64CEFB]">connect.</span>
            </h1>
            <p className="body-copy mt-6 md:text-xl">
              Whether you&apos;re looking for an emerging technology
              professional, have a project in mind or simply want to exchange
              ideas, I&apos;d be happy to hear from you.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.08}
            className="mt-12 grid grid-cols-1 gap-6 border-y border-white/15 bg-black/30 px-2 py-6 sm:grid-cols-2 md:px-4"
          >
            <div>
              <p className="font-tech text-[#A8B5C7]">Location</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                {profile.location}
              </p>
            </div>
            <div>
              <p className="font-tech text-[#A8B5C7]">Availability</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#64CEFB]">
                {profile.availability}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.12}
            className="mt-12 divide-y divide-white/15 border-b border-white/15 bg-gradient-to-b from-black/30 to-transparent px-2 md:px-4"
          >
            {email && (
              <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-tech text-[#A8B5C7]">Email</p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-1 inline-block font-display text-xl font-semibold text-white transition-colors hover:text-[#64CEFB] md:text-2xl"
                  >
                    {email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 py-2 font-body text-xs font-semibold text-white transition-colors hover:border-[#64CEFB]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#64CEFB]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                  <span role="status" aria-live="polite" className="sr-only">
                    {copied ? 'Email address copied to clipboard.' : ''}
                  </span>
                </div>
              </div>
            )}

            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-7 transition-colors hover:text-[#64CEFB]"
              >
                <div>
                  <p className="font-tech text-[#A8B5C7]">LinkedIn</p>
                  <p className="mt-1 font-display text-xl font-semibold text-white group-hover:text-[#64CEFB] md:text-2xl">
                    Professional Profile
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#A8B5C7] group-hover:text-[#64CEFB]" aria-hidden="true" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-7 transition-colors hover:text-[#64CEFB]"
              >
                <div>
                  <p className="font-tech text-[#A8B5C7]">GitHub</p>
                  <p className="mt-1 font-display text-xl font-semibold text-white group-hover:text-[#64CEFB] md:text-2xl">
                    Repositories &amp; Code
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#A8B5C7] group-hover:text-[#64CEFB]" aria-hidden="true" />
              </a>
            )}

            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-7 transition-colors hover:text-[#64CEFB]"
              >
                <div>
                  <p className="font-tech text-[#A8B5C7]">Curriculum Vitae</p>
                  <p className="mt-1 font-display text-xl font-semibold text-white group-hover:text-[#64CEFB] md:text-2xl">
                    Download CV
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#A8B5C7] group-hover:text-[#64CEFB]" aria-hidden="true" />
              </a>
            )}

            {!hasAnyVerifiedMethod && (
              <div className="py-8">
                <p className="body-copy">
                  Direct contact links (email, LinkedIn, GitHub and public CV)
                  are configured centrally in{' '}
                  <code className="font-tech text-[#64CEFB] lowercase">
                    src/data/profile.ts
                  </code>{' '}
                  and will appear here once verified URLs are supplied.
                </p>
              </div>
            )}
          </ScrollReveal>

          <div className="mt-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#E2E8F0] transition-colors hover:text-[#64CEFB]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
