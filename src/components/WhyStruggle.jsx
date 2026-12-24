import React from 'react';
import {
  FileText,
  Building2,
  Clock,
  ShieldAlert,
  AlertTriangle,
  Store,
  Landmark,
  FileSignature,
  BadgeCheck,
  IdCard,
  ArrowRight,
  ArrowDown,
  IndianRupee,
  FileWarning,
  FileX,
  Lock,
  CalendarDays,
  Languages,
} from 'lucide-react';
import { useScrollRevealAll } from '../hooks/usePremium';
import gstLogo from '../assets/docs/gst.png';
import fssaiLogo from '../assets/docs/fssai.png';
import aadhaarLogo from '../assets/docs/aadhaar.png';
import cdscoLogo from '../assets/docs/cdsco.png';
import fireNocLogo from '../assets/docs/fire-noc.png';

const DOCUMENTS = [
  { name: 'GST', logo: gstLogo },
  { name: 'FSSAI licence', logo: fssaiLogo },
  { name: 'Aadhaar', logo: aadhaarLogo },
  { name: 'PAN', icon: IdCard },
  { name: 'Drug licence', logo: cdscoLogo },
  { name: 'Fire NOC', logo: fireNocLogo },
  { name: 'Shop licence', icon: Store },
  { name: 'Trade licence', icon: Landmark },
  { name: 'Udyam', icon: BadgeCheck },
  { name: 'Rent agreement', icon: FileSignature },
];

const OFFICES = [
  { name: 'GST', logo: gstLogo, office: 'GST portal (online)' },
  { name: 'FSSAI licence', logo: fssaiLogo, office: 'Food Safety Department' },
  { name: 'Shop licence', icon: Store, office: 'Municipal office' },
  { name: 'Trade licence', icon: Landmark, office: 'Local body office' },
  { name: 'Drug licence', logo: cdscoLogo, office: 'Drug Control Department' },
  { name: 'Fire NOC', logo: fireNocLogo, office: 'Fire Department' },
];

const DEADLINES = [
  { task: 'FSSAI renewal', day: '12', month: 'May', urgent: true },
  { task: 'GST return', day: '20', month: 'Jun' },
  { task: 'Trade licence renewal', day: '31', month: 'Jul' },
];

const RISK_STEPS = [
  { label: 'Late fee', icon: IndianRupee },
  { label: 'Penalty notice', icon: FileWarning },
  { label: 'Licence cancelled', icon: FileX },
  { label: 'Shop sealed', icon: Lock },
];

function DocBadge({ logo, icon: Icon }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border/70 bg-white p-0.5">
      {logo ? (
        <img src={logo} alt="" loading="lazy" className="h-full w-full object-contain" />
      ) : (
        <Icon size={15} strokeWidth={1.9} className="text-[#111113]" aria-hidden="true" />
      )}
    </span>
  );
}

function CardLabel({ icon: Icon, children, tone = 'default' }) {
  const toneClass =
    tone === 'warning' ? 'text-warning-foreground' : 'text-muted-foreground';
  return (
    <div className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${toneClass}`}>
      <Icon size={14} strokeWidth={2} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function CardTitle({ children }) {
  return (
    <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-foreground">
      {children}
    </h3>
  );
}

function CardText({ children }) {
  return <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>;
}

export default function WhyStruggle() {
  const sectionRef = useScrollRevealAll();

  const cardClass =
    'flex flex-col rounded-[20px] border border-border bg-card p-5 md:p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]';
  const panelClass = 'rounded-xl border border-border/70 bg-secondary/60 p-3.5';
  const panelCaption = 'text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground';

  return (
    <section
      id="why"
      ref={sectionRef}
      className="border-t border-border bg-background text-foreground py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        {/* Heading */}
        <div className="reveal max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              The Problem
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold leading-[1.1] tracking-tight text-foreground">
            Why Small Businesses Struggle
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            A shop needs many licences. Each has its own office, its own date,
            and its own fine. Owners track it all by hand.
          </p>
        </div>

        {/* Bento grid */}
        <div className="reveal-stagger mt-8 grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3">

          {/* 1. Wide card — The paperwork */}
          <div className={`${cardClass} lg:col-span-2`}>
            <div className="flex flex-col gap-2">
              <CardLabel icon={FileText}>The Paperwork</CardLabel>
              <CardTitle>One shop needs 10+ documents</CardTitle>
              <CardText>
                A food shop keeps GST, FSSAI, Aadhaar, a drug licence, a fire
                NOC and more. Each paper has its own number and expiry date.
              </CardText>
            </div>

            <div className={`${panelClass} mt-4`}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className={panelCaption}>One shop file</span>
                <span className="rounded-full border border-gold/30 bg-gold-soft px-2 py-0.5 text-[10px] font-semibold text-gold-foreground">
                  10 papers
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
                {DOCUMENTS.map(({ name, logo, icon }) => (
                  <div
                    key={name}
                    className="flex min-w-0 items-center gap-2 rounded-lg border border-border bg-card px-2 py-1.5 text-[11px] font-medium text-foreground"
                  >
                    <DocBadge logo={logo} icon={icon} />
                    <span className="min-w-0 leading-tight">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Tall card — Different offices */}
          <div className={`${cardClass} lg:row-span-2`}>
            <div className="flex flex-col gap-2">
              <CardLabel icon={Building2}>The Runaround</CardLabel>
              <CardTitle>Each licence goes to a different office</CardTitle>
              <CardText>
                GST is filed online. FSSAI goes to the Food Safety Department.
                Shop licence goes to the municipal office.
              </CardText>
            </div>

            <div className={`${panelClass} mt-4 flex flex-1 flex-col gap-2.5`}>
              <span className={panelCaption}>Licence → Where it goes</span>
              <div className="flex flex-1 flex-col justify-between gap-2">
                {OFFICES.map(({ name, logo, icon, office }) => (
                  <div
                    key={name}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-card p-3"
                  >
                    <DocBadge logo={logo} icon={icon} />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold leading-tight text-foreground">
                        {name}
                      </p>
                      <p className="mt-0.5 flex items-start gap-1 text-[10.5px] leading-snug text-muted-foreground">
                        <ArrowRight size={11} className="mt-0.5 shrink-0 text-highlight" aria-hidden="true" />
                        <span>{office}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Small card — Deadlines */}
          <div className={cardClass}>
            <div className="flex flex-col gap-2">
              <CardLabel icon={Clock}>The Deadline</CardLabel>
              <CardTitle>Every renewal has a date</CardTitle>
              <CardText>
                GST return, FSSAI renewal, trade licence. Miss one, and a fine starts.
              </CardText>
            </div>

            <div className={`${panelClass} mt-4 flex flex-1 flex-col`}>
              <div className="flex items-center justify-between">
                <span className={panelCaption}>Upcoming dates</span>
                <CalendarDays size={13} className="text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="mt-2.5 grid flex-1 grid-cols-3 gap-2">
                {DEADLINES.map(({ task, day, month, urgent }) => (
                  <div
                    key={task}
                    className={`flex flex-col overflow-hidden rounded-lg border ${
                      urgent ? 'border-warning/30' : 'border-border'
                    } bg-card`}
                  >
                    <span
                      className={`h-1 w-full ${urgent ? 'bg-warning' : 'bg-highlight'}`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-1 flex-col items-center justify-center px-1.5 py-2 text-center">
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {month}
                      </span>
                      <span className="mt-0.5 font-display text-xl font-semibold leading-none text-foreground">
                        {day}
                      </span>
                      <span className="mt-1.5 text-[10px] font-medium leading-tight text-muted-foreground">
                        {task}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Small card — Hard rules */}
          <div className={cardClass}>
            <div className="flex flex-col gap-2">
              <CardLabel icon={ShieldAlert}>The Gap</CardLabel>
              <CardTitle>Rules are hard to read</CardTitle>
              <CardText>Legal words hide simple rules.</CardText>
            </div>

            <div className={`${panelClass} mt-4 flex flex-1 flex-col justify-center gap-1.5`}>
              <div className="rounded-lg border border-border bg-card p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <FileText size={12} aria-hidden="true" />
                  Official notice
                </div>
                <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                  “You have failed to furnish the prescribed return under Section 39...”
                </p>
              </div>
              <ArrowDown size={14} className="mx-auto shrink-0 text-muted-foreground" aria-hidden="true" />
              <div className="rounded-lg border border-highlight/25 bg-card p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-highlight">
                  <Languages size={12} aria-hidden="true" />
                  In simple words
                </div>
                <p className="mt-1 text-xs font-medium leading-snug text-foreground">
                  Your GST return is late. Pay the late fee by 25 June.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Full-width card — Penalties and risks */}
          <div className={`${cardClass} lg:col-span-3`}>
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-warning/20 bg-warning-soft text-warning-foreground">
                <AlertTriangle size={18} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <CardLabel icon={AlertTriangle} tone="warning">The Cost</CardLabel>
                <CardTitle>A small miss becomes a big cost</CardTitle>
                <CardText>
                  One missed date can start with a late fee and end with a sealed shop.
                </CardText>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-1.5 rounded-xl border border-warning/20 bg-warning-soft p-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:items-center">
              {RISK_STEPS.map(({ label, icon: Icon }, index) => (
                <React.Fragment key={label}>
                  <div className="flex items-center gap-2.5 rounded-lg border border-warning/20 bg-card px-3 py-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning-foreground">
                      <Icon size={13} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">{label}</span>
                  </div>
                  {index < RISK_STEPS.length - 1 && (
                    <ArrowRight
                      size={14}
                      className="mx-auto hidden shrink-0 text-warning-foreground sm:block"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
