import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ARTICLES, PageRoute } from './data/siteData';
import { EASE_OUT } from './components/Motion';
import { FloatingWhatsAppButton, Navbar } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ApproachPage } from './pages/ApproachPage';
import { InsightsPage } from './pages/InsightsPage';
import { ArticlePage } from './pages/ArticlePage';
import { ContactPage } from './pages/ContactPage';

interface RouteState {
  route: PageRoute;
  param?: string;
  key: number;
}

export function App() {
  const [state, setState] = useState<RouteState>({
    route: 'home',
    param: undefined,
    key: 0,
  });

  const exitScrollRef = useRef<number>(0);
  const pendingScrollTargetRef = useRef<string | undefined>(undefined);

  const handleNavigate = (nextRoute: PageRoute, sectionOrSlug?: string) => {
    if (nextRoute === state.route && sectionOrSlug) {
      const el = document.getElementById(sectionOrSlug);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    if (nextRoute === state.route && !sectionOrSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    exitScrollRef.current = window.scrollY;
    pendingScrollTargetRef.current =
      nextRoute === 'services' && sectionOrSlug
        ? `practice-${sectionOrSlug}`
        : nextRoute === 'home' && sectionOrSlug
          ? sectionOrSlug
          : undefined;

    setState((prev) => ({
      route: nextRoute,
      param: nextRoute === 'article' ? sectionOrSlug : undefined,
      key: prev.key + 1,
    }));
  };

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [state.key]);

  useEffect(() => {
    const targetId = pendingScrollTargetRef.current;
    if (!targetId) return;
    pendingScrollTargetRef.current = undefined;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 320);
    return () => window.clearTimeout(timer);
  }, [state.key]);

  const renderPage = () => {
    switch (state.route) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'approach':
        return <ApproachPage onNavigate={handleNavigate} />;
      case 'insights':
        return <InsightsPage onNavigate={handleNavigate} />;
      case 'article':
        return (
          <ArticlePage
            slug={state.param || ARTICLES[0].slug}
            onNavigate={handleNavigate}
          />
        );
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F7F1E7] text-[#1D2122] overflow-x-clip">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={state.key}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.26, ease: EASE_OUT },
            }}
            exit={{
              opacity: 0,
              position: 'fixed',
              top: -exitScrollRef.current,
              left: 0,
              right: 0,
              zIndex: 30,
              pointerEvents: 'none',
              transition: { duration: 0.25, ease: EASE_OUT },
            }}
            className="w-full bg-[#F7F1E7]"
          >
            <Navbar activeRoute={state.route} onNavigate={handleNavigate} />
            <main>{renderPage()}</main>
          </motion.div>
        </AnimatePresence>
        <FloatingWhatsAppButton />
      </div>
    </MotionConfig>
  );
}

export default App;
