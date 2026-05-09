import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import SEOHead from '../SEOHead';
import { siteCanonical } from '../../utils/seo';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  /** App path including leading slash (e.g. `/privacy-policy`) */
  canonicalPath: string;
  seoDescription?: string;
  children: ReactNode;
}

export function LegalPage({ title, lastUpdated, canonicalPath, seoDescription, children }: LegalPageProps) {
  return (
    <>
      <SEOHead
        title={`${title}`}
        description={seoDescription || `${title} — Undash-cop Private Limited. Last updated ${lastUpdated}.`}
        canonicalUrl={siteCanonical(canonicalPath)}
      />
    <div style={{ background: 'var(--c-bg)', minHeight: '80vh' }}>
      {/* Page header bar */}
      <div className="bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom py-4">
          <nav className="flex items-center gap-2 font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
            <Link to="/" className="transition-colors hover:text-[var(--c-navy)]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span style={{ color: 'var(--c-text-2)', fontWeight: 500 }}>{title}</span>
          </nav>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-body text-sm mb-8 transition-colors"
          style={{ color: 'var(--c-text-2)' }}
          onMouseOver={e => (e.currentTarget.style.color = 'var(--c-navy)')}
          onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-2)')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Content card */}
        <div
          className="rounded-2xl p-8 lg:p-12"
          style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
        >
          {/* Title */}
          <div className="text-center mb-10 pb-8" style={{ borderBottom: '1px solid var(--c-border)' }}>
            <h1
              className="font-display font-bold tracking-[-0.02em] mb-3"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--c-text-1)' }}
            >
              {title}
            </h1>
            <p className="font-body text-sm" style={{ color: 'var(--c-text-3)' }}>
              Last updated: {lastUpdated}
            </p>
          </div>

          {/* Prose content — all sections */}
          <div
            className="legal-content max-w-4xl mx-auto"
            style={{ color: 'var(--c-text-2)', fontFamily: '"Inter", sans-serif', lineHeight: 1.8 }}
          >
            {children}
          </div>
        </div>
      </div>

      {/* Global prose styles scoped to .legal-content */}
      <style>{`
        .legal-content h1, .legal-content h2, .legal-content h3, .legal-content h4 {
          font-family: "Plus Jakarta Sans", sans-serif;
          color: var(--c-text-1);
          font-weight: 700;
          letter-spacing: -0.01em;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .legal-content h2 { font-size: 1.375rem; }
        .legal-content h3 { font-size: 1.125rem; }
        .legal-content p { margin-bottom: 1rem; color: var(--c-text-2); }
        .legal-content ul, .legal-content ol { margin-left: 1.5rem; margin-bottom: 1rem; }
        .legal-content li { margin-bottom: 0.375rem; color: var(--c-text-2); }
        .legal-content a { color: var(--c-blue); text-decoration: underline; text-underline-offset: 2px; }
        .legal-content strong, .legal-content b { color: var(--c-text-1); font-weight: 600; }
        .legal-content section { margin-bottom: 2.5rem; padding-bottom: 2.5rem; border-bottom: 1px solid var(--c-border); }
        .legal-content section:last-child { border-bottom: none; padding-bottom: 0; }
        .legal-content .bg-neutral-50, .legal-content [class*="bg-neutral"] { background: var(--c-surface-2) !important; border-radius: 0.75rem; padding: 1.25rem; border: 1px solid var(--c-border); }
        .legal-content svg { color: var(--c-blue); }
        .legal-content [class*="text-primary"] { color: var(--c-blue) !important; }
        .legal-content [class*="text-neutral-900"], .legal-content [class*="text-neutral-800"] { color: var(--c-text-1) !important; }
        .legal-content [class*="text-neutral-700"], .legal-content [class*="text-neutral-600"] { color: var(--c-text-2) !important; }
        .legal-content [class*="text-neutral-500"], .legal-content [class*="text-neutral-400"] { color: var(--c-text-3) !important; }
      `}</style>
    </div>
    </>
  );
}
