import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 pt-20 text-center">
      <p className="font-display text-7xl font-black text-primary sm:text-8xl">404</p>
      <h1 className="mt-3 text-2xl font-black sm:text-3xl">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
      >
        Go home
      </Link>
    </section>
  );
}
