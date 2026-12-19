import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { primaryNavLinks } from '../data/navigation';
import { profile } from '../data/profile';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/15 bg-gradient-to-t from-black/75 via-black/40 to-transparent">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <BrandLogo />
            <p className="max-w-xs text-sm leading-relaxed text-[#A8B5C7]">
              {profile.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 font-body text-sm font-semibold">
            {primaryNavLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-[#E2E8F0]/80 transition-colors hover:text-[#64CEFB] whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
            {profile.contact.githubUrl && (
              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2E8F0]/80 transition-colors hover:text-[#64CEFB] whitespace-nowrap shrink-0"
              >
                GitHub
              </a>
            )}
            {profile.contact.linkedinUrl && (
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E2E8F0]/80 transition-colors hover:text-[#64CEFB] whitespace-nowrap shrink-0"
              >
                LinkedIn
              </a>
            )}
            {profile.contact.email && (
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-[#E2E8F0]/80 transition-colors hover:text-[#64CEFB] whitespace-nowrap shrink-0"
              >
                Email
              </a>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-4 py-2 font-tech text-[11px] text-[#E2E8F0] transition-colors hover:border-[#64CEFB]/60 hover:bg-black/75 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#64CEFB]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 font-tech text-[11px] text-[#A8B5C7] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {profile.fullName}.</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
