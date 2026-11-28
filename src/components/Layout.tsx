import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { CookieConsent, triggerCookieSettings } from './CookieConsent';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Pesher Constructions — Building Excellence Across Uganda',
    description:
      'Architectural design, building construction, power systems and civil works across Uganda. Honest pricing, skilled crews.',
  },
  '/services': {
    title: 'Services — Pesher Constructions',
    description:
      'Architectural design and 3D concepts, building construction, power and electro-mechanical, civil works, land surveying and consultancy.',
  },
  '/projects': {
    title: 'Projects — Pesher Constructions',
    description:
      'Homes in Mukono and Kakiri, 3D concepts, box culverts, drainage and electro-mechanical installations by Pesher.',
  },
  '/contact': {
    title: 'Contact & Quotes — Pesher Constructions',
    description:
      'Request a clear, honest quotation for design, construction, power or civil works in Uganda.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Pesher Constructions',
    description:
      'How Pesher Constructions collects, uses, and protects your personal and project inquiry information.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy — Pesher Constructions',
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
              alt="Pesher Constructions"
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
            <p className="mt-4 text-xs opacity-75">
              {COMPANY_INFO.phones.join(' · ')}
            </p>
            <p className="mt-1 text-xs opacity-75">{COMPANY_INFO.email}</p>
          </div>

          <p className="text-sm leading-7 opacity-80">
            Design, construction, power and civil works across Uganda. Integrity, durability and
            local expertise on every site.
          </p>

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
          © {new Date().getFullYear()} {COMPANY_INFO.name} · Uganda
        </div>
      </footer>

      <CookieConsent />
    </div>
  );
}
