import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { primaryNavLinks } from '../data/navigation';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-black/65 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-black/60 via-black/20 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <BrandLogo />

          {/* Desktop pill navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 rounded-full border border-white/20 bg-black/55 px-6 py-2.5 backdrop-blur-md"
          >
            {primaryNavLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex items-center gap-1 font-body text-sm md:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'text-white'
                      : 'text-[#E2E8F0]/85 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.isExternalIndicator && (
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        active ? 'text-[#64CEFB]' : 'text-[#A8B5C7]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  {active && (
                    <span
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#64CEFB]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:border-[#64CEFB]/60 hover:bg-black/80 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-xl px-6 py-4 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <BrandLogo onClick={() => setMobileMenuOpen(false)} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  menuToggleRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-[#64CEFB]/60"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="mt-12 flex flex-1 flex-col justify-center gap-3"
            >
              {primaryNavLinks.map((item, idx) => {
                const active = isLinkActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.3,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold tracking-tight transition-colors ${
                        active
                          ? 'text-[#64CEFB]'
                          : 'text-white/85 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.isExternalIndicator && (
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-6 pb-4 font-tech text-[#A8B5C7]">
              South Africa · Open to opportunities
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
