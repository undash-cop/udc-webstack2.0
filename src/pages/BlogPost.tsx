import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, Eye, Heart, Share2, BookOpen, Tag, ExternalLink } from 'lucide-react';
import { resolveBlogPost, getRelatedPosts } from '../data/blogData';
import { useBlogPrerenderOmitBodySEO } from '../contexts/BlogPrerenderOmitBodySEOContext';
import SEOHead from '../components/SEOHead';
import { trackContentView } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';
import { siteCanonical, absolutizeOgImage } from '../utils/seo';
import { buildBlogPostArticleStructuredData } from '../utils/blogPostArticleSchema';

const BlogPost = () => {
  const omitBodySEO = useBlogPrerenderOmitBodySEO();
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = useMemo(() => resolveBlogPost(slug), [slug]);
  const relatedPosts = useMemo(
    () => (post ? getRelatedPosts(post.id, 3) : []),
    [post],
  );
  const [isLiked, setIsLiked] = useState(false);
  const [likesAdjustment, setLikesAdjustment] = useState(0);

  useEffect(() => {
    if (!slug || post) return;
    if (typeof window === 'undefined') return;
    navigate('/blog');
  }, [slug, post, navigate]);

  useEffect(() => {
    setLikesAdjustment(0);
    setIsLiked(false);
    if (post && typeof window !== 'undefined') {
      trackContentView('blog', String(post.id));
    }
  }, [post]);

  const disableHeaderMotion = typeof window === 'undefined';
  const displayLikes = (post?.likes ?? 0) + likesAdjustment;

  const handleLike = () => {
    if (!post) return;
    setLikesAdjustment((adj) => (isLiked ? adj - 1 : adj + 1));
    setIsLiked((v) => !v);
  };
  const handleShare = async () => {
    if (navigator.share) try { await navigator.share({ title: post?.title, text: post?.excerpt, url: window.location.href }); } catch { /* cancelled */ }
    else await navigator.clipboard.writeText(window.location.href);
  };
  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const articleStructuredData = useMemo(
    () => (post ? buildBlogPostArticleStructuredData(post) : undefined),
    [post],
  );

  if (!post) return <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}><div className="w-10 h-10 rounded-full border-2 mx-auto loading-spinner" /></div>;

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      {!omitBodySEO && (
        <SEOHead
          title={post.title}
          description={post.excerpt.length > 160 ? `${post.excerpt.slice(0, 157)}…` : post.excerpt}
          canonicalUrl={siteCanonical(`/blog/${post.slug}`)}
          ogImage={absolutizeOgImage(post.image)}
          ogType="article"
          keywords={[post.category, ...post.tags].join(', ')}
          structuredData={articleStructuredData}
        />
      )}

      {/* Back nav */}
      <div
        className="sticky z-30 py-3 bg-white/95 backdrop-blur-sm"
        style={{ top: 'var(--site-header-height)', borderBottom: '1px solid var(--c-border)' }}
      >
        <div className="container-custom">
          <Link to="/blog" className="inline-flex items-center gap-2 font-body text-sm transition-colors" style={{ color: 'var(--c-text-2)' }}
            onMouseOver={e => (e.currentTarget.style.color = 'var(--c-navy)')} onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-2)')}>
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>

      {/* Article header */}
      <header className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom max-w-3xl mx-auto">
          <motion.div
            initial={disableHeaderMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="tag" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>{post.category}</span>
              {post.featured && <span className="tag" style={{ background: 'var(--c-navy-light)', color: 'var(--c-navy)' }}>Featured</span>}
            </div>
            <h1 className="font-display font-bold leading-[1.15] tracking-[-0.02em] mb-5" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--c-text-1)' }}>{post.title}</h1>
            <p className="font-body text-lg leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>{post.excerpt}</p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6" style={{ borderBottom: '1px solid var(--c-border)' }}>
              <div className="flex items-center gap-3">
                <img src={post.authorImage} alt={post.author} className="w-10 h-10 rounded-full object-cover" style={{ border: '2px solid var(--c-border)' }} loading="lazy" />
                <div>
                  <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>{post.author}</p>
                  <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{post.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-5 font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{formatDate(post.publishedDate)}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" />{post.views}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.button whileTap={{ scale: 0.97 }} onClick={handleLike} className="flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-all"
                style={{ background: isLiked ? '#FEF2F2' : 'var(--c-surface-2)', color: isLiked ? '#DC2626' : 'var(--c-text-2)', border: `1px solid ${isLiked ? '#FECACA' : 'var(--c-border)'}` }}>
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} /> {displayLikes} Likes
              </motion.button>
              <motion.button whileTap={{ scale: 0.97 }} onClick={handleShare} className="flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-all"
                style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-2)', border: '1px solid var(--c-border)' }}>
                <Share2 className="w-4 h-4" /> Share
              </motion.button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Hero image */}
      <div className="container-custom max-w-3xl py-8">
        <Reveal>
          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--c-border)' }}>
            <img src={post.image} alt={post.title} className="w-full h-64 sm:h-80 object-cover" loading="lazy" />
          </div>
        </Reveal>
      </div>

      {/* Content */}
      <Reveal>
        <div className="container-custom max-w-3xl pb-12">
          <style>{`
            .article-content h2, .article-content h3, .article-content h4 { font-family: "Plus Jakarta Sans", sans-serif; color: var(--c-text-1); margin-top: 2rem; margin-bottom: 0.75rem; font-weight: 700; letter-spacing: -0.02em; }
            .article-content h2 { font-size: 1.5rem; } .article-content h3 { font-size: 1.25rem; }
            .article-content p { margin-bottom: 1.25rem; line-height: 1.8; color: var(--c-text-2); font-family: "Inter", sans-serif; }
            .article-content a { color: var(--c-blue); text-decoration: underline; text-underline-offset: 3px; }
            .article-content ul, .article-content ol { margin-left: 1.5rem; margin-bottom: 1.25rem; }
            .article-content li { margin-bottom: 0.5rem; color: var(--c-text-2); font-family: "Inter", sans-serif; }
            .article-content strong { color: var(--c-text-1); font-weight: 600; }
            .article-content blockquote { border-left: 3px solid var(--c-blue); padding-left: 1.25rem; margin: 1.5rem 0; color: var(--c-text-2); font-style: italic; }
            .article-content code { background: var(--c-navy-light); border-radius: 4px; padding: 2px 6px; font-family: monospace; font-size: 0.875em; color: var(--c-navy); }
            .article-content pre { background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 0.75rem; padding: 1.25rem; overflow-x: auto; margin-bottom: 1.25rem; }
            .article-content pre code { background: none; border: none; padding: 0; color: var(--c-text-1); }
          `}</style>
          <div className="article-content font-body text-base leading-relaxed" style={{ color: 'var(--c-text-2)' }} dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </Reveal>

      {/* Sources */}
      {post.sources && post.sources.length > 0 && (
        <Reveal><div className="container-custom max-w-3xl pb-8">
          <div className="p-6 rounded-xl bg-white" style={{ border: '1px solid var(--c-border)' }}>
            <h3 className="font-display font-semibold mb-4 text-sm" style={{ color: 'var(--c-text-1)' }}>Sources &amp; References</h3>
            <div className="space-y-2">
              {post.sources.map((s, i) => <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-body text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--c-blue)' }}>
                <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />{s.name}
              </a>)}
            </div>
          </div>
        </div></Reveal>
      )}

      {/* Tags */}
      <Reveal><div className="container-custom max-w-3xl pb-10" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="flex items-center gap-2 mb-3"><Tag className="w-4 h-4" style={{ color: 'var(--c-text-3)' }} /><span className="font-body text-sm font-medium" style={{ color: 'var(--c-text-2)' }}>Tags:</span></div>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t, i) => <span key={i} className="tag cursor-default">{t}</span>)}
        </div>
      </div></Reveal>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section className="section-padding" style={{ background: 'var(--c-surface-2)' }}>
          <div className="container-custom">
            <Reveal className="text-center mb-10"><h3 className="font-display font-bold text-2xl" style={{ color: 'var(--c-text-1)' }}>Related Articles</h3></Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPosts.map((rp, i) => (
                <Reveal key={rp.id} delay={i * 0.07}><Link to={`/blog/${rp.slug}`} className="block group">
                  <div className="rounded-xl overflow-hidden bg-white transition-all duration-200 h-full" style={{ border: '1px solid var(--c-border)' }}
                    onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(26,111,232,0.08)'; }}
                    onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                    <div className="h-40 overflow-hidden"><img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" /></div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2"><span className="tag">{rp.category}</span><span className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{rp.readTime}</span></div>
                      <h4 className="font-display font-semibold mb-2 line-clamp-2" style={{ color: 'var(--c-text-1)', fontSize: '1rem' }}>{rp.title}</h4>
                      <div className="flex items-center justify-between font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                        <span>{rp.author}</span><span>{formatDate(rp.publishedDate)}</span>
                      </div>
                    </div>
                  </div>
                </Link></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center max-w-xl mx-auto">
          <Reveal>
            <BookOpen className="w-8 h-8 mx-auto mb-4" style={{ color: 'rgba(255,255,255,0.6)' }} />
            <h3 className="font-display font-bold mb-3 text-white" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>Discover More Insights</h3>
            <p className="font-body mb-8" style={{ color: '#8EA3B8' }}>Explore our collection of articles on technology, automation, and business growth.</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center">
              <Link to="/blog" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-base transition-colors" style={{ background: '#ffffff', color: 'var(--c-navy)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }} onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}>
                Browse All Articles <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              >
                Talk to our team <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-base transition-colors"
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

export default BlogPost;
