import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Loader2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import { Reveal } from '../components/ui/Reveal';
import {
  fetchBookingQueues,
  redirectToQueueBooking,
  STATIC_BOOKING_QUEUES,
  type BookingQueue,
} from '../services/demoBookingApi';

const BOOK_PATH = '/book-demo';

const BookDemo = () => {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get('queue')?.trim() || '';

  const [queues, setQueues] = useState<BookingQueue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(preselected);

  useEffect(() => {
    let active = true;
    fetchBookingQueues()
      .then((list) => {
        if (!active) return;
        setQueues(list);
        if (preselected && list.some((q) => q.slug === preselected)) {
          redirectToQueueBooking(preselected);
        }
      })
      .catch(() => {
        if (!active) return;
        setQueues(STATIC_BOOKING_QUEUES);
        setError('Using default demo options — live list temporarily unavailable.');
        if (preselected && STATIC_BOOKING_QUEUES.some((q) => q.slug === preselected)) {
          redirectToQueueBooking(preselected);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [preselected]);

  const teamQueues = useMemo(() => queues.filter((q) => q.queue_type === 'team'), [queues]);
  const productQueues = useMemo(() => queues.filter((q) => q.queue_type === 'product'), [queues]);

  const handleContinue = () => {
    if (!selectedSlug) return;
    redirectToQueueBooking(selectedSlug);
  };

  return (
    <div className="w-full" style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Book a Demo"
        description="Schedule a live walkthrough with Undash-cop. Choose a product or team — we'll match you with an available specialist."
        keywords="book a demo, schedule demo, Undash-cop, product tour, enterprise software"
        canonicalUrl={siteCanonical(BOOK_PATH)}
      />

      <section className="bg-white pt-28 pb-12" style={{ borderBottom: '1px solid var(--c-border)' }}>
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
              Choose what you&apos;d like to explore. You&apos;ll pick a time on our scheduling app — a team member
              will join based on availability (not a specific person you select).
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-padding pb-24">
        <div className="container-custom max-w-2xl">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-gray-600">
              <Loader2 className="w-5 h-5 animate-spin" />
              Loading demo options…
            </div>
          ) : (
            <Reveal delay={0.06}>
              {error ? (
                <p className="text-sm text-center mb-6" style={{ color: 'var(--c-text-3)' }}>
                  {error}
                </p>
              ) : null}

              {teamQueues.length > 0 && (
                <div className="mb-10">
                  <h2 className="font-display font-semibold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>
                    By team
                  </h2>
                  <div className="space-y-2">
                    {teamQueues.map((q) => (
                      <label
                        key={q.slug}
                        className="flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors"
                        style={{
                          border: `1.5px solid ${selectedSlug === q.slug ? 'var(--c-blue)' : 'var(--c-border)'}`,
                          background: selectedSlug === q.slug ? 'var(--c-navy-light)' : 'var(--c-surface)',
                        }}
                      >
                        <input
                          type="radio"
                          name="queue"
                          value={q.slug}
                          checked={selectedSlug === q.slug}
                          onChange={() => setSelectedSlug(q.slug)}
                          className="mt-1"
                        />
                        <div>
                          <span className="font-body font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                            {q.name}
                          </span>
                          {q.description ? (
                            <p className="font-body text-xs mt-1" style={{ color: 'var(--c-text-2)' }}>
                              {q.description}
                            </p>
                          ) : null}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {productQueues.length > 0 && (
                <div className="mb-10">
                  <h2 className="font-display font-semibold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>
                    By product
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {productQueues.map((q) => (
                      <label
                        key={q.slug}
                        className="flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors"
                        style={{
                          border: `1.5px solid ${selectedSlug === q.slug ? 'var(--c-blue)' : 'var(--c-border)'}`,
                          background: selectedSlug === q.slug ? 'var(--c-navy-light)' : 'var(--c-surface)',
                        }}
                      >
                        <input
                          type="radio"
                          name="queue"
                          value={q.slug}
                          checked={selectedSlug === q.slug}
                          onChange={() => setSelectedSlug(q.slug)}
                          className="mt-1"
                        />
                        <span className="font-body font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                          {q.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <button
                  type="button"
                  disabled={!selectedSlug}
                  onClick={handleContinue}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150 disabled:opacity-50"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                >
                  Continue to scheduling <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                >
                  Contact us instead
                </Link>
              </div>

              <div
                className="mt-12 rounded-2xl p-6 text-center"
                style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
              >
                <CalendarDays className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--c-navy)' }} />
                <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
                  Scheduling opens on{' '}
                  <strong>app.undash-cop.com</strong> — same secure booking used by our team internally.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
};

export default BookDemo;
