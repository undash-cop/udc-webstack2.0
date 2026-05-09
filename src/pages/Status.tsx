import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import { API_ENDPOINTS } from '../config/api';
import {
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Clock,
  RefreshCw,
  ExternalLink,
  Activity,
  Info,
} from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import {
  STATUS_PAGE_INTRO,
  STATUS_METHODOLOGY,
  STATUS_SERVICES,
  EXTERNAL_STATUS_LINKS,
  RECENT_INCIDENTS,
  type ServiceLevel,
} from '../data/statusPageConfig';

type DisplayRow = {
  id: string;
  name: string;
  description: string;
  scope: string;
  Icon: (typeof STATUS_SERVICES)[0]['Icon'];
  level: ServiceLevel;
  detail: string;
  uptimeLabel: string;
};

const Status = () => {
  const [apiLevel, setApiLevel] = useState<ServiceLevel>('unknown');
  const [apiLatencyMs, setApiLatencyMs] = useState<number | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [checkedAt, setCheckedAt] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);

  const runHealthCheck = useCallback(async () => {
    setLoading(true);
    setHealthError(null);
    const ac = new AbortController();
    const t = window.setTimeout(() => ac.abort(), 10000);
    const t0 = performance.now();
    try {
      const res = await fetch(API_ENDPOINTS.HEALTH, {
        method: 'GET',
        signal: ac.signal,
        cache: 'no-store',
        credentials: 'omit',
      });
      const ms = Math.round(performance.now() - t0);
      setApiLatencyMs(ms);
      if (!res.ok) {
        setApiLevel('degraded');
        setHealthError(`HTTP ${res.status}`);
        setCheckedAt(new Date());
        return;
      }
      const data = (await res.json().catch(() => null)) as { status?: string } | null;
      if (data?.status === 'OK') {
        setApiLevel('operational');
      } else {
        setApiLevel('degraded');
        setHealthError('Unexpected health payload');
      }
      setCheckedAt(new Date());
    } catch (e) {
      setApiLatencyMs(null);
      setApiLevel('unknown');
      setHealthError(e instanceof Error && e.name === 'AbortError' ? 'Request timed out' : 'Health check unavailable');
      setCheckedAt(new Date());
    } finally {
      window.clearTimeout(t);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runHealthCheck();
  }, [runHealthCheck]);

  const overall = useMemo(() => {
    if (apiLevel === 'outage') return { level: 'outage' as const, title: 'Service disruption', summary: 'API health check reports a problem.' };
    if (apiLevel === 'degraded') return { level: 'degraded' as const, title: 'Degraded performance', summary: 'The API health check did not return a clean OK.' };
    if (apiLevel === 'unknown') return { level: 'degraded' as const, title: 'Partial visibility', summary: 'We could not verify API health from your browser (network, CORS, or timeout). Other systems are expected to be healthy.' };
    return { level: 'operational' as const, title: 'All systems operational', summary: 'Public API health check succeeded. Other rows follow our standard deployment model.' };
  }, [apiLevel]);

  const rows: DisplayRow[] = useMemo(() => {
    return STATUS_SERVICES.map((s) => {
      if (s.id === 'api') {
        const detail =
          apiLevel === 'operational' && apiLatencyMs != null
            ? `Last probe: ${apiLatencyMs} ms`
            : apiLevel === 'unknown'
              ? healthError || 'Probe did not complete'
              : healthError || 'See health endpoint';
        return {
          ...s,
          level: apiLevel,
          detail,
        };
      }
      return {
        ...s,
        level: 'operational' as ServiceLevel,
        detail: s.scope,
      };
    });
  }, [apiLevel, apiLatencyMs, healthError]);

  const statusStructuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'System status — Undash-cop',
      description:
        'Live and informational status for Undash-cop web properties, API worker health, and dependency overview.',
      url: siteCanonical('/status'),
    }),
    [],
  );

  const StatusGlyph = ({ level }: { level: ServiceLevel }) => {
    if (level === 'operational') return <CheckCircle className="w-5 h-5 shrink-0" style={{ color: '#16A34A' }} aria-hidden />;
    if (level === 'degraded') return <AlertTriangle className="w-5 h-5 shrink-0" style={{ color: '#D97706' }} aria-hidden />;
    if (level === 'outage') return <XCircle className="w-5 h-5 shrink-0" style={{ color: '#DC2626' }} aria-hidden />;
    return <HelpCircle className="w-5 h-5 shrink-0" style={{ color: '#64748B' }} aria-hidden />;
  };

  const statusLabel = (s: ServiceLevel) => {
    if (s === 'operational') return 'Operational';
    if (s === 'degraded') return 'Degraded';
    if (s === 'outage') return 'Down';
    return 'Unknown';
  };

  const statusColor = (s: ServiceLevel) => {
    if (s === 'operational') return '#16A34A';
    if (s === 'degraded') return '#D97706';
    if (s === 'outage') return '#DC2626';
    return '#64748B';
  };

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="System status — Undash-cop"
        description="Live API health check and scope of Undash-cop web apps, worker, CDN, data, email, and storage. Methodology and external provider status links."
        canonicalUrl={siteCanonical('/status')}
        keywords="status page, uptime, Undash-cop API, system health, incident"
        structuredData={statusStructuredData}
      />

      <div className="container-custom section-padding max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body text-sm transition-colors w-fit"
            style={{ color: 'var(--c-text-2)' }}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            Back to home
          </Link>
          <button
            type="button"
            onClick={() => runHealthCheck()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-body text-sm font-semibold border transition-colors disabled:opacity-60"
            style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-1)' }}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} aria-hidden />
            {loading ? 'Checking…' : 'Refresh API check'}
          </button>
        </div>

        <p className="font-body text-sm leading-relaxed mb-8 p-4 rounded-xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}>
          <Info className="w-4 h-4 inline-block mr-2 -mt-0.5 align-middle" style={{ color: 'var(--c-blue)' }} aria-hidden />
          {STATUS_PAGE_INTRO}
        </p>

        {/* Overall */}
        <Reveal>
          <motion.div
            className="rounded-xl p-6 md:p-8 mb-8"
            style={{
              background: overall.level === 'operational' ? '#F0FDF4' : '#FFFBEB',
              border: `1px solid ${overall.level === 'operational' ? '#BBF7D0' : '#FDE68A'}`,
            }}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex justify-center mb-3">
              <StatusGlyph
                level={
                  apiLevel === 'unknown'
                    ? 'unknown'
                    : overall.level === 'operational'
                      ? 'operational'
                      : overall.level === 'outage'
                        ? 'outage'
                        : 'degraded'
                }
              />
            </div>
            <h1 className="font-display font-bold text-xl md:text-2xl mb-2 text-center" style={{ color: 'var(--c-text-1)' }}>
              {overall.title}
            </h1>
            <p className="font-body text-sm text-center max-w-2xl mx-auto mb-6" style={{ color: 'var(--c-text-2)' }}>
              {overall.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
              <div className="p-3 rounded-lg bg-white text-center" style={{ border: '1px solid var(--c-border)' }}>
                <p className="font-body text-xs mb-1" style={{ color: 'var(--c-text-3)' }}>
                  API check
                </p>
                <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                  {statusLabel(apiLevel)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white text-center" style={{ border: '1px solid var(--c-border)' }}>
                <p className="font-body text-xs mb-1" style={{ color: 'var(--c-text-3)' }}>
                  Last probe
                </p>
                <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                  {checkedAt ? checkedAt.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—'}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white text-center" style={{ border: '1px solid var(--c-border)' }}>
                <p className="font-body text-xs mb-1" style={{ color: 'var(--c-text-3)' }}>
                  API latency
                </p>
                <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                  {apiLatencyMs != null ? `${apiLatencyMs} ms` : '—'}
                </p>
              </div>
            </div>
          </motion.div>
        </Reveal>

        {/* Services */}
        <Reveal>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5" style={{ color: 'var(--c-blue)' }} aria-hidden />
            <h2 className="font-display font-semibold text-lg md:text-xl" style={{ color: 'var(--c-text-1)' }}>
              Components
            </h2>
          </div>
        </Reveal>
        <ul className="space-y-3 mb-10 list-none p-0 m-0">
          {rows.map((service, i) => (
            <Reveal key={service.id} delay={Math.min(i * 0.04, 0.28)}>
              <li>
                <div className="p-5 rounded-xl bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" style={{ border: '1px solid var(--c-border)' }}>
                  <div className="flex items-start gap-4 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--c-blue-light)' }}
                    >
                      <service.Icon className="w-5 h-5" style={{ color: 'var(--c-blue)' }} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                        {service.name}
                      </p>
                      <p className="font-body text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>
                        {service.description}
                      </p>
                      <p className="font-body text-xs mt-2 leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                        {service.detail}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 sm:gap-3 flex-shrink-0 sm:min-w-[7.5rem] border-t sm:border-t-0 sm:border-l pt-3 sm:pt-0 sm:pl-6" style={{ borderColor: 'var(--c-border)' }}>
                    <div className="text-left sm:text-right">
                      <p className="font-body text-[10px] uppercase tracking-wider" style={{ color: 'var(--c-text-3)' }}>
                        Uptime target
                      </p>
                      <p className="font-mono text-xs font-semibold" style={{ color: 'var(--c-text-1)' }}>
                        {service.uptimeLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusGlyph level={service.level} />
                      <span className="font-body text-xs font-semibold" style={{ color: statusColor(service.level) }}>
                        {statusLabel(service.level)}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        {/* Incidents */}
        <Reveal>
          <h2 className="font-display font-semibold text-lg mb-3" style={{ color: 'var(--c-text-1)' }}>
            Recent incidents
          </h2>
          {RECENT_INCIDENTS.length === 0 ? (
            <div className="p-5 rounded-xl bg-white mb-10" style={{ border: '1px solid var(--c-border)' }}>
              <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
                No incidents posted here in the last 90 days. For urgent issues,{' '}
                <Link to="/contact" className="font-semibold underline underline-offset-2" style={{ color: 'var(--c-blue)' }}>
                  contact us
                </Link>{' '}
                or email{' '}
                <a href="mailto:info@undash-cop.com" className="font-semibold underline underline-offset-2" style={{ color: 'var(--c-blue)' }}>
                  info@undash-cop.com
                </a>
                .
              </p>
            </div>
          ) : (
            <ul className="space-y-3 mb-10 list-none p-0 m-0">
              {RECENT_INCIDENTS.map((inc) => (
                <li key={inc.date} className="p-4 rounded-xl bg-white" style={{ border: '1px solid var(--c-border)' }}>
                  <p className="font-mono text-xs mb-1" style={{ color: 'var(--c-text-3)' }}>
                    {inc.date}
                  </p>
                  <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                    {inc.title}
                  </p>
                  <p className="font-body text-sm mt-1" style={{ color: 'var(--c-text-2)' }}>
                    {inc.summary}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        {/* Availability summary (honest) */}
        <Reveal>
          <div className="p-6 md:p-7 rounded-xl bg-white mb-10" style={{ border: '1px solid var(--c-border)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5" style={{ color: 'var(--c-blue)' }} aria-hidden />
              <h2 className="font-display font-semibold text-lg" style={{ color: 'var(--c-text-1)' }}>
                Availability snapshot
              </h2>
            </div>
            <p className="font-body text-sm leading-relaxed mb-4" style={{ color: 'var(--c-text-2)' }}>
              We target high availability for customer-facing properties. Authoritative, per-minute uptime is reported by
              each vendor&apos;s status page—use the links below during widespread internet or cloud incidents.
            </p>
            <div className="h-2 rounded-full overflow-hidden mb-2" style={{ background: 'var(--c-surface-2)' }} aria-hidden>
              <div className="h-full rounded-full" style={{ width: '100%', background: '#16A34A', maxWidth: '100%' }} />
            </div>
            <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
              Illustrative 100% bar — not a third-party uptime SLA certificate.
            </p>
          </div>
        </Reveal>

        {/* Methodology */}
        <Reveal>
          <h2 className="font-display font-semibold text-lg mb-3" style={{ color: 'var(--c-text-1)' }}>
            How to read this page
          </h2>
          <ol className="list-decimal pl-5 space-y-2 mb-10 font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
            {STATUS_METHODOLOGY.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ol>
        </Reveal>

        {/* External */}
        <Reveal>
          <h2 className="font-display font-semibold text-lg mb-3" style={{ color: 'var(--c-text-1)' }}>
            Vendor status pages
          </h2>
          <ul className="flex flex-wrap gap-3 mb-12 list-none p-0 m-0">
            {EXTERNAL_STATUS_LINKS.map((l) => (
              <li key={l.url}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-body text-sm font-medium border transition-colors"
                  style={{ borderColor: 'var(--c-border)', color: 'var(--c-blue)' }}
                >
                  {l.name}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
};

export default Status;
