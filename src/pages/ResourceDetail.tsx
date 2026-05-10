import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Download, Tag as TagIcon, Users } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { resolveResource, type Resource } from '../data/resourceData';
import { trackContentView, trackDownload } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';
import { siteCanonical, absolutizeOgImage } from '../utils/seo';

const ResourceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState<Resource | null>(null);

  useEffect(() => {
    const r = resolveResource(slug);
    if (r) {
      setResource(r);
      trackContentView('resource', String(r.id));
    } else navigate('/resources');
  }, [slug, navigate]);

  const handleDownload = (r: Resource) => {
    trackDownload(r.title, r.fileType);
    const content = `# ${r.title}\n\n${r.description}\n\nAuthor: ${r.author}\nPublished: ${r.publishedDate}\n\nFor the full resource, visit: ${siteCanonical(`/resources/${r.slug}`)}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${r.title.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  if (!resource) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
        <div className="w-10 h-10 rounded-full border-2 mx-auto loading-spinner" />
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title={`${resource.title} — Resource`}
        description={resource.description.length > 160 ? `${resource.description.slice(0, 157)}…` : resource.description}
        keywords={[resource.category, resource.type, ...resource.tags].join(', ')}
        canonicalUrl={siteCanonical(`/resources/${resource.slug}`)}
        ogImage={absolutizeOgImage(resource.image)}
      />

      <div
        className="sticky z-30 py-3 bg-white/95 backdrop-blur-sm"
        style={{ top: 'var(--site-header-height)', borderBottom: '1px solid var(--c-border)' }}
      >
        <div className="container-custom">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 font-body text-sm transition-colors"
            style={{ color: 'var(--c-text-2)' }}
            onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--c-navy)')}
            onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)')}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Resource Center
          </Link>
        </div>
      </div>

      <article className="section-padding pb-20">
        <div className="container-custom max-w-3xl mx-auto">
          <Reveal>
            <span className="tag mb-3 inline-block">{resource.category}</span>
            <h1
              className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: 'var(--c-text-1)' }}
            >
              {resource.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm mb-8 font-body" style={{ color: 'var(--c-text-3)' }}>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4" /> {resource.author} · {resource.authorRole}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {formatDate(resource.publishedDate)}
              </span>
              <span>{resource.type}</span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-2xl overflow-hidden mb-10" style={{ border: '1px solid var(--c-border)' }}>
              <img src={resource.image} alt={resource.title} className="w-full h-auto max-h-[420px] object-cover" loading="lazy" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              className="prose-resource font-body leading-relaxed mb-10"
              style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}
            >
              <p>{resource.description}</p>
              <p className="mt-4 text-sm" style={{ color: 'var(--c-text-3)' }}>
                External reference:{' '}
                <a href={resource.downloadUrl} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--c-blue)' }}>
                  Open primary source
                </a>
              </p>
            </div>
          </Reveal>

          {resource.tags.length > 0 && (
            <Reveal delay={0.12}>
              <div className="flex flex-wrap gap-2 mb-10">
                {resource.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 font-body text-xs px-2.5 py-1 rounded-lg"
                    style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-2)' }}
                  >
                    <TagIcon className="w-3 h-3" /> {t}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal delay={0.14}>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => handleDownload(resource)}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)')}
                onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.background = 'var(--c-blue)')}
              >
                <Download className="w-4 h-4" /> Download summary ({resource.fileType})
              </button>
              <a
                href={resource.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors border"
                style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-1)' }}
              >
                View references
              </a>
            </div>
          </Reveal>
        </div>
      </article>
    </div>
  );
};

export default ResourceDetail;
