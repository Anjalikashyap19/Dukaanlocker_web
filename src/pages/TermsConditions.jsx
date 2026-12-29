import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useScrollRevealAll } from '../hooks/usePremium';
import usePageMeta from '../hooks/usePageMeta';

function SectionTitle({ number, children }) {
  return (
    <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
      <span className="mr-2 text-brand">{number}.</span>
      {children}
    </h2>
  );
}

export default function TermsConditions() {
  usePageMeta(
    'Terms & Conditions — DukaanLocker',
    'Read the terms of service for using DukaanLocker, cloud document storage, and India Advocacy advisory.'
  );
  const containerRef = useScrollRevealAll();

  return (
    <>
      <PageHero
        compact
        title="Terms &"
        highlight="Conditions"
        subtitle="Standard terms of service governing access to DukaanLocker, cloud document storage, automated compliance tracking, and India Advocacy advisory."
      />

      <section className="relative pb-16" ref={containerRef}>
        <article className="reveal mx-auto max-w-3xl px-4">
          {/* Document meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5 text-xs">
            <span className="font-semibold uppercase tracking-wider text-brand">
              Last Updated: September 2026
            </span>
            <span className="text-ink-soft">Binding Legal Agreement</span>
          </div>

          <p className="mt-6 text-sm text-ink-soft leading-relaxed sm:text-base">
            These Terms govern your use of <strong className="text-ink">DukaanLocker</strong>, a
            service operated by <strong className="text-ink">India Advocacy</strong>, a brand of
            Piquant Consultancy &amp; Technology Services Pvt. Ltd., Chennai, Tamil Nadu.
          </p>

          {/* 1 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="1">Acceptance of Terms &amp; Corporate Identity</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              By accessing, browsing, creating an account, or uploading documents to{' '}
              <strong className="text-ink">DukaanLocker</strong> (&ldquo;Service&rdquo;), you accept
              these Terms and Conditions (&ldquo;Terms&rdquo;). The Service is operated by{' '}
              <strong className="text-ink">India Advocacy</strong>, a brand of{' '}
              <strong className="text-ink">Piquant Consultancy &amp; Technology Services Pvt. Ltd.</strong>,
              with operations in Chennai, Tamil Nadu 600119.
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              If you agree to these Terms for a partnership firm, proprietorship, LLP, or private
              company, you confirm that you have the authority to bind that entity.
            </p>
          </div>

          {/* 2 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="2">Scope of Service Provided</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              DukaanLocker gives you a revocable, non-exclusive, non-transferable license to use
              these core features:
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              <li>
                <strong className="text-ink">Secure Vault Storage:</strong> Upload, classify, and
                store shop registrations, licenses, and tax documents in secure cloud storage.
              </li>
              <li>
                <strong className="text-ink">Renewal Alerts:</strong> Get automatic reminders on
                WhatsApp, SMS, and email before license expiry dates.
              </li>
              <li>
                <strong className="text-ink">CA &amp; Inspector Sharing:</strong> Create time-bound,
                protected links for Chartered Accountants and audit authorities.
              </li>
              <li>
                <strong className="text-ink">AI Regulatory Intelligence:</strong> View compliance
                guidance for your trade sector and location.
              </li>
            </ul>
          </div>

          {/* 3 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="3">Statutory Disclaimer &amp; Advisory Notice</SectionTitle>
            <p className="mt-4 border-l-2 border-brand pl-4 text-sm text-ink-soft leading-relaxed sm:text-base">
              DukaanLocker provides automated reminders and compliance guidance. The legal duty to
              file tax returns, renew licenses, and pay municipal fees remains with you. The
              platform provides software tools and general information. It does not replace formal
              legal representation unless you engage India Advocacy under a separate legal
              consultancy agreement.
            </p>
          </div>

          {/* 4 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="4">User Account Integrity &amp; Vault Responsibilities</SectionTitle>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>
                  You agree to give true, accurate, and current details about your business and
                  license validity periods.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>You are responsible for keeping your mobile OTPs and login details private.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>
                  You must not upload fraudulent, forged, or unlawful files that are banned under
                  Indian law.
                </span>
              </li>
            </ul>
          </div>

          {/* 5 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="5">Intellectual Property Rights</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              All platform interfaces, algorithms, database schemas, trademarks, logos, and branding
              of DukaanLocker and India Advocacy belong to{' '}
              <strong className="text-ink">Piquant Consultancy &amp; Technology Services Pvt. Ltd.</strong>{' '}
              You keep full ownership of the private documents you upload.
            </p>
          </div>

          {/* 6 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="6">Governing Law &amp; Dispute Resolution</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              These Terms are governed by the laws of the Republic of India. For any legal dispute
              or claim linked to the use of this Service, the courts in{' '}
              <strong className="text-ink">Chennai, Tamil Nadu</strong> have exclusive jurisdiction.
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              For questions about these Terms, contact our legal team at{' '}
              <a
                href="mailto:support@indiaadvocacy.in"
                className="font-semibold text-brand hover:underline"
              >
                support@indiaadvocacy.in
              </a>
              .
            </p>
          </div>

          <p className="mt-10 border-t border-border pt-5 text-xs text-ink-soft">
            Last reviewed: September 2026. Questions about these terms?{' '}
            <Link to="/contact" className="font-semibold text-brand hover:underline">
              Contact us
            </Link>
            .
          </p>
        </article>
      </section>
    </>
  );
}
