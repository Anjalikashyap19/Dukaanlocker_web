import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  AtSign,
  Globe,
  Camera,
  Code2,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { useComingSoon } from '../context/ComingSoonContext';
import logo from '../assets/logo.png';

export default function Footer() {
  const openComingSoon = useComingSoon();

  const soon = (title) => () =>
    openComingSoon({
      title: `${title} — Coming Soon`,
      description:
        'We are actively building this experience and it will be available in a future release.',
    });

  const columns = [
    {
      heading: 'Company',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Privacy Policy', to: '/privacy-policy' },
        { label: 'Terms & Conditions', to: '/terms' },
        { label: 'Information Security', to: '/security' },
      ],
    },
  ];

  const socials = [
    { icon: <AtSign className="h-4 w-4" />, label: 'Twitter' },
    { icon: <Globe className="h-4 w-4" />, label: 'LinkedIn' },
    { icon: <Camera className="h-4 w-4" />, label: 'Instagram' },
    { icon: <Code2 className="h-4 w-4" />, label: 'GitHub' },
  ];

  const renderLink = (link) => {
    if (link.to) {
      return (
        <Link to={link.to} className="hover:text-ink transition-colors group inline-flex items-center gap-1">
          {link.label}
          <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
        </Link>
      );
    }
    return (
      <button
        onClick={link.onClick}
        className="text-left hover:text-ink transition-colors group inline-flex items-center gap-1 cursor-pointer"
      >
        {link.label}
        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
      </button>
    );
  };

  return (
    <footer id="contact" className="relative border-t border-border bg-gradient-to-b from-card/40 to-card/20 pt-20 pb-10">
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4">
        {/* Multi-column grid */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 border-b border-border pb-16">
          {/* Brand col */}
          <div className="sm:col-span-2">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white shadow-soft ring-1 ring-border/60 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={logo}
                  alt="DukaanLocker Logo"
                  className="h-full w-full object-contain p-0.5"
                />
              </div>
              <span className="font-display text-base font-bold tracking-tight text-ink">
                Dukaan<span className="gradient-text">Locker</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-ink-soft max-w-sm leading-relaxed">
              India's first secure document vault and AI-powered compliance tracker built for small, local businesses, general stores, and MSMEs.
            </p>
            
            {/* Contact info */}
            <div className="mt-4 space-y-2">
              <div className="flex items-start gap-2 text-xs text-ink-soft">
                <MapPin className="h-3.5 w-3.5 text-brand shrink-0 mt-0.5" />
                <span>Kamaraj Nagar, Semmencheri, Chennai, Tamil Nadu 600119</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-ink-soft">
                <Mail className="h-3.5 w-3.5 text-brand shrink-0" />
                <a href="mailto:support@indiaadvocacy.in" className="hover:text-ink transition-colors">support@indiaadvocacy.in</a>
              </div>
            </div>

            {/* Social media */}
            <div className="mt-6 flex items-center gap-2.5">
              {socials.map((s) => (
                <button
                  key={s.label}
                  onClick={soon(s.label)}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card text-ink-soft shadow-soft transition hover:-translate-y-0.5 hover:text-brand hover:border-brand/40 hover:shadow-card cursor-pointer"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-bold text-ink uppercase tracking-wider mb-4 relative">
                {col.heading}
                <span className="absolute -bottom-1 left-0 w-6 h-0.5 rounded-full bg-[var(--gradient-brand)]" />
              </h4>
              <ul className="mt-6 space-y-3 text-sm text-ink-soft">
                {col.links.map((link) => (
                  <li key={link.label}>{renderLink(link)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row text-xs text-ink-soft">
          <div>
            &copy; {new Date().getFullYear()} DukaanLocker. All rights reserved.
          </div>

          <div className="flex items-center gap-1.5 text-[11px]">
            <span>A product by</span>
            <span className="font-semibold text-ink">India Advocacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}