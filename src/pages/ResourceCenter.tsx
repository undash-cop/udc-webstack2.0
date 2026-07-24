import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Video, BookOpen, Download, Calendar, Users, Search, Filter, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { resourceData, getResourceCategories, getResourceTypes } from '../data/resourceData';
import { trackContentView, trackDownload } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';
import { byPublishedDateDesc, formatContentDate } from '../utils/dates';

interface Resource {
  id: number; slug: string; title: string; description: string; type: string; category: string;
  author: string; authorRole: string; publishedDate: string; downloads: number;
  fileSize: string; fileType: string; image: string; downloadUrl: string;
  featured: boolean; tags: string[]; duration?: string;
}
interface Category { id: string; name: string; count: number; }
interface ResourceType { id: string; name: string; count: number; }

const TYPE_ICON: Record<string, React.ReactNode> = {
  'Whitepaper': <FileText className="w-4 h-4" />,
  'Guide':      <BookOpen className="w-4 h-4" />,
  'Template':   <FileText className="w-4 h-4" />,
  'Video':      <Video className="w-4 h-4" />,
  'Webinar':    <Video className="w-4 h-4" />,
};

const selectStyle: React.CSSProperties = {
  background: 'var(--c-surface)', border: '1px solid var(--c-border)',
  borderRadius: '0.5rem', color: 'var(--c-text-2)', padding: '0.5rem 0.875rem',
  fontSize: '0.875rem', fontFamily: '"Inter", sans-serif', outline: 'none', appearance: 'none',
};

const ResourceCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const categories: Category[] = getResourceCategories();
  const resourceTypes: ResourceType[] = getResourceTypes();

  const handleDownload = (resource: Resource) => {
    trackContentView('resource', String(resource.id));
    trackDownload(resource.title, resource.fileType);
    const content = `# ${resource.title}\n\n${resource.description}\n\nAuthor: ${resource.author}\nPublished: ${resource.publishedDate}\n\nFor the full resource, visit: https://undash-cop.com/resources`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resource.title.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatDate = (d: string) => formatContentDate(d, 'short');

  const filteredResources = resourceData
    .filter((r: Resource) => {
      const matchesSearch = searchQuery === '' ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || r.category === selectedCategory;
      const matchesType = selectedType === 'All' || r.type === selectedType;
      return matchesSearch && matchesCategory && matchesType;
    })
    .slice()
    .sort(byPublishedDateDesc);

  const resourcesListingSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Undash-cop Resource Center",
    "description": "Whitepapers, guides, templates, and tools for startups and growing businesses.",
    "url": "https://undash-cop.com/resources",
    "numberOfItems": resourceData.length,
  };

  const sectionBorder: React.CSSProperties = { borderBottom: '1px solid var(--c-border)' };

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Resource Center - Guides, Templates & Tools"
        description="Whitepapers, guides, templates, and tools for startups and growing businesses."
        keywords="resources, guides, templates, whitepapers, tools, software, automation"
        canonicalUrl="https://undash-cop.com/resources"
        structuredData={resourcesListingSchema}
      />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-white" style={sectionBorder}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">Resources</p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mt-2">
              <div className="max-w-2xl">
                <h1
                  className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-3"
                  style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--c-text-1)' }}
                >
                  Resource Center
                </h1>
                <p className="font-body text-lg leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                  Practical whitepapers, guides, templates, and tools for startups and growing businesses.
                  Free to download.
                </p>
              </div>
              <div className="flex gap-6 flex-shrink-0">
                {[
                  { val: resourceData.length.toString(), lbl: 'Resources' },
                  { val: getResourceCategories().length.toString(), lbl: 'Categories' },
                ].map(({ val, lbl }) => (
                  <div key={lbl} className="text-center">
                    <p className="font-display font-bold text-2xl" style={{ color: 'var(--c-navy)' }}>{val}</p>
                    <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{lbl}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Search + Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--c-text-3)' }} />
                <input
                  type="text"
                  placeholder="Search resources, topics, or authors..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg font-body text-sm outline-none transition-all"
                  style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
                  onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(26,111,232,0.10)'; }}
                  onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                />
              </div>
              <div className="flex gap-2 items-center">
                <Filter className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-text-3)' }} />
                <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} style={selectStyle}>
                  {categories.map((c: Category) => <option key={c.id} value={c.id}>{c.name} ({c.count})</option>)}
                </select>
                <select value={selectedType} onChange={e => setSelectedType(e.target.value)} style={selectStyle}>
                  {resourceTypes.map((t: ResourceType) => <option key={t.id} value={t.id}>{t.name} ({t.count})</option>)}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resources grid */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="mb-8">
            <div className="flex items-center justify-between">
              <p className="font-display font-semibold text-lg" style={{ color: 'var(--c-text-1)' }}>
                {filteredResources.length} resource{filteredResources.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </Reveal>

          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((resource: Resource, i: number) => (
                <Reveal key={resource.id} delay={i * 0.04}>
                  <div
                    className="bg-white rounded-xl overflow-hidden flex flex-col h-full transition-all duration-200"
                    style={{ border: '1px solid var(--c-border)' }}
                    onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(26,111,232,0.08)'; }}
                    onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                  >
                    {/* Thumbnail */}
                    <Link to={`/resources/${resource.slug}`} className="relative block h-44 overflow-hidden" style={{ background: 'var(--c-surface-2)' }}>
                      <img src={resource.image} alt={resource.title} className="w-full h-full object-cover" loading="lazy" />
                      <div
                        className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full font-body text-xs font-medium"
                        style={{ background: 'rgba(255,255,255,0.92)', color: 'var(--c-text-2)' }}
                      >
                        {TYPE_ICON[resource.type] ?? <FileText className="w-4 h-4" />}
                        {resource.type}
                      </div>
                      {resource.featured && (
                        <div
                          className="absolute top-3 right-3 px-2 py-0.5 rounded font-mono text-xs font-semibold"
                          style={{ background: 'var(--c-navy)', color: '#ffffff' }}
                        >
                          Featured
                        </div>
                      )}
                    </Link>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="mb-3">
                        <span className="tag">{resource.category}</span>
                      </div>
                      <h3 className="font-display font-semibold mb-2 line-clamp-2" style={{ color: 'var(--c-text-1)', fontSize: '1rem' }}>
                        <Link to={`/resources/${resource.slug}`} className="hover:underline" style={{ color: 'inherit' }}>
                          {resource.title}
                        </Link>
                      </h3>
                      <p className="font-body text-xs leading-relaxed mb-4 line-clamp-3 flex-grow" style={{ color: 'var(--c-text-2)' }}>
                        {resource.description}
                      </p>

                      <div className="flex items-center justify-between text-xs mb-4" style={{ color: 'var(--c-text-3)' }}>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{resource.author}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(resource.publishedDate)}</span>
                      </div>

                      <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid var(--c-border)' }}>
                        <div className="flex items-center gap-1 font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                          <Download className="w-3.5 h-3.5" /> {resource.downloads} downloads
                        </div>
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleDownload(resource)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-body text-xs font-semibold transition-colors"
                          style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                          onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                          onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </motion.button>
                      </div>

                      {resource.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {resource.tags.slice(0, 3).map((t: string, idx: number) => (
                            <span key={idx} className="font-body text-xs px-2 py-0.5 rounded" style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-3)' }}>
                              {t}
                            </span>
                          ))}
                          {resource.tags.length > 3 && (
                            <span className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>+{resource.tags.length - 3}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--c-text-3)' }} />
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--c-text-1)' }}>No resources found</h3>
              <p className="font-body text-sm mb-5" style={{ color: 'var(--c-text-2)' }}>
                Try adjusting your search criteria or browse all resources.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedType('All'); }}
                className="btn-primary text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
              Need a custom resource?
            </h2>
            <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              Our team can create tailored guides, audits, and implementation playbooks specific to your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ background: '#ffffff', color: 'var(--c-navy)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
              >
                Talk to our team <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              >
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ResourceCenter;
