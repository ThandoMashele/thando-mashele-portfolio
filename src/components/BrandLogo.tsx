import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

interface BrandLogoProps {
  onClick?: () => void;
}

export function BrandLogo({ onClick }: BrandLogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#64CEFB] focus-visible:outline-offset-4 rounded-full whitespace-nowrap shrink-0"
      aria-label={`${profile.fullName} — Home`}
    >
      <span
        className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <span className="h-3 w-3 rounded-full bg-white" />
      </span>
      <span className="text-[13px] sm:text-base font-semibold tracking-tight text-white">
        {profile.brandName}
      </span>
    </Link>
  );
}
