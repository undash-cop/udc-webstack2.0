import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, Heart, MessageCircle, Sparkles, Search, BookOpen } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { blogData, getBlogPostsByCategory, getFeaturedBlogPosts, type BlogPost } from '../data/blogData';
import { Reveal } from '../components/ui/Reveal';
import { siteCanonical, absolutizeOgImage } from '../utils/seo';
import { buildBlogListingStructuredData } from '../utils/blogListingSchema';

const selectStyle: React.CSSProperties = {
  background: 'var(--c-surface)',
  border: '1px solid var(--c-border)',
  borderRadius: '0.75rem',
  color: 'var(--c-text-2)',
  padding: '0.5rem 1rem',
  fontSize: '0.875rem',
  fontFamily: '"Inter", sans-serif',
  outline: 'none',
  appearance: 'none',
  cursor: 'pointer',
};

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const listingStructuredData = useMemo(() => buildBlogListingStructuredData(blogData), []);

  const { categories, filteredPosts, featuredPosts } = useMemo(() => {
    const posts = blogData;
    const categoryCountMap = posts.reduce((acc: Record<string, number>, post: BlogPost) => {
      const category = post.category || 'Uncategorized';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});

    const cats = [
      { name: 'All', count: posts.length },
      ...Object.entries(categoryCountMap)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, count]) => ({ name, count })),
    ];

    const filtered = getBlogPostsByCategory(selectedCategory)
      .filter((post: BlogPost) => {
        if (searchQuery === '') return true;
        const q = searchQuery.toLowerCase();
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.author.toLowerCase().includes(q) ||
          post.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a: BlogPost, b: BlogPost) => {
        if (sortBy === 'popular') return (b.views || 0) - (a.views || 0);
        if (sortBy === 'trending') return (b.likes || 0) - (a.likes || 0);
        return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
      });

    const featured = getFeaturedBlogPosts().slice(0, 3);

    return { categories: cats, filteredPosts: filtered, featuredPosts: featured };
  }, [selectedCategory, searchQuery, sortBy]);

  const formatDate = useCallback(
    (dateString: string) =>
      new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    [],
  );

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
  }, []);

  return (
    <div>
      <SEOHead
        title="Blog — Engineering, Security & Reliability | Undash-cop"
        description="Incident analysis, reliability playbooks, and security lessons from production—from SRE and DevOps to application security. Articles for teams building serious systems."
        canonicalUrl={siteCanonical('/blog')}
        keywords="SRE blog, reliability engineering, incident postmortem, application security, DevOps, Undash-cop, engineering India"
        ogImage={absolutizeOgImage('/logo.png')}
        structuredData={listingStructuredData}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 20% 50%, rgba(0,194,255,0.07) 0%, transparent 60%), var(--c-bg)`,
          paddingTop: '5rem',
          paddingBottom: '3rem',
        }}
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="badge-cyan mb-5 inline-flex">
              <Sparkles className="w-3 h-3" aria-hidden />
              Insights
            </span>
            <h1
              className="font-display font-extrabold tracking-tight mb-5 mt-4"
              style={{ fontSize: 'clamp(2.25rem, 5.5vw, 3.25rem)', lineHeight: '1.08', color: 'var(--c-text-1)' }}
            >
              Engineering &amp;{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--c-cyan) 0%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                reliability blog
              </span>
            </h1>
            <p className="font-body leading-relaxed mb-8 max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}>
              Field notes on outages, security, and shipping systems that stay up—written for builders, SREs, and tech leaders.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--c-text-3)' }} aria-hidden />
              <input
                type="search"
                placeholder="Search articles, topics, or authors…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl font-body text-sm outline-none transition-all duration-200"
                style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
                aria-label="Search blog articles"
                onFocusCapture={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px var(--c-cyan-dim)';
                }}
                onBlurCapture={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Categories: horizontal scroll on small screens */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch sm:items-center gap-3">
              <div
                className="w-full sm:w-auto overflow-x-auto overscroll-x-contain pb-1 -mx-1 px-1 [scrollbar-width:thin]"
                style={{ WebkitOverflowScrolling: 'touch' }}
                role="tablist"
                aria-label="Article categories"
              >
                <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 min-w-0">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === cat.name}
                      onClick={() => setSelectedCategory(cat.name)}
                      className="px-3 py-1.5 rounded-lg font-body text-xs font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0"
                      style={{
                        background: selectedCategory === cat.name ? 'var(--c-cyan)' : 'var(--c-surface)',
                        color: selectedCategory === cat.name ? 'var(--c-bg)' : 'var(--c-text-2)',
                        border: `1px solid ${selectedCategory === cat.name ? 'var(--c-cyan)' : 'var(--c-border)'}`,
                      }}
                    >
                      {cat.name} ({cat.count})
                    </button>
                  ))}
                </div>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={selectStyle}
                aria-label="Sort articles"
                className="w-full sm:w-auto min-w-[10rem]"
              >
                <option value="latest">Latest</option>
                <option value="popular">Most popular</option>
                <option value="trending">Most liked</option>
              </select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      {featuredPosts.length > 0 && selectedCategory === 'All' && searchQuery === '' && (
        <section className="py-10 md:py-12" style={{ borderTop: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6 md:mb-8">
                <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', color: 'var(--c-text-1)' }}>
                  Featured
                </h2>
                <p className="font-body text-sm" style={{ color: 'var(--c-text-3)' }}>
                  Editor picks—start here.
                </p>
              </div>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredPosts.map((post: BlogPost, i: number) => (
                <Reveal key={post.id} delay={Math.min(i * 0.06, 0.3)}>
                  <Link to={`/blog/${post.slug}`} className="block group h-full">
                    <div
                      className="rounded-2xl overflow-hidden h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                      style={{
                        background: 'var(--c-surface)',
                        border: '1px solid var(--c-border)',
                        boxShadow: '0 4px 24px rgba(15, 42, 74, 0.06)',
                      }}
                    >
                      <div className="relative h-44 overflow-hidden bg-[var(--c-surface-2)]">
                        <img
                          src={post.image}
                          alt=""
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          width={640}
                          height={360}
                        />
                        <div className="absolute top-3 left-3" aria-hidden>
                          <span className="font-mono text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--c-cyan)', color: 'var(--c-bg)' }}>
                            Featured
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'var(--c-elevated)', color: 'var(--c-text-3)' }}>
                            {post.category}
                          </span>
                          <span className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold mb-2 line-clamp-2 group-hover:text-[var(--c-cyan)] transition-colors" style={{ color: 'var(--c-text-1)', fontSize: '1.0625rem' }}>
                          {post.title}
                        </h3>
                        <p className="font-body text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--c-text-2)' }}>
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" aria-hidden />
                              {post.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="w-3 h-3" aria-hidden />
                              {post.likes}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 font-body text-xs font-medium" style={{ color: 'var(--c-cyan)' }}>
                            Read <ArrowRight className="w-3 h-3" aria-hidden />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All articles */}
      <section className="section-padding" style={{ background: 'var(--c-surface)', borderTop: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', color: 'var(--c-text-1)' }}>
                {selectedCategory === 'All' && searchQuery === '' ? 'All articles' : 'Results'}
              </h2>
              <p className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
              </p>
            </div>
          </Reveal>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 max-w-md mx-auto">
              <BookOpen className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--c-text-3)' }} aria-hidden />
              <p className="font-body font-medium mb-1" style={{ color: 'var(--c-text-1)' }}>
                No articles match
              </p>
              <p className="font-body text-sm mb-5" style={{ color: 'var(--c-text-2)' }}>
                Try another keyword or category.
              </p>
              <button type="button" onClick={clearFilters} className="btn-primary">
                Clear search &amp; filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPosts.map((post: BlogPost, i: number) => (
                <Reveal key={post.id} delay={Math.min(i * 0.04, 0.36)}>
                  <Link to={`/blog/${post.slug}`} className="block group h-full">
                    <div
                      className="rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                      style={{
                        background: 'var(--c-elevated)',
                        border: '1px solid var(--c-border)',
                        boxShadow: '0 2px 16px rgba(15, 42, 74, 0.04)',
                      }}
                    >
                      <div className="relative h-40 overflow-hidden flex-shrink-0 bg-[var(--c-surface-2)]">
                        <img
                          src={post.image}
                          alt=""
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 768px) 100vw, (max-width:1024px) 50vw, 33vw"
                          width={640}
                          height={360}
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'var(--c-muted)', color: 'var(--c-text-3)' }}>
                            {post.category}
                          </span>
                          <span className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold mb-2 line-clamp-2 flex-grow group-hover:text-[var(--c-cyan)] transition-colors" style={{ color: 'var(--c-text-1)', fontSize: '1rem' }}>
                          {post.title}
                        </h3>
                        <p className="font-body text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'var(--c-text-2)' }}>
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: '1px solid var(--c-border)' }}>
                          <span className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            {formatDate(post.publishedDate)}
                          </span>
                          <div className="flex items-center gap-2 font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" aria-hidden />
                              {post.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="w-3 h-3" aria-hidden />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" aria-hidden />
                              {post.comments}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.65rem, 4vw, 2.35rem)' }}>
              From reading to shipping
            </h2>
            <p className="font-body text-base md:text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              We design and build software, cloud, and automation—discovery through production.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ background: '#ffffff', color: 'var(--c-navy)' }}
              >
                Talk to our team <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#C8D4E3' }}
              >
                Book a demo <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Blog;
