import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        image="/images/pesher-design3.jpg"
      />

      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <Reveal className="space-y-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="border-b border-border pb-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Effective Date: November 28, 2026
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <strong>{COMPANY_INFO.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;) respects your privacy and is committed to protecting personal
              information shared with us through <strong>peshercreations.com</strong>, phone, email
              ({COMPANY_INFO.email}), or WhatsApp ({COMPANY_INFO.whatsappDisplay}), in accordance
              with the Data Protection and Privacy Act of Uganda and applicable international
              standards.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">1. Information We Collect</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              We only collect information necessary to prepare accurate construction, architectural,
              surveying, and engineering quotations and to communicate with you:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <li>
                <strong className="text-foreground">Quote &amp; Inquiry Details:</strong> Your name,
                telephone number, optional email address, selected service category, plot location,
                and project brief submitted via our Contact &amp; Quote form.
              </li>
              <li>
                <strong className="text-foreground">Direct Communications:</strong> Records of
                correspondence when you contact our engineers by phone, email, or WhatsApp.
              </li>
              <li>
                <strong className="text-foreground">Technical &amp; Security Data:</strong> Basic
                request metadata (such as IP address, browser type, and timestamps) processed
                strictly to maintain server security, prevent spam, and keep our website reliable.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">2. How We Use Your Information</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <li>Preparing Bills of Quantities (BoQ), architectural concepts, and cost estimates.</li>
              <li>Scheduling site visits, land surveys, or technical consultations at your request.</li>
              <li>Responding to questions and providing ongoing project updates.</li>
              <li>Maintaining website security, fraud prevention, and legal compliance.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">3. Data Sharing &amp; Confidentiality</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              We <strong>never sell, rent, or trade</strong> your personal information or project
              plans to third parties. Access to client inquiries is restricted to authorized{' '}
              {COMPANY_INFO.name} engineers and project staff, or trusted infrastructure providers
              bound by confidentiality obligations. If you click to message us via WhatsApp or your
              email client, those external platforms process messages under their own privacy terms.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">4. Cookies &amp; Local Storage</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              We use essential storage to remember your cookie consent choices and protect site
              forms, along with optional functional and analytics cookies only if you opt in. For
              full details or to adjust your choices anytime, visit our{' '}
              <Link
                to="/cookie-policy"
                className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">5. Data Retention &amp; Security</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Quote inquiries are retained only as long as reasonably required to follow up on your
              request, execute an agreed project, or meet statutory record-keeping requirements. Our
              website enforces HTTPS/TLS encryption and strict browser security headers to safeguard
              transmitted data.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-black sm:text-2xl">6. Your Rights</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              You have the right to request access to the personal data we hold about you, ask for
              corrections to inaccurate details, withdraw consent for optional processing, or
              request deletion of your inquiry records where no legal retention obligation applies.
            </p>
          </div>

          <div className="rounded-xl bg-secondary/60 p-5 sm:p-6">
            <h2 className="text-lg font-black sm:text-xl">7. Contact Us About Privacy</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              For any privacy questions or data requests, contact {COMPANY_INFO.name} directly:
            </p>
            <div className="mt-3 space-y-1 text-sm font-semibold text-foreground">
              <p>Email: {COMPANY_INFO.email}</p>
              <p>Phone: {COMPANY_INFO.phones.join(' · ')}</p>
              <p>Location: {COMPANY_INFO.location}</p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
