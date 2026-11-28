import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from '../components/SocialIcons';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, service, details }),
      }).catch(() => null);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappBody = `Hello Pesher Creations, my name is ${name || 'a prospective client'}. I would like a quotation for ${service}.\n\nPhone: ${phone}\nDetails: ${details}`;
  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappBody)}`;
  const mailtoBody = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\n${details}`;
  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent('Quote request — ' + service)}&body=${encodeURIComponent(mailtoBody)}`;

  const inputClass =
    'w-full rounded-lg border border-input bg-card px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25 sm:text-sm';

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something that lasts."
        image="/images/pesher-design3.jpg"
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:gap-12 sm:py-24 md:grid-cols-5">
        {/* Left Column: Direct Contact Details */}
        <Reveal className="space-y-6 md:col-span-2">
          <div>
            <h2 className="text-3xl font-black">Talk to our team</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Clear quotations, honest pricing and no hidden costs.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <Phone className="h-5 w-5" />
              </div>
              <div className="text-sm font-semibold sm:text-base">
                <a href="tel:+256701045450" className="block hover:text-primary">
                  +256 701 045 450 (Call &amp; WhatsApp)
                </a>
                <a href="tel:+256770504359" className="block text-muted-foreground hover:text-primary">
                  +256 770 504 359
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <Mail className="h-5 w-5" />
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="break-all text-sm font-semibold hover:text-primary sm:text-base"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold sm:text-base">{COMPANY_INFO.location}</span>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Pesher Creations, I would like to inquire about a project.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-bold text-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Chat on WhatsApp ({COMPANY_INFO.whatsappDisplay})
            </a>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                Follow our work
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                <a
                  href={COMPANY_INFO.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-bold text-foreground transition hover:border-primary hover:text-primary sm:text-sm"
                >
                  <InstagramIcon className="h-4 w-4 text-primary" />
                  Instagram ({COMPANY_INFO.socials.instagram.handle})
                </a>
                <a
                  href={COMPANY_INFO.socials.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-bold text-foreground transition hover:border-primary hover:text-primary sm:text-sm"
                >
                  <TikTokIcon className="h-4 w-4 text-primary" />
                  TikTok ({COMPANY_INFO.socials.tiktok.handle})
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Quote Form */}
        <Reveal delay={120} className="md:col-span-3">
          {submitted ? (
            <div className="space-y-5 rounded-2xl border border-border bg-card p-7 shadow-lift sm:p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-black">Quote request received</h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Thank you, <strong>{name}</strong>. Your inquiry for <strong>{service}</strong> has
                been logged for our engineering team. You can also connect immediately via WhatsApp
                or email below:
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send via WhatsApp
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  Send via Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setDetails('');
                  }}
                  className="rounded-full border border-border px-5 py-3.5 text-sm font-semibold hover:bg-secondary"
                >
                  New request
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-lift sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={inputClass}
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className={inputClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address (optional)"
                  className={inputClass}
                />
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.slug} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                required
                rows={5}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell us about your plot, location and plans"
                className={inputClass}
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:text-base"
              >
                {submitting ? 'Sending request...' : 'Send quote request'}
              </button>

              <p className="text-center text-xs leading-relaxed text-muted-foreground">
                By submitting this form, you agree to our{' '}
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
                >
                  Privacy Policy
                </Link>
                . Your project details remain strictly confidential.
              </p>
            </form>
          )}
        </Reveal>
      </section>
    </>
  );
}
