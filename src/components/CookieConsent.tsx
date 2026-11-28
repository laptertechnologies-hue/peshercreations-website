import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  functional: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'pesher_cookie_consent_v1';
export const OPEN_COOKIE_SETTINGS_EVENT = 'pesher:open-cookie-settings';

function readStoredConsent(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.essential === true) {
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        functional: Boolean(parsed.functional),
        updatedAt: String(parsed.updatedAt || new Date().toISOString()),
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function persistConsent(prefs: CookiePreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    const summary = `e1_a${prefs.analytics ? 1 : 0}_f${prefs.functional ? 1 : 0}`;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `pesher_consent=${summary}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
  } catch {
    // Ignore storage write errors
  }
}

export function triggerCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [functional, setFunctional] = useState(true);

  useEffect(() => {
    const existing = readStoredConsent();
    if (!existing) {
      setVisible(true);
    } else {
      setAnalytics(existing.analytics);
      setFunctional(existing.functional);
    }

    const handleOpen = () => {
      const latest = readStoredConsent();
      if (latest) {
        setAnalytics(latest.analytics);
        setFunctional(latest.functional);
      }
      setCustomizing(true);
      setVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
  }, []);

  const saveDecision = (nextAnalytics: boolean, nextFunctional: boolean) => {
    persistConsent({
      essential: true,
      analytics: nextAnalytics,
      functional: nextFunctional,
      updatedAt: new Date().toISOString(),
    });
    setAnalytics(nextAnalytics);
    setFunctional(nextFunctional);
    setCustomizing(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent preferences"
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-4xl rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-lift sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold sm:text-xl">
                Your privacy &amp; cookie preferences
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                We use strictly necessary cookies to keep{' '}
                <strong className="font-semibold text-foreground">peshercreations.com</strong>{' '}
                secure and reliable, plus optional cookies to remember your preferences and
                understand how visitors explore our projects. Read our{' '}
                <Link
                  to="/cookie-policy"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
                >
                  Cookie Policy
                </Link>{' '}
                and{' '}
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          {customizing && (
            <button
              type="button"
              aria-label="Close preferences"
              onClick={() => setCustomizing(false)}
              className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {customizing && (
          <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-secondary/45 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Essential
                </span>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  Always on
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Required for core navigation, quote form security, and saving your consent choice.
              </p>
            </div>

            <label className="cursor-pointer rounded-xl border border-border bg-background p-3.5 transition hover:border-primary/50">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Functional
                </span>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="h-4 w-4 accent-[#1d378f]"
                />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Remembers interface preferences and smoother inquiry workflows across visits.
              </p>
            </label>

            <label className="cursor-pointer rounded-xl border border-border bg-background p-3.5 transition hover:border-primary/50">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Analytics
                </span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-[#1d378f]"
                />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Helps us measure page performance in aggregate without selling personal data.
              </p>
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          {!customizing ? (
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-secondary sm:text-sm"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Customize
            </button>
          ) : (
            <button
              type="button"
              onClick={() => saveDecision(analytics, functional)}
              className="rounded-full border border-primary px-4 py-2 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground sm:text-sm"
            >
              Save preferences
            </button>
          )}

          <button
            type="button"
            onClick={() => saveDecision(false, false)}
            className="rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground transition hover:bg-border sm:text-sm"
          >
            Essential only
          </button>

          <button
            type="button"
            onClick={() => saveDecision(true, true)}
            className="rounded-full bg-accent px-5 py-2 text-xs font-bold text-accent-foreground transition hover:-translate-y-0.5 sm:text-sm"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
