import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AUDIENCES, PILLARS, PROJECTS, SERVICES } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';

export default function HomePage() {
  const marqueeServices = [...SERVICES, ...SERVICES];
  const recentProjects = PROJECTS.slice(0, 3);

  return (
    <>
      {/* 1. Fullscreen Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
        <img
          src="/images/pesher-hero.jpg"
          alt="Modern residential building by Pesher"
          className="animate-kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div className="bg-scrim absolute inset-0" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-28 text-ink-foreground sm:pb-20 sm:pt-32">
          <p className="animate-rise text-xs font-bold uppercase tracking-[0.26em] text-accent sm:text-sm sm:tracking-[0.3em]">
            Pesher Constructions · Uganda
          </p>
          <h1
            className="animate-rise mt-4 max-w-4xl text-4xl font-black leading-[0.98] sm:mt-5 sm:text-6xl md:text-8xl"
            style={{ animationDelay: '120ms' }}
          >
            Anchoring possibility.
          </h1>
          <p
            className="animate-rise mt-5 max-w-xl text-base leading-relaxed opacity-90 sm:mt-6 sm:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            International construction standards with Ugandan practicality, from family homes to
            large-scale infrastructure.
          </p>

          <div
            className="animate-rise mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: '360ms' }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              Start your project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-4 text-sm font-bold text-ink-foreground transition-colors hover:bg-white/10 sm:text-base"
            >
              See our work
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Marquee Strip */}
      <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground sm:py-5">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-lg font-bold sm:gap-12 sm:text-xl">
          {marqueeServices.map((svc, idx) => (
            <span key={`${svc.slug}-${idx}`} className="inline-flex items-center gap-10 sm:gap-12">
              <span>{svc.title}</span>
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Who We Are */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-24">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary sm:text-sm sm:tracking-[0.3em]">
            Who we are
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-black sm:text-4xl md:text-5xl">
            A fast-growing firm built on integrity, durability and local expertise.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.num} delay={idx * 120}>
              <div className="group h-full rounded-xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift sm:p-8">
                <p className="font-display text-4xl font-black text-accent sm:text-5xl">
                  {pillar.num}
                </p>
                <h3 className="mt-4 text-xl font-bold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* On-Site Leadership & Crew Highlight */}
        <Reveal delay={180} className="mt-10">
          <div className="grid gap-5 overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6 md:grid-cols-12 md:items-center">
            <div className="overflow-hidden rounded-xl md:col-span-5">
              <img
                src="/images/pesher-team-directors.jpg"
                alt="Pesher Constructions leadership team on site"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="px-2 py-1 md:col-span-7 md:px-4">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-primary">
                Hands-on Ugandan leadership
              </p>
              <h3 className="mt-2 text-2xl font-black sm:text-3xl">
                Accountable engineers and site supervisors from day one.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                With our own fleet of machinery, locally sourced aggregates and dedicated project
                engineers on the ground across Kampala, Mukono, Wakiso and beyond, we keep quality
                high and timelines predictable.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. What We Do */}
      <section className="bg-ink-gradient py-20 text-ink-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent sm:text-sm sm:tracking-[0.3em]">
                What we do
              </p>
              <h2 className="mt-3 text-3xl font-black sm:mt-4 sm:text-4xl md:text-5xl">
                One team, design to handover.
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-bold text-accent sm:text-base"
            >
              All services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.slug} delay={(idx % 3) * 100}>
                <Link
                  to={`/services#${svc.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-xl"
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="bg-scrim absolute inset-0" />
                  <div className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-ink-foreground backdrop-blur-sm transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="text-lg font-bold leading-snug sm:text-xl">{svc.title}</h3>
                    <p className="mt-1 text-xs opacity-85 sm:text-sm">{svc.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who We Build For */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:gap-12 sm:py-24 md:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-primary sm:text-sm sm:tracking-[0.3em]">
            Who we build for
          </p>
          <h2 className="mt-3 text-3xl font-black sm:mt-4 sm:text-4xl md:text-5xl">
            From a first family home to public infrastructure.
          </h2>
          <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
            {AUDIENCES.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <img
              src="/images/pesher-design4.jpg"
              alt="Mukono residential project"
              className="aspect-[3/4] w-full rounded-xl object-cover shadow-lift"
              loading="lazy"
            />
            <img
              src="/images/pesher-bungalow.jpg"
              alt="Bungalow in Kakiri"
              className="mt-8 aspect-[3/4] w-full rounded-xl object-cover shadow-lift sm:mt-12"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>

      {/* 6. Recent Work */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:pb-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-black sm:text-4xl md:text-5xl">Recent work</h2>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-bold text-primary sm:text-base"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 md:grid-cols-3">
          {recentProjects.map((proj, idx) => (
            <Reveal key={proj.id} delay={idx * 120}>
              <Link
                to="/projects"
                className="group block overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lift"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    {proj.kind}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold">{proj.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. CTA Band */}
      <CtaBand />
    </>
  );
}
