import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { homepageAboutCopy, profile } from '../../data/profile';
import { ImageReveal } from '../ImageReveal';
import { MediaSlot } from '../MediaSlot';
import { ScrollReveal } from '../ScrollReveal';

export function IntroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="border-t border-white/15 bg-transparent py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          {profile.portraitUrl && <ImageReveal className="lg:col-span-5">
            <MediaSlot
              src={profile.portraitUrl}
              alt={profile.portraitAlt}
              variant="portrait"
              aspectClass="aspect-[4/5]"
              label="PORTRAIT"
              sublabel="Configured in profile.ts — ready for supplied professional photograph in public/portraits/."
              className="w-full"
            />
          </ImageReveal>}

          {/* Copy Column with subtle localised readability scrim */}
          <div className="rounded-sm bg-gradient-to-b from-black/35 via-black/25 to-transparent p-1 md:p-4 lg:col-span-10 max-w-3xl">
            <ScrollReveal>
              <p className="font-tech text-[#64CEFB]">
                {homepageAboutCopy.label}
              </p>
              <h2 id="intro-heading" className="section-heading mt-4">
                Where business
                <br />
                meets <span className="text-[#64CEFB]">technology.</span>
              </h2>
            </ScrollReveal>

            <div className="mt-8 space-y-5">
              {homepageAboutCopy.paragraphs.map((paragraph, index) => (
                <ScrollReveal key={index} delay={0.08 * (index + 1)}>
                  <p className="body-copy">{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.3} className="mt-10">
              <Link
                to={homepageAboutCopy.ctaHref}
                className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-white transition-colors hover:text-[#64CEFB] md:text-base"
              >
                <span>{homepageAboutCopy.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
