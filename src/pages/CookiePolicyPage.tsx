import React from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { triggerCookieSettings } from '../components/CookieConsent';

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Transparency"
        title="Cookie Policy"
        image="/images/pesher-design2.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <Reveal className="space-y-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Effective Date: November 28, 2026
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                How {COMPANY_INFO.name} uses cookies and browser storage on{' '}
                <strong>peshercreations.com</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={triggerCookieSettings}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground transition hover:-translate-y-0.5 sm:text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Manage Cookie Preferences
            </button>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">1. What Are Cookies?</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Cookies and local storage entries are small text records stored by your web browser
              when you visit a website. They help websites remember your privacy preferences, keep
              forms secure, and ensure pages load reliably across mobile and desktop devices.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-black sm:text-2xl">2. Categories of Cookies We Use</h2>

            <div className="grid gap-4">
              <div className="rounded-xl border border-border bg-secondary/40 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold">Strictly Necessary Cookies</h3>
                  <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-bold text-primary">
                    Always Active
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Essential for core website operation, HTTPS security, rate-limit protection on
                  quote requests, and storing your cookie consent choice (
                  <code className="rounded bg-card px-1.5 py-0.5 text-xs text-foreground">
                    pesher_consent
                  </code>{' '}
                  &amp;{' '}
                  <code className="rounded bg-card px-1.5 py-0.5 text-xs text-foreground">
                    pesher_cookie_consent_v1
                  </code>
                  , valid for up to 12 months).
                </p>
              </div>

              <div className="rounded-xl border border-border p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold">Functional Preference Cookies</h3>
                  <span className="rounded-full bg-accent/25 px-3 py-0.5 text-xs font-bold text-foreground">
                    Optional
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Allow the site to remember helpful interface settings such as selected service
                  categories when requesting a quotation.
                </p>
              </div>

              <div className="rounded-xl border border-border p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold">Performance &amp; Analytics Cookies</h3>
                  <span className="rounded-full bg-accent/25 px-3 py-0.5 text-xs font-bold text-foreground">
                    Optional
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Help us understand aggregate traffic patterns (such as which services or project
                  galleries are most helpful) so we can improve site speed and content. Disabled by
                  default unless you accept them.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">3. Controlling or Deleting Cookies</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              You can update your consent at any time using the{' '}
              <button
                type="button"
                onClick={triggerCookieSettings}
                className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
              >
                Cookie Settings
              </button>{' '}
              panel on this website, or clear cookies directly through your browser settings
              (Chrome, Safari, Firefox, or Edge). For broader details on how we handle personal
              data, please review our{' '}
              <Link
                to="/privacy-policy"
                className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
