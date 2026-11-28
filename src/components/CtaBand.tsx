import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './SocialIcons';

export function CtaBand() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Pesher Creations, I would like a quotation for my project.'
  )}`;

  return (
    <section className="px-4 pb-20 sm:px-5 sm:pb-24">
      <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-accent px-6 py-14 text-center text-accent-foreground sm:px-8 sm:py-16 md:py-20">
        <h2 className="text-3xl font-black sm:text-4xl md:text-5xl">Ready to break ground?</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm opacity-85 sm:text-base">
          Tell us about your plot and plans. We'll come back with a clear, honest quotation.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-base"
          >
            Get a free quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent-foreground/25 bg-white/85 px-6 py-3.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 hover:bg-white sm:py-4 sm:text-base"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#1da851]" />
            WhatsApp {COMPANY_INFO.whatsappDisplay}
          </a>
        </div>

        <p className="mt-5 inline-flex items-center justify-center gap-1.5 text-xs font-semibold opacity-85 sm:text-sm">
          <Mail className="h-4 w-4" />
          <a href={`mailto:${COMPANY_INFO.email}`} className="underline underline-offset-2">
            {COMPANY_INFO.email}
          </a>
        </p>
      </Reveal>
    </section>
  );
}
