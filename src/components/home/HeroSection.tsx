import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { ShinyText } from '../ShinyText';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToWork = () => {
    const target = document.getElementById('selected-work');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const anim = (delay: number, y = 24) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.75,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-screen min-h-[100svh] w-full flex-col justify-between bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pt-28 pb-14 lg:px-8 lg:pt-32 lg:pb-16">
        {/* Top Supporting Columns */}
        <motion.div
          {...anim(0.15, 14)}
          className="grid grid-cols-1 gap-4 font-body text-sm leading-relaxed text-[#E2E8F0] lg:grid-cols-2 lg:items-start lg:gap-8 lg:text-base"
        >
          <p className="max-w-[28rem]">{profile.heroTopLeft}</p>
          <div className="lg:text-right">
            <p>{profile.heroTopRightLine1}</p>
            <p className="text-[#A8B5C7]">{profile.heroTopRightLine2}</p>
          </div>
        </motion.div>

        {/* Central Focal Name & CTA */}
        <div className="my-auto flex flex-col items-center py-12 text-center md:py-16">
          <motion.p {...anim(0.28, 12)} className="mb-5 font-tech text-[#64CEFB]">
            {profile.heroEyebrow}
          </motion.p>

          <h1 className="flex flex-col items-center font-display font-bold leading-[0.9] tracking-[-0.065em] text-[clamp(2rem,11vw,4.75rem)] md:text-[clamp(4rem,10vw,8.5rem)]">
            <motion.span {...anim(0.42, 26)} className="block text-white">
              {profile.firstName}
            </motion.span>
            <motion.span {...anim(0.56, 26)} className="mt-1 block">
              <ShinyText
                text={profile.lastName}
                disabled={Boolean(prefersReducedMotion)}
              />
            </motion.span>
          </h1>

          <motion.p
            {...anim(0.75, 16)}
            className="mt-7 max-w-xl font-body text-base font-medium text-[#E2E8F0] md:mt-9 md:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.div {...anim(0.92, 14)} className="mt-9 md:mt-11">
            <button
              type="button"
              onClick={scrollToWork}
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/75 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#64CEFB]/60 hover:bg-black md:px-8 md:py-4 md:text-base whitespace-nowrap"
            >
              <span>Explore my work</span>
              <ArrowRight
                className="h-4 w-4 text-[#64CEFB] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>

        {/* Bottom spacer maintaining balanced hero framing */}
        <div className="h-6" aria-hidden="true" />
      </div>
    </section>
  );
}
