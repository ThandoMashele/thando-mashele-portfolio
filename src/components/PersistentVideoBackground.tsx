import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { profile } from '../data/profile';

export function PersistentVideoBackground() {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeSrc, setActiveSrc] = useState<string>(profile.heroVideoUrl);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState<boolean>(Boolean(prefersReducedMotion));

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      setIsPaused(true);
    } else if (!isPaused) {
      void video.play().catch(() => {
        // Autoplay may require user interaction on strict power-saving modes
      });
    }
  }, [prefersReducedMotion, isPaused, activeSrc]);

  const handleVideoError = () => {
    if (
      activeSrc !== profile.heroVideoFallbackUrl &&
      profile.heroVideoFallbackUrl
    ) {
      setActiveSrc(profile.heroVideoFallbackUrl);
    } else {
      setVideoFailed(true);
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video
        .play()
        .then(() => setIsPaused(false))
        .catch(() => setVideoFailed(true));
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <>
      {/* Layer 0: Fixed single-instance seamless animated video background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-black"
      >
        {!videoFailed && !prefersReducedMotion ? (
          <video
            key={activeSrc}
            ref={videoRef}
            src={activeSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            onError={handleVideoError}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-black" />
        )}
      </div>

      {/* Layer 1: Subtle dark readability overlay preserving video richness */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-black/45 bg-gradient-to-b from-black/40 via-black/30 to-black/65"
      />

      {/* Layer 3: Global persistent video pause/resume control */}
      {!videoFailed && !prefersReducedMotion && (
        <div className="fixed right-5 bottom-5 z-30 md:right-8 md:bottom-8">
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={
              isPaused
                ? 'Resume background motion video'
                : 'Pause background motion video'
            }
            aria-pressed={isPaused}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-black/65 px-3.5 py-2 font-tech text-[11px] tracking-[0.1em] text-[#E2E8F0] backdrop-blur-md transition-colors duration-200 hover:border-[#64CEFB]/60 hover:bg-black/85 hover:text-white"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#64CEFB]" aria-hidden="true" />
                <span>Play motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#64CEFB]" aria-hidden="true" />
                <span>Pause motion</span>
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
}
