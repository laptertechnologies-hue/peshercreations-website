import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function CtaBand() {
  return (
    <section className="px-4 pb-20 sm:px-5 sm:pb-24">
      <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-accent px-6 py-14 text-center text-accent-foreground sm:px-8 sm:py-16 md:py-20">
        <h2 className="text-3xl font-black sm:text-4xl md:text-5xl">Ready to break ground?</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm opacity-85 sm:text-base">
          Tell us about your plot and plans. We'll come back with a clear, honest quotation.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-base"
        >
          Get a free quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
