import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta(
    'Page Not Found — DukaanLocker',
    'The page you are looking for does not exist. Go back to the DukaanLocker Home page.'
  );

  return (
    <section className="relative isolate flex min-h-[68vh] items-center overflow-hidden pt-28 pb-16 sm:min-h-[72vh] sm:pb-20">
      {/* Soft gold glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-3xl px-4 text-center">
        <div className="inline-flex items-center rounded-full border border-brand/25 bg-brand-soft/40 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand backdrop-blur">
          Error 404
        </div>

        <div className="mt-5 flex justify-center sm:mt-6" aria-hidden="true">
          <span className="select-none font-display text-[7rem] font-extrabold leading-none tracking-tight gradient-text sm:text-[10rem]">
            404
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
          This page is not in the <span className="text-brand">locker</span>
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
          The address may be wrong, or the page has moved. Go back to Home to find what you need.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-95 sm:w-auto"
            style={{ background: 'var(--gradient-brand)' }}
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-ink shadow-soft transition hover:border-brand/40 hover:text-brand sm:w-auto"
          >
            Contact Support
          </Link>
        </div>

        <p className="mx-auto mt-10 max-w-md text-xs text-ink-soft">
          Your documents stay safe and secure in your DukaanLocker vault.
        </p>
      </div>
    </section>
  );
}
