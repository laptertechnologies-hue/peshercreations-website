import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { CookieConsent, triggerCookieSettings } from './CookieConsent';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Pesher Creations — Building Excellence Across Uganda',
    description:
      'Architectural design, building construction, power systems and civil works across Uganda by Pesher Creations. Honest pricing, skilled crews.',
  },
  '/services': {
    title: 'Services — Pesher Creations',
    description:
      'Architectural design and 3D concepts, building construction, power and electro-mechanical, civil works, land surveying and consultancy.',
  },
  '/projects': {
    title: 'Projects — Pesher Creations',
    description:
      'Homes in Mukono and Kakiri, 3D concepts, box culverts, drainage and electro-mechanical installations by Pesher Creations.',
  },
  '/contact': {
    title: 'Contact & Quotes — Pesher Creations',
    description:
      'Request a clear, honest quotation from Pesher Creations for design, construction, power or civil works in Uganda.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Pesher Creations',
    description:
      'How Pesher Creations collects, uses, and protects your personal and project inquiry information.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy — Pesher Creations',
    description:
      'Details on the cookies and local storage used on peshercreations.com and how to manage your preferences.',
  },
};

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu and handle scroll / hash navigation cleanly
  useEffect(() => {
    setMenuOpen(false);
    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [location.pathname, location.hash]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Dynamic per-route document title, meta description & canonical URL
  useEffect(() => {
    const meta = ROUTE_META[location.pathname] || ROUTE_META['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      const cleanPath = ROUTE_META[location.pathname] ? location.pathname : '/';
      canonicalEl.setAttribute('href', `${COMPANY_INFO.domain}${cleanPath}`);
    }
  }, [location.pathname]);

  const solidHeader = scrolled || menuOpen;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Pesher Creations, I would like to inquire about a project.'
  )}`;

  return (
    <div className="flex min-h-screen flex-col">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solidHeader ? 'bg-background/95 shadow-sm backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-5">
          <Link
            to="/"
            className="inline-flex items-center rounded-md bg-card px-2.5 py-1 shadow-sm transition-transform hover:scale-[1.02]"
          >
            <img
              src="/images/pesher-logo.jpg"
              alt="Pesher Creations"
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative text-sm font-semibold transition-colors ${
                    active
                      ? 'text-accent'
                      : solidHeader
                        ? 'text-foreground hover:text-primary'
                        : 'text-ink-foreground hover:text-accent'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-accent transition-transform duration-300 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Get a quote
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors md:hidden ${
              solidHeader
                ? 'text-foreground hover:bg-secondary'
                : 'text-ink-foreground hover:bg-white/10'
            }`}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-border bg-background px-5 pb-6 pt-3 shadow-lg md:hidden">
            {NAV_LINKS.map((item, idx) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{ animationDelay: `${idx * 60}ms` }}
                  className={`animate-rise rounded-lg px-2 py-3 font-display text-2xl font-bold transition-colors ${
                    active ? 'text-primary' : 'text-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              style={{ animationDelay: '240ms' }}
              className="animate-rise mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="mt-4 flex items-center justify-center gap-3 border-t border-border pt-4">
              <a
                href={COMPANY_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pesher Creations on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                <InstagramIcon className="h-4 w-4" />
                {COMPANY_INFO.socials.instagram.handle}
              </a>
              <a
                href={COMPANY_INFO.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pesher Creations on TikTok"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary"
              >
                <TikTokIcon className="h-4 w-4" />
                {COMPANY_INFO.socials.tiktok.handle}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 font-sans">{children}</main>

      <footer className="bg-ink-gradient text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:py-16 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-black sm:text-3xl">{COMPANY_INFO.name}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-accent sm:text-sm">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-4 space-y-2 text-xs sm:text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2 opacity-85 transition hover:text-accent hover:opacity-100"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
              </a>
              <p className="flex flex-wrap items-center gap-2 opacity-80">
                <Phone className="h-4 w-4 text-accent" />
                <a href="tel:+256701045450" className="hover:text-accent">
                  +256 701 045 450
                </a>
                <span>·</span>
                <a href="tel:+256770504359" className="hover:text-accent">
                  +256 770 504 359
                </a>
              </p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex w-fit items-center gap-2 opacity-85 transition hover:text-accent hover:opacity-100"
              >
                <Mail className="h-4 w-4 text-accent" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm leading-7 opacity-80">
              Design, construction, power and civil works across Uganda. Integrity, durability and
              local expertise on every site.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={COMPANY_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Pesher Creations on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-ink-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{COMPANY_INFO.socials.instagram.handle}</span>
              </a>
              <a
                href={COMPANY_INFO.socials.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Pesher Creations on TikTok"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-ink-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>{COMPANY_INFO.socials.tiktok.handle}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="w-fit opacity-80 transition-opacity hover:text-accent hover:opacity-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/10 pt-3 text-xs">
              <Link
                to="/privacy-policy"
                className="opacity-75 transition-opacity hover:text-accent hover:opacity-100"
              >
                Privacy Policy
              </Link>
              <Link
                to="/cookie-policy"
                className="opacity-75 transition-opacity hover:text-accent hover:opacity-100"
              >
                Cookie Policy
              </Link>
              <button
                type="button"
                onClick={triggerCookieSettings}
                className="text-left opacity-75 transition-opacity hover:text-accent hover:opacity-100"
              >
                Cookie Settings
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-6 text-center text-xs opacity-60">
          © {new Date().getFullYear()} {COMPANY_INFO.name} · {COMPANY_INFO.email} · Uganda
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${COMPANY_INFO.name} on WhatsApp (${COMPANY_INFO.whatsappDisplay})`}
        className="group fixed bottom-5 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg ring-4 ring-[#25D366]/25 transition-all duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-xl sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-bold tracking-tight sm:inline">
          Chat on WhatsApp
        </span>
      </a>

      <CookieConsent />
    </div>
  );
}
