import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What is DukaanLocker and how does it protect my shop?',
    a: "DukaanLocker is India's dedicated digital document vault and AI compliance engine created by India Advocacy. It allows retail store owners and MSMEs to securely store all business licenses (GST, FSSAI, Trade License, Shop Act, Udyam) in an encrypted vault, track expiry dates automatically, and access documents instantly during inspections or audits.",
  },
  {
    q: 'How do I upload and categorize my documents?',
    a: 'You can upload documents in PDF, JPG, PNG, or scanned formats directly from your smartphone or desktop. DukaanLocker automatically tags documents by license type, detects registration numbers and expiration dates, and organizes them into neat, searchable categories.',
  },
  {
    q: 'Which statutory licenses does DukaanLocker support?',
    a: 'DukaanLocker supports all major central, state, and municipal licenses required by Indian businesses, including GST Registration, FSSAI Food Licenses (Basic, State, Central), Udyam MSME Registration, Municipal Trade Licenses, Shop & Establishment Act Certificates, Fire Safety NOCs, Weights & Measures Stamping Certificates, Labour Registrations, and Pollution Control Certificates.',
  },
  {
    q: 'How does the automated renewal alert system work?',
    a: 'Once a license is uploaded, DukaanLocker monitors its validity timeline. You receive proactive reminders via WhatsApp, SMS, and email 60 days, 30 days, 15 days, and 2 days before the expiry date, ensuring you never miss a renewal deadline or incur punitive penalties.',
  },
  {
    q: 'How secure is my business data on DukaanLocker?',
    a: 'All files are transmitted securely using HTTPS/TLS encryption and stored in protected storage. Only you and authorized users you specify can access your vault, keeping your documents confidential and private.',
  },
  {
    q: 'Can I manage multiple shops or branch outlets?',
    a: 'Yes. DukaanLocker offers multi-entity management. If you own multiple retail stores, wholesale godowns, or family business outlets, you can switch between them seamlessly under one account and view aggregated compliance status.',
  },
  {
    q: 'How do I share documents with my CA or tax advocate?',
    a: 'You can generate a secure, password-protected, time-restricted link for individual documents or entire compliance bundles. Your CA or tax consultant can view or download the files without needing full administrative access to your account.',
  },
  {
    q: 'Who is behind DukaanLocker?',
    a: 'DukaanLocker is engineered and operated by India Advocacy (Piquant Consultancy & Technology Services Pvt. Ltd.), an Indian legal-tech firm committed to simplifying compliance for grassroots businesses.',
  },
];

function FaqItem({ faq }) {
  return (
    <div className="rounded-2xl bg-card p-5 ring-1 ring-border shadow-soft">
      <h3 className="font-display text-sm font-bold text-brand sm:text-base">{faq.q}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{faq.a}</p>
    </div>
  );
}

export default function FaqSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative border-t border-border bg-transparent text-ink">
      <div className="mx-auto max-w-7xl px-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="faq-panel"
          className="flex w-full items-center justify-center gap-3 py-9 text-ink transition-colors hover:text-brand cursor-pointer sm:py-10"
        >
          <h2 id="faq-heading" className="font-display text-2xl font-medium tracking-[0.24em] uppercase sm:text-3xl">
            FAQs
          </h2>
          <ChevronDown
            className={'h-5 w-5 text-ink-soft transition-transform duration-300 ' + (open ? 'rotate-180' : '')}
            aria-hidden="true"
          />
        </button>
      </div>

      {open && (
        <div id="faq-panel" className="border-t border-border animate-fade-in">
          <div className="mx-auto max-w-3xl space-y-4 px-4 py-6 sm:py-8">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
