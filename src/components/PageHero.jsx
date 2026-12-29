import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageHero({
  badge,
  title,
  highlight,
  subtitle,
  illuminatedLine,
  containerMaxWidth = 'max-w-3xl',
  compact = false,
  children,
}) {
  return (
    <section
      className={`relative overflow-hidden animate-fade-in-blur ${
        compact ? 'pt-24 pb-5 lg:pt-28 lg:pb-6' : 'pt-28 pb-10 lg:pt-32 lg:pb-12'
      }`}
    >
      <div className={`mx-auto ${containerMaxWidth} px-4 text-center`}>
        {compact ? (
          <div className="mb-7 flex justify-start">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold tracking-wide text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-x-0.5 hover:opacity-95"
              style={{ background: 'var(--gradient-brand)' }}
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="mb-4">
            <Link
              to="/"
              className="text-xs font-semibold text-brand transition-colors hover:text-ink"
            >
              &larr; Back to Home
            </Link>
          </div>
        )}
        {badge && (
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand backdrop-blur dark:bg-brand-soft/10 animate-slide-up-fade" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            {badge}
          </div>
        )}
        <h1
          className={`mt-3 font-display font-extrabold leading-[1.08] tracking-tight text-ink sm:mt-4 animate-slide-up-fade ${
            compact ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
          }`}
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          {title} {highlight && <span className="gradient-text hero-gradient-sweep">{highlight}</span>}
        </h1>
        {subtitle && (
          <p
            className={`mx-auto max-w-2xl text-ink-soft animate-slide-up-fade ${
              compact
                ? 'mt-2.5 text-sm sm:text-base'
                : 'mt-4 text-base sm:text-lg'
            }`}
            style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
          >
            {subtitle}
          </p>
        )}
        {illuminatedLine && (
          <div className="mt-5 animate-slide-up-fade" style={{ animationDelay: '0.35s', animationFillMode: 'both' }}>
            {illuminatedLine}
          </div>
        )}
        {children && (
          <div className={`${illuminatedLine ? 'mt-5' : 'mt-6'} flex flex-wrap items-center justify-center gap-3 animate-slide-up-fade`} style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
