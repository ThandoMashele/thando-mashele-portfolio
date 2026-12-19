import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaSlotProps {
  src: string | null;
  alt: string;
  aspectClass?: string;
  label: string;
  sublabel?: string;
  variant?: 'portrait' | 'landscape';
  className?: string;
}

/**
 * Renders a real supplied asset when configured, or an understated,
 * translucent editorial frame allowing the persistent video to breathe subtly.
 */
export function MediaSlot({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  label,
  sublabel,
  variant = 'landscape',
  className = '',
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div
        className={`relative overflow-hidden border border-white/15 bg-black/40 ${aspectClass} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-b from-black/45 via-black/35 to-black/65 p-6 md:p-8 ${aspectClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: variant === 'portrait' ? '48px 48px' : '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-tech text-[#64CEFB]">{label}</span>
        <ImageOff className="h-4 w-4 text-white/35" aria-hidden="true" />
      </div>

      <div className="relative z-10 mt-auto max-w-md space-y-2">
        <p className="font-display text-lg font-semibold tracking-tight text-white">
          {variant === 'portrait' ? 'Portrait asset slot' : 'Project visual slot'}
        </p>
        {sublabel && (
          <p className="text-sm leading-relaxed text-[#A8B5C7]">{sublabel}</p>
        )}
      </div>
    </div>
  );
}
