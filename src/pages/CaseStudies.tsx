import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Eye, Users, BarChart3, Search } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { caseStudiesData, getCaseStudiesByIndustry, type CaseStudy } from '../data/caseStudiesData';
import { Reveal } from '../components/ui/Reveal';
import { byPublishedDateDesc, formatContentDate } from '../utils/dates';

const CaseStudies = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');

  const caseStudies = caseStudiesData;
  const categories = ['All', 'Cybersecurity', 'SaaS', 'Travel & Hospitality', 'FinTech', 'ERP & Operations', 'E-Commerce', 'Health & Fitness'];

  const filteredStudies = getCaseStudiesByIndustry(selectedCategory).filter((study: CaseStudy) => {
    const matchesSearch = searchQuery === '' ||
      study.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.industry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  }).sort((a: CaseStudy, b: CaseStudy) => {
    if (sortBy === 'popular') return (b.views || 0) - (a.views || 0);
    if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || byPublishedDateDesc(a, b);
    return byPublishedDateDesc(a, b);
  });

  const featuredStudies = caseStudies
    .filter((s: CaseStudy) => s.featured)
    .slice()
    .sort(byPublishedDateDesc);

  const caseStudiesListingSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Undash-cop Case Studies",
    "numberOfItems": caseStudies.length,
  };

  const selectStyle: React.CSSProperties = {
    background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: '0.75rem',
    color: 'var(--c-text-2)', padding: '0.625rem 1rem', fontSize: '0.875rem',
    fontFamily: '"DM Sans", sans-serif', outline: 'none', appearance: 'none',
  };

  return (
    <div>
      <SEOHead
        title="Case Studies - Project Showcases"
        description="Portfolio of projects across industries. See how we've helped startups and businesses with software, cloud, and automation."
        keywords="case studies, project portfolio, software, cloud, automation, startups"
        canonicalUrl="https://undash-cop.com/case-studies"
        structuredData={caseStudiesListingSchema}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 20% 50%, rgba(0,194,255,0.07) 0%, transparent 60%), var(--c-bg)`,
          paddingTop: '5rem',
          paddingBottom: '4rem',
        }}
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="badge-cyan mb-5 inline-flex">Case Studies</span>
            <h1
              className="font-display font-extrabold tracking-tight mb-5 mt-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: '1.0', color: 'var(--c-text-1)' }}
            >
              Real Results,{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--c-cyan) 0%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}
              >
                Measurable Impact
              </span>
            </h1>
            <p className="font-body font-light leading-relaxed mb-8" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}>
              How we've helped startups and businesses across industries with software, cloud, and automation.
            </p>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--c-text-3)' }} />
                <input
                  type="text"
                  placeholder="Search case studies..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl font-body text-sm outline-none"
                  style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
                  onFocusCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; }}
                  onBlurCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; }}
                />
              </div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selectStyle}>
                <option value="recent">Most Recent</option>
                <option value="popular">Most Popular</option>
                <option value="featured">Featured</option>
              </select>
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-3 py-1.5 rounded-lg font-body text-xs font-medium transition-all duration-200"
                  style={{
                    background: selectedCategory === cat ? 'var(--c-cyan)' : 'var(--c-surface)',
                    color: selectedCategory === cat ? 'var(--c-bg)' : 'var(--c-text-2)',
                    border: `1px solid ${selectedCategory === cat ? 'var(--c-cyan)' : 'var(--c-border)'}`,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      {featuredStudies.length > 0 && selectedCategory === 'All' && searchQuery === '' && (
        <section className="py-12" style={{ borderTop: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal>
              <h2 className="font-display font-bold mb-8" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--c-text-1)' }}>
                Featured Projects
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {featuredStudies.slice(0, 2).map((study: CaseStudy, i: number) => (
                <Reveal key={study.id} delay={i * 0.07}>
                  <Link to={`/case-studies/${study.slug}`} className="block group">
                    <motion.div
                      whileHover={{ y: -4, borderColor: 'rgba(0,194,255,0.35)' }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl overflow-hidden"
                      style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
                    >
                      <div className="relative h-52 overflow-hidden">
                        <img src={study.image} alt={study.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        <div className="absolute top-3 left-3">
                          <span className="font-mono text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--c-cyan)', color: 'var(--c-bg)' }}>Featured</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'var(--c-elevated)', color: 'var(--c-text-3)' }}>{study.industry}</span>
                          <span className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            <span>{formatContentDate(study.publishedDate, 'short')}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{study.duration}</span>
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--c-text-1)' }}>{study.title}</h3>
                        <p className="font-body text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--c-text-2)' }}>{study.challenge}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            {study.views && <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{study.views}</span>}
                            {study.client && <span className="flex items-center gap-1"><Users className="w-3 h-3" />{study.client}</span>}
                          </div>
                          <span className="flex items-center gap-1 font-body text-xs font-medium" style={{ color: 'var(--c-cyan)' }}>
                            Read More <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All studies */}
      <section className="section-padding" style={{ background: 'var(--c-surface)', borderTop: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="mb-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--c-text-1)' }}>
                {selectedCategory === 'All' && searchQuery === '' ? 'All Case Studies' : 'Results'}
              </h2>
              <p className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                {filteredStudies.length} case stud{filteredStudies.length !== 1 ? 'ies' : 'y'}
              </p>
            </div>
          </Reveal>

          {filteredStudies.length === 0 ? (
            <div className="text-center py-16">
              <BarChart3 className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--c-text-3)' }} />
              <p className="font-body" style={{ color: 'var(--c-text-2)' }}>No case studies found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStudies.map((study: CaseStudy, i: number) => (
                <Reveal key={study.id} delay={i * 0.04}>
                  <Link to={`/case-studies/${study.slug}`} className="block group h-full">
                    <motion.div
                      whileHover={{ y: -3, borderColor: 'rgba(0,194,255,0.3)' }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl overflow-hidden h-full flex flex-col"
                      style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)' }}
                    >
                      {study.image && (
                        <div className="relative h-36 overflow-hidden flex-shrink-0">
                          <img src={study.image} alt={study.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        </div>
                      )}
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'var(--c-muted)', color: 'var(--c-text-3)' }}>{study.industry}</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>{formatContentDate(study.publishedDate, 'short')}</span>
                          {study.duration && <span className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>{study.duration}</span>}
                        </div>
                        <h3 className="font-display font-semibold mb-2" style={{ color: 'var(--c-text-1)', fontSize: '1rem' }}>{study.title}</h3>
                        <p className="font-body text-xs leading-relaxed mb-3 line-clamp-2 flex-grow" style={{ color: 'var(--c-text-2)' }}>{study.challenge}</p>
                        <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: '1px solid var(--c-border)' }}>
                          <span className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>{study.client}</span>
                          <span className="flex items-center gap-1 font-body text-xs font-medium" style={{ color: 'var(--c-cyan)' }}>View <ArrowRight className="w-3 h-3" /></span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
            >
              Ready for results like these?
            </h2>
            <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              Tell us about your product or platform — we&apos;ll scope delivery and show you how we work.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center">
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
                style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'; }}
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

export default CaseStudies;
