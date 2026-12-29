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

export default function PrivacyPolicy() {
  usePageMeta(
    'Privacy Policy — DukaanLocker',
    'Read how DukaanLocker and India Advocacy collect, store, and protect your business documents and data.'
  );
  const containerRef = useScrollRevealAll();

  return (
    <>
      <PageHero
        compact
        title="Privacy"
        highlight="Policy"
        subtitle="How DukaanLocker and India Advocacy safeguard your business records and commercial documents in strict compliance with the Indian Digital Personal Data Protection (DPDP) Act, 2023."
      />

      <section className="relative pb-16" ref={containerRef}>
        <article className="reveal mx-auto max-w-3xl px-4">
          {/* Document meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5 text-xs">
            <span className="font-semibold uppercase tracking-wider text-brand">
              Effective Date: September 2026
            </span>
            <span className="text-ink-soft">DPDP Act 2023 Compliant</span>
          </div>

          <p className="mt-6 text-sm text-ink-soft leading-relaxed sm:text-base">
            This Privacy Policy explains how <strong className="text-ink">DukaanLocker</strong> collects,
            stores, and protects your data. DukaanLocker is owned and operated by{' '}
            <strong className="text-ink">India Advocacy</strong> (Piquant Consultancy &amp; Technology
            Services Pvt. Ltd.), Chennai, Tamil Nadu.
          </p>

          {/* 1 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="1">Introduction &amp; Corporate Ownership</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              This Privacy Policy governs the collection, storage, processing, and protection of data
              on <strong className="text-ink">DukaanLocker</strong> (the &ldquo;Platform&rdquo;), an
              enterprise SaaS product owned, engineered, and operated by{' '}
              <strong className="text-ink">India Advocacy</strong> (legal entity:{' '}
              <em>Piquant Consultancy &amp; Technology Services Pvt. Ltd.</em>), based in Chennai,
              Tamil Nadu.
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              We respect the privacy of Indian shopkeepers, trade merchants, and MSME founders. When
              you store documents or manage compliance on DukaanLocker, your records are guarded
              under rigorous technical, organizational, and legal protocols.
            </p>
          </div>

          {/* 2 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="2">Nature of Information Collected</SectionTitle>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-ink">Account &amp; Profile Data</h3>
                <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                  Name, merchant mobile number, official email address, shop name, registered
                  trading address, state, and pincode used for authentication and service alerts.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink">Vault Documents &amp; Records</h3>
                <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                  Digital copies or photos of GST certificates, FSSAI licenses, Udyam MSME
                  certificates, Trade licenses, Shop Act documents, and associated expiry dates
                  uploaded by you.
                </p>
              </div>
            </div>
          </div>

          {/* 3 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="3">Secure Storage &amp; Data Protection</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              All vault documents uploaded to DukaanLocker are stored in secure cloud infrastructure
              and transmitted using standard encrypted <strong className="text-ink">HTTPS / TLS</strong>{' '}
              protocols. We use authentication and access controls to safeguard your data against
              unauthorized access.
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              DukaanLocker keeps your uploaded business documents confidential. Only you and the
              authorized recipients you choose can access them.
            </p>
          </div>

          {/* 4 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="4">Lawful Purpose &amp; Processing</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              We use your data only for these purposes:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft leading-relaxed sm:text-base">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>
                  To calculate license expiry dates and send reminders via WhatsApp, SMS, and email.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>
                  To match your trade category with applicable laws, such as food safety standards
                  and municipal shop acts.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>
                  To create sharing links that you approve for Chartered Accountants (CAs) and legal
                  advisors.
                </span>
              </li>
            </ul>
          </div>

          {/* 5 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="5">Zero-Commercialization Guarantee</SectionTitle>
            <p className="mt-3 border-l-2 border-brand pl-4 text-sm text-ink-soft leading-relaxed sm:text-base">
              India Advocacy and DukaanLocker will <strong className="text-ink">never</strong> sell,
              rent, monetize, or exchange your commercial records, turnover data, or phone numbers
              with lending brokers, marketing agencies, or unverified ad networks.
            </p>
          </div>

          {/* 6 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="6">Your Rights as a Data Principal</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              Under the Digital Personal Data Protection Act, 2023, you keep full rights over your
              business data:
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              <li>
                <strong className="text-ink">Right to Access:</strong> View, download, and export all
                uploaded certificates at any time in open formats.
              </li>
              <li>
                <strong className="text-ink">Right to Rectify:</strong> Update changed business
                details, renewed registration IDs, and expiry dates.
              </li>
              <li>
                <strong className="text-ink">Right to Erasure:</strong> Ask us to delete your vault
                files and account details permanently.
              </li>
            </ul>
          </div>

          {/* 7 */}
          <div className="mt-10 border-t border-border pt-8">
            <SectionTitle number="7">Grievance Redressal &amp; Data Protection Officer</SectionTitle>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed sm:text-base">
              Under the Information Technology Act, 2000 and the DPDP Act, you can send privacy
              questions, data requests, or complaints to our officer:
            </p>
            <dl className="mt-4 space-y-2 text-sm text-ink-soft">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-ink">Designation:</dt>
                <dd>Data Protection &amp; Grievance Redressal Officer</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-ink">Organization:</dt>
                <dd>India Advocacy (Piquant Consultancy &amp; Technology Services Pvt. Ltd.)</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-ink">Office Address:</dt>
                <dd>Semmencheri, Chennai, Tamil Nadu 600119</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-ink">Official Email:</dt>
                <dd>
                  <a
                    href="mailto:support@indiaadvocacy.in"
                    className="font-semibold text-brand hover:underline"
                  >
                    support@indiaadvocacy.in
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-10 border-t border-border pt-5 text-xs text-ink-soft">
            Last reviewed: September 2026. Questions about this policy?{' '}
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
