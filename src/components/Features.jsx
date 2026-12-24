import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Brain,
  BellRing,
  Building2,
  Cloud,
  FileText,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Eye,
  MapPin,
  Pencil,
  Plus,
  Store,
  Wifi,
} from 'lucide-react';
import { useScrollRevealAll } from '../hooks/usePremium';

const lockerDocs = [
  { name: 'GST Certificate', meta: 'PDF · 240 KB' },
  { name: 'FSSAI License', meta: 'PDF · 180 KB' },
  { name: 'Shop Act License', meta: 'PDF · 320 KB' },
];

function StoreVisual() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft/70">
          My Locker
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Encrypted
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {lockerDocs.map((doc) => (
          <div
            key={doc.name}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3 py-2.5"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand ring-1 ring-brand/10">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-ink">{doc.name}</p>
              <p className="text-[10px] text-ink-soft">{doc.meta}</p>
            </div>
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

function TrackVisual() {
  return (
    <div className="w-full max-w-sm space-y-5 rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-ink">GST Return</span>
          <span className="rounded-full border border-brand/30 bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">
            12 days left
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-brand/50 to-brand" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-ink">Trade License</span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            Renewed
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-brand/50 to-brand" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-ink">Shop Act License</span>
          <span className="rounded-full border border-warning/40 bg-warning-soft px-2 py-0.5 text-[10px] font-semibold text-warning">
            Expiring
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-[38%] rounded-full bg-warning" />
        </div>
      </div>
    </div>
  );
}

function AssistantVisual() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-none border border-border bg-card px-3.5 py-2.5 text-xs text-ink shadow-soft">
        I run a bakery. What documents do I need?
      </div>
      <div className="rounded-2xl rounded-bl-none border border-brand/25 bg-brand-soft/60 p-3.5 shadow-soft">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          DukaanLocker AI
        </div>
        <p className="mt-2 text-xs text-ink-soft">You need these 4 documents:</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {['FSSAI License', 'GST Certificate', 'Shop Act License', 'Fire NOC'].map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-card px-2 py-0.5 text-[10px] font-semibold text-brand"
            >
              <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReminderVisual() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex items-center gap-3 rounded-2xl border border-brand/25 bg-brand-soft/60 p-3.5 shadow-soft">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground">
          <BellRing className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-ink">FSSAI License expires soon</p>
          <p className="mt-0.5 text-[11px] text-ink-soft">Renew in 7 days to avoid a late fee.</p>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 opacity-70">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-ink-soft">
          <BellRing className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-ink-soft">GST Return is due</p>
          <p className="mt-0.5 text-[11px] text-ink-soft/80">Reminder on 18 June.</p>
        </div>
      </div>
    </div>
  );
}

function MultiBusinessVisual() {
  // One shop name, added at three different locations.
  const shops = [
    {
      name: 'diya parlour',
      category: 'RESTAURANTS, HOTELS & CATERING',
      place: 'Chennai, Tamil Nadu',
      done: '3 of 8 completed',
      pct: 38,
    },
    {
      name: 'diya parlour',
      category: 'RESTAURANTS, HOTELS & CATERING',
      place: 'Bengaluru, Karnataka',
      done: '0 of 9 completed',
      pct: 0,
    },
    {
      name: 'diya parlour',
      category: 'RESTAURANTS, HOTELS & CATERING',
      place: 'Guwahati, Assam',
      done: '2 of 9 completed',
      pct: 22,
    },
  ];
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft/70">
          Your businesses
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-brand/25 bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">
          <Building2 className="h-3 w-3" aria-hidden="true" />
          3 shops
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {shops.map((shop, i) => (
          <div
            key={shop.place}
            className={
              'flex items-start gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ' +
              (i === 0
                ? 'border-brand/40 bg-brand-soft/50'
                : 'border-border bg-background/60')
            }
          >
            <span
              className={
                'grid h-8 w-8 shrink-0 place-items-center rounded-lg ' +
                (i === 0
                  ? 'bg-brand text-primary-foreground'
                  : 'bg-secondary text-ink-soft')
              }
            >
              <Store className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-xs font-bold text-ink">{shop.name}</p>
                <Pencil className="h-2.5 w-2.5 shrink-0 text-ink-soft/60" aria-hidden="true" />
              </div>
              <p className="mt-0.5 truncate text-[9px] font-medium uppercase tracking-[0.08em] text-ink-soft/80">
                {shop.category}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-ink-soft">
                <MapPin className="h-2.5 w-2.5 shrink-0 text-brand" aria-hidden="true" />
                <span className="truncate">{shop.place}</span>
              </p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand/50 to-brand"
                    style={{ width: `${shop.pct}%` }}
                  />
                </div>
                <span className="shrink-0 text-[9px] text-ink-soft">{shop.done}</span>
                <span className="shrink-0 text-[10px] font-bold text-brand">{shop.pct}%</span>
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          tabIndex={-1}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-brand/45 bg-brand-soft/30 px-3 py-2.5 text-[11px] font-semibold text-brand"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add new shop
        </button>
      </div>
    </div>
  );
}

function PhoneMock({ label, active = false }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={
          'relative w-[88px] rounded-[16px] border-2 bg-card p-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.28)] ' +
          (active ? 'border-brand/70' : 'border-ink/25')
        }
      >
        <span className="mx-auto mb-1 block h-1 w-7 rounded-full bg-border" aria-hidden="true" />
        <div className="space-y-1 rounded-[9px] bg-background/70 p-1.5">
          <div className="flex items-center justify-between gap-1 px-0.5">
            <span className="whitespace-nowrap text-[6px] font-bold uppercase tracking-[0.08em] text-ink-soft/70">
              My Locker
            </span>
            <Lock className="h-2 w-2 shrink-0 text-brand" aria-hidden="true" />
          </div>
          {['GST', 'FSSAI', 'Shop Act'].map((doc) => (
            <div
              key={doc}
              className="flex items-center gap-1 rounded-[5px] border border-border bg-card px-1.5 py-1"
            >
              <FileText className="h-1.5 w-1.5 shrink-0 text-brand" aria-hidden="true" />
              <span className="flex-1 whitespace-nowrap text-[6.5px] font-semibold leading-none text-ink">{doc}</span>
              <CheckCircle2 className="h-1.5 w-1.5 shrink-0 text-brand" aria-hidden="true" />
            </div>
          ))}
        </div>
        <span className="mx-auto mt-1 block h-0.5 w-5 rounded-full bg-border" aria-hidden="true" />
      </div>
      <span className={'text-[9px] font-semibold ' + (active ? 'text-brand' : 'text-ink-soft')}>{label}</span>
    </div>
  );
}

function CloudVisual() {
  const stats = [
    { value: '1', label: 'Account' },
    { value: '3', label: 'Locations' },
    { value: '3', label: 'Devices' },
  ];
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-4 shadow-soft">
      {/* Account header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand ring-1 ring-brand/15">
            <Cloud className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-ink">diya parlour</p>
            <p className="text-[9px] text-ink-soft">One account, many places</p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-brand/25 bg-brand-soft px-2 py-0.5 text-[9px] font-semibold text-brand">
          <Wifi className="h-2.5 w-2.5" aria-hidden="true" />
          Live sync
        </span>
      </div>

      {/* Map with multiple locations */}
      <div
        className="relative mt-3 h-24 overflow-hidden rounded-xl border border-border bg-background/70"
        style={{
          backgroundImage:
            'radial-gradient(rgba(143,131,119,0.3) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
        aria-hidden="true"
      >
        {[
          { city: 'Chennai', top: '56%', left: '15%' },
          { city: 'Bengaluru', top: '20%', left: '45%' },
          { city: 'Guwahati', top: '30%', left: '72%' },
        ].map(({ city, top, left }) => (
          <span
            key={city}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border border-brand/35 bg-card px-1.5 py-0.5 shadow-soft"
            style={{ top, left }}
          >
            <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-brand text-primary-foreground">
              <MapPin className="h-2 w-2" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-[8px] font-semibold text-ink">{city}</span>
          </span>
        ))}
      </div>

      {/* Devices */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
          Your devices
        </span>
        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-brand">
          <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
          Same locker on all
        </span>
      </div>
      <div className="mt-2.5 flex items-end justify-center gap-4 rounded-xl border border-border bg-background/50 px-3 pb-3 pt-3">
        <PhoneMock label="Owner's phone" active />
        <PhoneMock label="Manager's phone" />
        <PhoneMock label="Shop phone" />
      </div>

      {/* Summary */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-background/60 px-2 py-2 text-center">
            <p className="font-display text-sm font-bold leading-none text-brand">{s.value}</p>
            <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-ink-soft/80">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    key: 'store',
    icon: Lock,
    verb: 'Store',
    title: 'DukaanLocker',
    description: 'Securely store every business document in one encrypted vault.',
    visual: <StoreVisual />,
  },
  {
    key: 'track',
    icon: ShieldCheck,
    verb: 'Track',
    title: 'Smart Compliance Tracking',
    description: 'Track expiry dates, renewals and document health automatically.',
    visual: <TrackVisual />,
  },
  {
    key: 'ask-ai',
    icon: Brain,
    verb: 'Ask AI',
    title: 'AI Compliance Assistant',
    comingSoon: true,
    description: 'Know exactly which documents your business legally needs.',
    visual: <AssistantVisual />,
  },
  {
    key: 'remind',
    icon: BellRing,
    verb: 'Get a reminder',
    title: 'Auto Reminders',
    description: 'Get a notification before a document expires, so you never miss a renewal.',
    visual: <ReminderVisual />,
  },
  {
    key: 'more-shops',
    icon: Building2,
    verb: 'Run more shops',
    title: 'Multi-Business Management',
    description: 'Run multiple shops, branches and entities from one account.',
    visual: <MultiBusinessVisual />,
  },
  {
    key: 'anywhere',
    icon: Cloud,
    verb: 'View from anywhere',
    title: 'Access From Anywhere',
    description: 'Open your documents on your phone, at any shop, or from home. Every device stays in sync.',
    visual: <CloudVisual />,
  },
];

export default function Features() {
  const sectionRef = useScrollRevealAll();
  const [active, setActive] = useState(0);
  const activeStep = steps[active];
  const ActiveIcon = activeStep.icon;
  const progress = (active / (steps.length - 1)) * 100;
  const isFirst = active === 0;
  const isLast = active === steps.length - 1;

  const goTo = (index) => setActive(Math.max(0, Math.min(index, steps.length - 1)));

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 border-t border-border overflow-hidden"
      aria-labelledby="features-heading"
    >
      {/* Background: soft gold glow + dotted texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(184,155,97,0.10), transparent 45%), radial-gradient(rgba(143,131,119,0.16) 1px, transparent 1px)',
          backgroundSize: 'auto, 22px 22px',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-soft/50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Meet DukaanLocker
          </div>
          <h2
            id="features-heading"
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            A Smarter Way to Manage{' '}
            <span className="gradient-text">Business Documents.</span>
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">
            A single, opinionated platform that replaces shoeboxes of paper, dozens of WhatsApp groups, and a maze of government portals.
          </p>
          {/* Small legend for the timeline below */}
          <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink-soft/70">
            <span className="h-px w-6 bg-brand/50" aria-hidden="true" />
            One document, six steps
            <span className="h-px w-6 bg-brand/50" aria-hidden="true" />
          </div>
        </div>

        {/* Document lifecycle timeline */}
        <div className="reveal mt-12">
          <div
            role="tablist"
            aria-label="Document lifecycle steps"
            onKeyDown={handleKeyDown}
            className="relative flex flex-col lg:flex-row lg:items-start"
          >
            {/* Vertical line (mobile) */}
            <div
              className="pointer-events-none absolute left-[21px] top-[32px] bottom-[32px] w-[2px] rounded-full bg-border lg:hidden"
              aria-hidden="true"
            >
              <div
                className="w-full rounded-full bg-gradient-to-b from-brand/60 to-brand transition-[height] duration-500 ease-out"
                style={{ height: `${progress}%` }}
              />
            </div>

            {/* Horizontal line (desktop) */}
            <div
              className="pointer-events-none absolute left-[8.333%] right-[8.333%] top-[21px] hidden h-[2px] rounded-full bg-border lg:block"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand/50 to-brand transition-[width] duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {steps.map((step, index) => {
              const isActive = index === active;
              const isDone = index < active;
              const Icon = step.icon;
              return (
                <button
                  key={step.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="lifecycle-panel"
                  onClick={() => setActive(index)}
                  className="group relative flex items-center gap-3.5 rounded-xl py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/60 lg:flex-1 lg:flex-col lg:items-center lg:gap-3 lg:px-2 lg:text-center"
                >
                  <span
                    className={
                      'relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border text-[13px] font-bold transition-all duration-300 ' +
                      (isActive
                        ? 'border-brand bg-brand text-primary-foreground shadow-[0_0_0_6px_rgba(184,155,97,0.16),0_6px_18px_rgba(184,155,97,0.35)] scale-105'
                        : isDone
                          ? 'border-brand/50 bg-brand-soft text-brand group-hover:border-brand group-hover:scale-105'
                          : 'border-border bg-card text-ink-soft group-hover:-translate-y-0.5 group-hover:border-brand/50 group-hover:text-ink')
                    }
                  >
                    {isActive ? (
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : isDone ? (
                      <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : (
                      String(index + 1).padStart(2, '0')
                    )}
                  </span>
                  <span className="flex min-w-0 flex-col lg:items-center">
                    <span
                      className={
                        'text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ' +
                        (isActive || isDone ? 'text-brand' : 'text-ink-soft/60')
                      }
                    >
                      {step.verb}
                    </span>
                    <span
                      className={
                        'mt-0.5 text-sm font-semibold leading-snug transition-colors lg:mt-1 ' +
                        (isActive ? 'text-ink' : 'text-ink-soft group-hover:text-ink')
                      }
                    >
                      {step.title}
                    </span>
                    {step.comingSoon && (
                      <span className="mt-1 inline-flex w-fit items-center rounded-full border border-brand/30 bg-brand-soft px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-brand lg:mx-auto">
                        Coming soon
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active step panel */}
          <div
            id="lifecycle-panel"
            role="tabpanel"
            aria-live="polite"
            className="mt-8 rounded-[30px] bg-gradient-to-br from-brand/45 via-border to-border/70 p-px shadow-card lg:mt-10"
          >
            <div className="overflow-hidden rounded-[29px] bg-card">
              {/* Panel top bar */}
              <div className="flex items-center justify-between gap-3 border-b border-border bg-background/50 px-5 py-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft/70">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                  Lifecycle preview
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {steps.map((s, i) => (
                    <span
                      key={s.key}
                      className={
                        'h-1 rounded-full transition-all duration-300 ' +
                        (i === active
                          ? 'w-6 bg-brand'
                          : i < active
                            ? 'w-3 bg-brand/40'
                            : 'w-3 bg-border')
                      }
                    />
                  ))}
                </div>
              </div>

              <div key={activeStep.key} className="grid animate-fade-in lg:min-h-[424px] lg:grid-cols-[1.05fr_1fr]">
                {/* Visual side */}
                <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-b border-border bg-background/60 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                  {/* Dotted backdrop + gold glows */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      backgroundImage: 'radial-gradient(rgba(143,131,119,0.28) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                    aria-hidden="true"
                  />
                  <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-brand opacity-15 blur-3xl" aria-hidden="true" />
                  <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-brand opacity-10 blur-3xl" aria-hidden="true" />
                  <span
                    className="pointer-events-none absolute bottom-1 right-4 font-display text-[92px] font-extrabold leading-none tracking-tight text-ink/[0.045] select-none"
                    aria-hidden="true"
                  >
                    {String(active + 1).padStart(2, '0')}
                  </span>
                  <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur ${activeStep.comingSoon ? 'border-brand/40 bg-brand-soft text-brand' : 'border-border bg-card/80 text-ink-soft/70'}`}>
                    {activeStep.comingSoon ? (
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3 w-3 text-brand" aria-hidden="true" />
                    )}
                    {activeStep.comingSoon ? 'Coming soon' : 'In the app'}
                  </span>
                  <div className="relative flex w-full justify-center animate-slide-up">{activeStep.visual}</div>
                </div>

                {/* Text side */}
                <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand ring-1 ring-brand/15">
                      <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    Step {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 flex flex-wrap items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {activeStep.title}
                    {activeStep.comingSoon && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Coming soon
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
                    {activeStep.description}
                  </p>

                  {/* Step controls */}
                  <div className="mt-8 flex items-center gap-2.5 border-t border-border pt-5">
                    <button
                      type="button"
                      onClick={() => goTo(active - 1)}
                      disabled={isFirst}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-brand/50 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-card"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(active + 1)}
                      disabled={isLast}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-soft transition-all hover:opacity-90 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-soft"
                    >
                      Next step
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
