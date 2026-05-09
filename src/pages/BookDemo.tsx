import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import {
  getDemoBookingUrlOrNull,
  getSchedulerEmbedSrc,
} from '../utils/demo';
import { Reveal } from '../components/ui/Reveal';

const BOOK_PATH = '/book-demo';

/** Host for Calendly embed_domain on first paint (SPA; no SSR). */
function embedHost(): string {
  if (typeof window === 'undefined') return 'undash-cop.com';
  return window.location.hostname || 'undash-cop.com';
}

const BookDemo = () => {
  const rawExternal = getDemoBookingUrlOrNull();
  const iframeSrc = rawExternal
    ? getSchedulerEmbedSrc(rawExternal, embedHost())
    : null;

  return (
    <div className="w-full" style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Book a Demo"
        description="Schedule a live walkthrough with Undash-cop. See our products in context, ask technical questions, and align on next steps."
        keywords="book a demo, schedule demo, Undash-cop, product tour, enterprise software"
        canonicalUrl={siteCanonical(BOOK_PATH)}
      />

      <section
        className={`bg-white ${iframeSrc ? 'pt-20 pb-8 md:pb-10' : 'pt-28 pb-16'}`}
        style={{ borderBottom: '1px solid var(--c-border)' }}
      >
        <div className="container-custom max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="eyebrow">Schedule</p>
            <h1
              className="font-display font-bold leading-[1.15] tracking-[-0.02em] mt-1 mb-4"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.25rem)', color: 'var(--c-text-1)' }}
            >
              Book a demo
            </h1>
            <p className="font-body text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              {iframeSrc
                ? 'Pick a time that works for you. The scheduler opens below — you can complete booking without leaving this page.'
                : 'Online scheduling is not configured yet. Reach out through our contact form and we will set up a session.'}
            </p>
          </Reveal>
        </div>
      </section>

      {iframeSrc ? (
        <section className="w-full bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <Reveal delay={0.08}>
            <iframe
              title="Book a demo — scheduling"
              src={iframeSrc}
              className="w-full border-0 block max-w-none"
              style={{
                /* Fits the viewport below hero; capped so we don’t reserve thousands of px of empty iframe */
                height: 'min(920px, max(800px, calc(100dvh - 21rem)))',
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allow="camera; microphone; fullscreen; clipboard-write; autoplay"
            />
            <p
              className="font-body text-xs py-4 px-4 text-center border-t"
              style={{ color: 'var(--c-text-3)', borderColor: 'var(--c-border)' }}
            >
              Having trouble loading the scheduler?{' '}
              <a
                href={rawExternal ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
                style={{ color: 'var(--c-blue)' }}
              >
                Open in a new tab
              </a>
              {' · '}
              <Link to="/contact" className="underline underline-offset-2" style={{ color: 'var(--c-blue)' }}>
                Contact us instead
              </Link>
            </p>
          </Reveal>
        </section>
      ) : (
        <section className="section-padding pb-24">
          <div className="container-custom max-w-xl">
            <Reveal delay={0.06}>
              <div
                className="rounded-2xl p-8 md:p-10 text-center"
                style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'var(--c-navy-light)' }}
                >
                  <CalendarDays className="w-7 h-7" style={{ color: 'var(--c-navy)' }} />
                </div>
                <h2 className="font-display font-semibold text-xl mb-3" style={{ color: 'var(--c-text-1)' }}>
                  Request a demo via contact
                </h2>
                <p className="font-body text-sm leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
                  Share your goals, stack, and timeline — we will reply with available slots and a tailored walkthrough.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  Go to contact <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
};

export default BookDemo;
