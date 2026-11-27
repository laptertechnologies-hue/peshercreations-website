import React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  image: string;
}

export function PageHero({ eyebrow, title, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-ink sm:min-h-[60vh]">
      <img
        src={image}
        alt=""
        className="animate-kenburns absolute inset-0 h-full w-full object-cover"
      />
      <div className="bg-scrim absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-28 text-ink-foreground sm:pb-14 sm:pt-32">
        <p className="animate-rise text-xs font-bold uppercase tracking-[0.28em] text-accent sm:text-sm sm:tracking-[0.3em]">
          {eyebrow}
        </p>
        <h1
          className="animate-rise mt-3 max-w-3xl text-3xl font-black leading-[1.06] sm:mt-4 sm:text-5xl md:text-6xl"
          style={{ animationDelay: '120ms' }}
        >
          {title}
        </h1>
        <div className="animate-draw mt-5 h-1 w-20 bg-accent sm:mt-6 sm:w-24" />
      </div>
    </section>
  );
}
