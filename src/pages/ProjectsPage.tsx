import React, { useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Construction',
  '3D Concepts',
  'Civil Works',
  'Electro-Mechanical',
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectItem['category']>('All');

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Built to last, delivered on time."
        image="/images/pesher-design1.jpg"
      />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
        {/* Responsive Category Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-card text-foreground hover:bg-secondary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {visibleProjects.map((proj, idx) => (
            <Reveal key={proj.id} delay={(idx % 2) * 100}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-ink shadow-sm">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="bg-scrim absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-ink-foreground sm:p-7">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-accent sm:text-xs">
                    {proj.kind}
                  </p>
                  <h2 className="mt-1.5 text-xl font-bold sm:mt-2 sm:text-2xl">{proj.title}</h2>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
