import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Activity } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { INFRA_STATUS_URL } from '../data/statusPageConfig';

const Status = () => {
  useEffect(() => {
    window.location.replace(INFRA_STATUS_URL);
  }, []);

  return (
    <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="System status — Undash-cop"
        description="Live availability for Undash-cop UDC infrastructure — edge, data, identity, and application services."
        canonicalUrl={INFRA_STATUS_URL}
        keywords="status page, uptime, Undash-cop infrastructure, system health"
      />

      <div className="container-custom section-padding max-w-lg mx-auto text-center">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{ background: 'var(--c-blue-light)' }}
        >
          <Activity className="w-7 h-7" style={{ color: 'var(--c-blue)' }} aria-hidden />
        </div>

        <h1 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--c-text-1)' }}>
          Redirecting to system status…
        </h1>
        <p className="font-body text-sm leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
          Live probes for the Undash-cop UDC stack are hosted on our dedicated status site. If you are not redirected
          automatically, use the link below.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={INFRA_STATUS_URL}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
            style={{ background: 'var(--c-blue)', color: '#ffffff' }}
          >
            Open status dashboard
            <ExternalLink className="w-4 h-4" aria-hidden />
          </a>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold border transition-colors"
            style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-1)' }}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Status;
