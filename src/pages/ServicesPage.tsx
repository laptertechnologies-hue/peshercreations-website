import React from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="From family homes to large-scale infrastructure."
        image="/images/pesher-roof.jpg"
      />

      <section className="mx-auto max-w-7xl space-y-20 px-5 py-20 sm:space-y-24 sm:py-24">
        {SERVICES.map((svc, idx) => {
          const swapImageRight = idx % 2 === 1;
          return (
            <Reveal key={svc.slug}>
              <div
                id={svc.slug}
                className="grid scroll-mt-28 items-center gap-8 sm:gap-10 md:grid-cols-2"
              >
                <div className={swapImageRight ? 'md:order-2' : ''}>
                  <div className="overflow-hidden rounded-xl shadow-lift">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className={swapImageRight ? 'md:order-1' : ''}>
                  <p className="font-display text-5xl font-black text-accent sm:text-6xl">
                    {svc.num}
                  </p>
                  <h2 className="mt-2 text-2xl font-black sm:text-3xl md:text-4xl">{svc.title}</h2>
                  <p className="mt-2 font-semibold text-primary">{svc.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {svc.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {svc.items.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      <CtaBand />
    </>
  );
}
