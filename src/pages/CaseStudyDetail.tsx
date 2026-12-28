import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Share2, Calendar, Users, Layers, Package,
  CheckCircle, Building2, ArrowRight
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { resolveCaseStudy } from '../data/caseStudiesData';
import { trackContentView } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';
import { formatContentDate } from '../utils/dates';
import { sharePage } from '../utils/share';

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const caseStudy = resolveCaseStudy(slug);

  useEffect(() => {
    if (!caseStudy) return;
    if (caseStudy.slug !== slug) navigate(`/case-studies/${caseStudy.slug}`, { replace: true });
    trackContentView('case_study', caseStudy.slug);
  }, [caseStudy, slug, navigate]);

  const handleShare = () => {
    if (caseStudy) void sharePage(caseStudy.title, caseStudy.challenge);
  };

  if (!caseStudy) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
        <div className="text-center">
          <h2 className="font-display font-bold text-xl mb-4" style={{ color: 'var(--c-text-1)' }}>Case Study Not Found</h2>
          <Link to="/case-studies" className="font-body text-sm" style={{ color: 'var(--c-cyan)' }}>
            ← Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const overviewCards = [
    { Icon: Users, label: 'Scenario', value: caseStudy.client },
    { Icon: Layers, label: 'Industry', value: caseStudy.industry },
    { Icon: Package, label: 'Solution', value: caseStudy.productName ?? 'Custom engineering' },
  ];

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title={`${caseStudy.title} - Case Study`}
        description={caseStudy.challenge}
        keywords={`${caseStudy.industry}, case study, ${caseStudy.technologies.join(', ')}, project showcase`}
        canonicalUrl={`https://undash-cop.com/case-studies/${caseStudy.slug}`}
        ogImage={caseStudy.image}
      />

      {/* Sticky back bar */}
      <div
        className="sticky z-30 py-3"
        style={{
          top: 'var(--site-header-height)',
          background: 'rgba(248, 250, 252, 0.94)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--c-border)',
        }}
      >
        <div className="container-custom">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 font-body text-sm transition-colors duration-200"
            style={{ color: 'var(--c-text-3)' }}
            onMouseOver={e => (e.currentTarget.style.color = 'var(--c-text-1)')}
            onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-3)')}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section
        className="section-padding"
        style={{
          background: `radial-gradient(ellipse 70% 50% at 10% 50%, rgba(0,194,255,0.06) 0%, transparent 60%), var(--c-bg)`,
          borderBottom: '1px solid var(--c-border)',
        }}
      >
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left — text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2 mb-5">
                <span
                  className="font-mono text-xs px-3 py-1 rounded-full"
                  style={{ background: 'var(--c-cyan-dim)', color: 'var(--c-cyan)', border: '1px solid rgba(0,194,255,0.2)' }}
                >
                  {caseStudy.industry}
                </span>
                {caseStudy.featured && (
                  <span
                    className="font-mono text-xs px-3 py-1 rounded-full"
                    style={{ background: 'rgba(251,191,36,0.1)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.2)' }}
                  >
                    Featured
                  </span>
                )}
              </div>

              <h1
                className="font-display font-extrabold tracking-tight mb-5"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.1', color: 'var(--c-text-1)' }}
              >
                {caseStudy.title}
              </h1>

              <p className="font-body font-light leading-relaxed mb-8" style={{ fontSize: '1.0625rem', color: 'var(--c-text-2)' }}>
                An illustrative scenario showing how this challenge can be addressed.
              </p>

              <div className="flex flex-wrap items-center gap-5 mb-8 font-body text-sm" style={{ color: 'var(--c-text-3)' }}>
                <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" style={{ color: 'var(--c-cyan)' }} />{caseStudy.client}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" style={{ color: 'var(--c-cyan)' }} />{formatContentDate(caseStudy.publishedDate, 'long')}</span>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleShare}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium transition-all duration-200"
                  style={{ background: 'var(--c-surface)', color: 'var(--c-text-2)', border: '1px solid var(--c-border)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; }}
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </motion.button>
              </div>
            </motion.div>

            {/* Right — image */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--c-border)' }}>
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="w-full h-80 object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project overview */}
      <section className="py-12" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-4">
            {overviewCards.map(({ Icon, label, value }, i) => (
              <Reveal key={label} delay={i * 0.06}>
                <div
                  className="p-6 rounded-2xl"
                  style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--c-cyan-dim)' }}>
                      <Icon className="w-4.5 h-4.5" style={{ color: 'var(--c-cyan)' }} />
                    </div>
                    <h3 className="font-display font-semibold" style={{ color: 'var(--c-text-1)' }}>{label}</h3>
                  </div>
                  <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="section-padding" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <Reveal>
              <span className="badge-orange mb-4 inline-flex">The Challenge</span>
              <h2 className="font-display font-bold mt-3 mb-5" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--c-text-1)' }}>
                What needed solving
              </h2>
              <p className="font-body leading-relaxed" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}>
                {caseStudy.challenge}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <span className="badge-cyan mb-4 inline-flex">Our Solution</span>
              <h2 className="font-display font-bold mt-3 mb-5" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--c-text-1)' }}>
                How we approach it
              </h2>
              <p className="font-body leading-relaxed" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}>
                {caseStudy.solution}
              </p>
              {caseStudy.productSlug && (
                <Link to={`/products/${caseStudy.productSlug}`} className="inline-flex items-center gap-1.5 mt-5 font-body text-sm font-medium" style={{ color: 'var(--c-cyan)' }}>
                  Explore {caseStudy.productName} <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section-padding" style={{ background: 'var(--c-surface)', borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <span className="badge-cyan mb-4 inline-flex">Outcomes</span>
            <h2 className="font-display font-bold mt-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--c-text-1)' }}>
              What This Delivers
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4">
            {caseStudy.results.map((result: string, i: number) => (
              <Reveal key={i} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -3, borderColor: 'rgba(52,211,153,0.3)' }}
                  transition={{ duration: 0.2 }}
                  className="p-6 rounded-2xl text-center h-full"
                  style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)' }}
                >
                  <CheckCircle className="w-7 h-7 mx-auto mb-3" style={{ color: '#34d399' }} />
                  <p className="font-body text-sm font-medium leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{result}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-12" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="text-center mb-8">
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--c-text-1)' }}>
              Technologies Used
            </h2>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {caseStudy.technologies.map((tech: string, i: number) => (
              <Reveal key={i} delay={i * 0.04}>
                <span
                  className="font-mono text-xs px-4 py-2 rounded-xl transition-colors duration-200"
                  style={{ background: 'var(--c-surface)', color: 'var(--c-text-2)', border: '1px solid var(--c-border)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-cyan)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; }}
                >
                  {tech}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-padding"
        style={{
          background: `radial-gradient(ellipse 60% 80% at 50% 0%, rgba(0,194,255,0.08) 0%, transparent 60%), var(--c-bg)`,
        }}
      >
        <div className="container-custom text-center max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--c-text-1)' }}>
              Ready to Start Your Project?
            </h2>
            <p className="font-body leading-relaxed mb-8" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}>
              Discuss how we can help with software, cloud, or automation for your business.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold font-body text-sm transition-all duration-200"
                style={{ background: 'var(--c-cyan)', color: 'var(--c-bg)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 0 28px rgba(0,194,255,0.4)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold font-body text-sm transition-all duration-200"
                style={{ border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-1)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; }}
              >
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold font-body text-sm transition-all duration-200"
                style={{ border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-1)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; }}
              >
                More Case Studies
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetail;
