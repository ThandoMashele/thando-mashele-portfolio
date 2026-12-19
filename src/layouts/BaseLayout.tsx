import { type ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { PersistentVideoBackground } from '../components/PersistentVideoBackground';

interface BaseLayoutProps {
  children: ReactNode;
}

export function BaseLayout({ children }: BaseLayoutProps) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-black text-[#E2E8F0]">
      {/* Layer 0, Layer 1 & Layer 3 Global Control — mounted once outside route transitions */}
      <PersistentVideoBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#64CEFB] focus:px-4 focus:py-2 focus:font-body focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      {/* Layer 3: Persistent Navigation */}
      <Header />

      {/* Layer 2: Scrollable Foreground Content with keyed route transitions */}
      <div className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          <motion.main
            id="main-content"
            key={pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex-1"
          >
            {children}
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  );
}
