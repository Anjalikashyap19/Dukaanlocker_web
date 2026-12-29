import { ArrowRight, Play, ShieldCheck, Lock, BellRing } from 'lucide-react';
import { useComingSoon } from '../context/ComingSoonContext';

export default function HomePlatformSection({ onComingSoon }) {
  const openComingSoon = useComingSoon();

  const handleGetStarted = () => {
    const trigger = onComingSoon || openComingSoon;
    if (trigger) {
      trigger({
        title: 'Get Started — Coming Soon',
        description:
          'We are actively building the DukaanLocker onboarding experience and it will be available in a future release.',
      });
    }
  };

  const handleWatchDemo = () => {
    const introSection = document.getElementById('intro-video');
    if (introSection) {
      introSection.scrollIntoView({ behavior: 'smooth' });
      const videoEl = introSection.querySelector('video');
      if (videoEl) {
        if (videoEl.ended) {
          videoEl.currentTime = 0;
        }
        videoEl.play().catch(() => {});
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-background py-20 md:py-28 transition-colors duration-300"
      aria-label="Platform Overview"
    >
      {/* ── Background visual (tablet and up) with a left scrim so text stays clear ── */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <img
          src="/secure-docs-locker-light.svg"
          alt=""
          className="h-full w-full object-cover object-right dark:hidden"
        />
        <img
          src="/secure-docs-locker.svg"
          alt=""
          className="hidden h-full w-full object-cover object-right dark:block"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,var(--background)_48%,transparent_74%)]" />
      </div>

      {/* Bottom blend into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />

      {/* ── Main Content ── */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-8">
        <div className="max-w-[560px] md:max-w-[640px] lg:max-w-[560px] xl:max-w-[640px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-ink-soft backdrop-blur-md shadow-soft">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span>AI-powered compliance for small shops</span>
          </div>

          {/* Main Heading */}
          <h1 className="mt-6 font-display text-[1.85rem] sm:text-[2.4rem] md:text-5xl lg:text-[2.75rem] xl:text-[3rem] font-semibold tracking-tight text-ink leading-[1.12]">
            One Platform for{' '}
            <span className="block text-highlight">Business Documents,</span>{' '}
            <span className="block">Compliance &amp; Renewals</span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-base sm:text-lg text-ink-soft leading-relaxed">
            Helping small businesses manage licenses, registrations, documents,
            expiry dates and renewals from one secure workspace.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={handleGetStarted}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm sm:text-base font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={handleWatchDemo}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm sm:text-base font-semibold text-ink shadow-soft hover:bg-secondary hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              <Play className="h-4 w-4 text-highlight fill-highlight transition-transform duration-200 group-hover:scale-110" />
              Watch Demo
            </button>
          </div>

          {/* Trust Information */}
          <div className="mt-10 flex flex-wrap items-center gap-y-2.5 gap-x-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-highlight shrink-0" />
              <span>Secure document storage</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-highlight shrink-0" />
              <span>Protected business data</span>
            </div>
            <div className="flex items-center gap-2">
              <BellRing className="h-4 w-4 text-highlight shrink-0" />
              <span>Smart renewal reminders</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
