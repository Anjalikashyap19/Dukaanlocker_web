import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Footer from './Footer';
import DownloadQrWidget from './DownloadQrWidget';
import { ComingSoonProvider } from '../context/ComingSoonContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

  // ── Lenis Smooth Scroll + GSAP Integration ──────────────────────────
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const gsapTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(gsapTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.__lenis = null;
      gsap.ticker.remove(gsapTicker);
      lenis.destroy();
    };
  }, []);

  // ── Scroll to top on route change & initialize reveal animations ───
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    // Safeguard: Ensure all reveal elements become visible smoothly
    const timer = setTimeout(() => {
      const targets = document.querySelectorAll('.reveal:not(.is-visible), .reveal-stagger:not(.is-visible)');
      if (!targets.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px 100px 0px' }
      );

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 200 && rect.bottom > -100) {
          el.classList.add('is-visible');
        } else {
          observer.observe(el);
        }
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [pathname]);

  // ── Keep the fixed graphite theme ───────────────────────────────────
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
  }, []);

  return (
    <ComingSoonProvider>
      <div className="min-h-screen bg-background text-foreground">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <main id="main-content" key={pathname} className="animate-page-in">
          <Outlet />
        </main>
        <Footer />
        <DownloadQrWidget />
      </div>
    </ComingSoonProvider>
  );
}
