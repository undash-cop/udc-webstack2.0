import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Heart, Share2, Calendar, Clock, Users, DollarSign,
  CheckCircle, Building2, ArrowRight, Play
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { resolveCaseStudy, type CaseStudy } from '../data/caseStudiesData';
import { trackContentView } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';
import { formatContentDate } from '../utils/dates';

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const study = resolveCaseStudy(slug);
    setCaseStudy(study || null);
    if (study) trackContentView('case_study', String(study.id));
  }, [slug]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: caseStudy?.title, text: caseStudy?.challenge, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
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
    { Icon: Clock, label: 'Duration', value: caseStudy.duration },
    { Icon: Users, label: 'Team Size', value: caseStudy.teamSize },
    { Icon: DollarSign, label: 'Budget', value: caseStudy.budget },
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
                {caseStudy.challenge}
              </p>

              <div className="flex items-center gap-5 mb-8 font-body text-sm" style={{ color: 'var(--c-text-3)' }}>
                <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4" style={{ color: 'var(--c-cyan)' }} />{caseStudy.client}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" style={{ color: 'var(--c-cyan)' }} />{formatContentDate(caseStudy.publishedDate, 'long')}</span>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium transition-all duration-200"
                  style={{
                    background: isLiked ? 'rgba(248,113,113,0.12)' : 'var(--c-surface)',
                    color: isLiked ? '#f87171' : 'var(--c-text-2)',
                    border: `1px solid ${isLiked ? 'rgba(248,113,113,0.3)' : 'var(--c-border)'}`,
                  }}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  {caseStudy.likes + (isLiked ? 1 : 0)} Likes
                </motion.button>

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
                {caseStudy.videoUrl && (
                  <button
                    className="absolute inset-0 flex items-center justify-center transition-colors duration-200"
                    style={{ background: 'rgba(0,0,0,0.5)' }}
                    onMouseOver={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.6)')}
                    onMouseOut={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.5)')}
                    aria-label="Play video"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(0,194,255,0.2)', border: '2px solid var(--c-cyan)' }}
                    >
                      <Play className="w-7 h-7 ml-1" style={{ color: 'var(--c-cyan)' }} />
                    </div>
                  </button>
                )}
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
                How we delivered
              </h2>
              <p className="font-body leading-relaxed" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem' }}>
                {caseStudy.solution}
              </p>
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
              Key Results
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {caseStudy.results.map((result: string, i: number) => (
              <Reveal key={i} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -3, borderColor: 'rgba(52,211,153,0.3)' }}
                  transition={{ duration: 0.2 }}
                  className="p-6 rounded-2xl text-center"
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

      {/* Testimonial */}
      <Reveal>
        <section className="section-padding" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <div
              className="max-w-3xl mx-auto p-10 rounded-2xl text-center"
              style={{
                background: 'var(--c-surface)',
                border: '1px solid var(--c-border)',
                borderLeft: '4px solid var(--c-cyan)',
              }}
            >
              <blockquote
                className="font-body italic leading-relaxed mb-8"
                style={{ fontSize: '1.25rem', color: 'var(--c-text-2)' }}
              >
                "{caseStudy.testimonial.quote}"
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg flex-shrink-0"
                  style={{ background: 'var(--c-cyan)', color: 'var(--c-bg)' }}
                >
                  {caseStudy.testimonial.author.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-display font-semibold" style={{ color: 'var(--c-text-1)' }}>
                    {caseStudy.testimonial.author}
                  </p>
                  <p className="font-mono text-xs" style={{ color: 'var(--c-text-3)' }}>
                    {caseStudy.testimonial.role}, {caseStudy.testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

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
