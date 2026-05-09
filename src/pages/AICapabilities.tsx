import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle, Zap, BarChart3, Shield, Settings, Users, ExternalLink } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { Reveal } from '../components/ui/Reveal';
import companyData from '../data/companyData.js';

const AI_PRODUCTS = [
  {
    name: 'RecruitAI',
    id: 'recruitai',
    tagline: '87% Automated. 100% Intelligent.',
    use: 'Sourcing, matching, screening, and scheduling — automated with ML trained on real hiring data.',
    logo: '/logos/recruitai.png',
    link: '//recruitai.undash-cop.com',
  },
  {
    name: 'Game Of Coders',
    id: 'game-of-coders',
    tagline: 'Real-time AI assistance for technical interviews',
    use: 'Screenshot analysis, real-time transcription, automatic question detection — runs in production during live interviews.',
    logo: '/logos/game-of-coders.svg',
    link: 'https://gameofcoders.app/',
  },
  {
    name: 'Aurum Signal',
    id: 'aurum-signal',
    tagline: 'The Rising Voice of Intelligent Communication.',
    use: 'AI generates and adapts content in 20+ Indian languages across WhatsApp, email, and social media.',
    logo: '/logos/aurum-signal.png',
    link: '//aurumsignal.undash-cop.com',
  },
  {
    name: 'My Macros',
    id: 'my-macros',
    tagline: 'Your Personal Health & Fitness Companion',
    use: 'Nutrition tracking, personalized goals, and meal suggestions driven by models trained on health data.',
    logo: '/logos/my-macros.svg',
    link: 'https://noobstoday.netlify.app/',
  },
];

const PILLARS = [
  {
    Icon: Zap,
    title: 'Automation & Orchestration',
    description: 'AI handles the repetitive, rule-based workflows so your team focuses on decisions that need human judgment. We instrument it, monitor it, and improve it based on production data.',
  },
  {
    Icon: BarChart3,
    title: 'Decision Intelligence',
    description: 'Move from passive dashboards to active guidance. AI surfaces anomalies, ranks options, and flags risks — giving operators the context they need to act faster.',
  },
  {
    Icon: Settings,
    title: 'AI-Native Product UX',
    description: 'We embed AI directly into product workflows — not as a chatbot add-on, but as a core capability that makes the product faster, more accurate, and more useful.',
  },
  {
    Icon: Shield,
    title: 'Reliability & Guardrails',
    description: 'Every AI system we ship has monitoring, fallback paths, and human checkpoints built in. AI in production must be observable and controllable — we build it that way.',
  },
];

const PRINCIPLES = [
  'AI is used where it measurably improves reliability, speed, or accuracy — not for marketing',
  'Every AI feature ships with production monitoring and fallback paths',
  'Human oversight remains on high-stakes decisions — AI augments, not replaces',
  'Models are evaluated on real production data, not benchmarks alone',
  'We are transparent with users when AI is involved in a decision',
];

const AICapabilities = () => {
  const aiProductCount = AI_PRODUCTS.length;
  const totalProducts = companyData.products.length;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "AI Capabilities — Undash-cop",
    "description": "How Undash-cop uses AI in production across its product suite — recruitment, communication, health, and interview tooling.",
    "url": "https://undash-cop.com/ai",
  };

  const sectionBorder: React.CSSProperties = { borderBottom: '1px solid var(--c-border)' };

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="AI Capabilities — Production AI Across Our Product Suite | Undash-cop"
        description="Undash-cop uses AI in production across 4 products — recruitment automation, interview assistance, multilingual communication, and health tracking. Real AI, real outcomes."
        canonicalUrl="https://undash-cop.com/ai"
        keywords="AI products, production AI, AI recruitment, AI communication, AI health, Undash-cop AI"
        structuredData={structuredData}
      />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-white" style={sectionBorder}>
        <div className="container-custom">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-body text-xs font-semibold"
                  style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)', border: '1px solid rgba(26,111,232,0.2)' }}
                >
                  <Sparkles className="w-3 h-3" />
                  AI at Undash-cop
                </span>
              </div>
              <h1
                className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', color: 'var(--c-text-1)' }}
              >
                AI that works in{' '}
                <span style={{ color: 'var(--c-blue)' }}>production.</span>
              </h1>
              <p className="font-body text-lg leading-relaxed mb-6" style={{ color: 'var(--c-text-2)' }}>
                {aiProductCount} of our {totalProducts} products use AI as a core capability — not as a marketing claim.
                Each integration was built to solve a real problem, deployed to real users, and improved based on production
                outcomes. This page explains how we think about and ship AI.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  Build AI with us <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book-demo"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                >
                  Book a demo <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                >
                  See all products
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom py-6">
          <div className="flex flex-wrap justify-center gap-10 md:gap-16">
            {[
              { val: `${aiProductCount}`, lbl: 'Products with AI in production' },
              { val: '4', lbl: 'AI domains covered' },
              { val: '20+', lbl: 'Languages supported (Aurum Signal)' },
              { val: '87%', lbl: 'Recruitment automation (RecruitAI)' },
            ].map(({ val, lbl }) => (
              <div key={lbl} className="text-center">
                <p className="font-display font-bold text-2xl" style={{ color: 'var(--c-navy)' }}>{val}</p>
                <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Products */}
      <section className="section-padding bg-white" style={sectionBorder}>
        <div className="container-custom">
          <Reveal className="mb-12">
            <p className="eyebrow">Production AI</p>
            <h2
              className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 max-w-2xl"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
            >
              AI products in production today
            </h2>
            <p className="font-body max-w-2xl mt-3" style={{ color: 'var(--c-text-2)' }}>
              Each of these products uses AI as a core part of its value delivery — not as an optional feature.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AI_PRODUCTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07}>
                <div
                  className="p-6 rounded-xl bg-white flex gap-5 h-full"
                  style={{ border: '1px solid var(--c-border)' }}
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-white"
                    style={{ border: '1px solid var(--c-border)', padding: '10px' }}
                  >
                    <img src={p.logo} alt={p.name} className="w-full h-full object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="font-display font-bold" style={{ color: 'var(--c-text-1)', fontSize: '1.0625rem' }}>{p.name}</h3>
                      <span
                        className="flex items-center gap-1 font-body text-xs font-semibold flex-shrink-0 px-2 py-0.5 rounded-full"
                        style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}
                      >
                        <Sparkles className="w-2.5 h-2.5" /> AI
                      </span>
                    </div>
                    <p className="font-body italic text-xs mb-2" style={{ color: 'var(--c-blue)' }}>{p.tagline}</p>
                    <p className="font-body text-sm leading-relaxed mb-4" style={{ color: 'var(--c-text-2)' }}>{p.use}</p>
                    <div className="flex gap-2">
                      <Link
                        to={`/products/${p.id}`}
                        className="font-body text-xs font-semibold transition-colors"
                        style={{ color: 'var(--c-blue)' }}
                      >
                        Learn more →
                      </Link>
                      <span style={{ color: 'var(--c-border)' }}>·</span>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-body text-xs font-semibold transition-colors"
                        style={{ color: 'var(--c-text-3)' }}
                        onMouseOver={e => (e.currentTarget.style.color = 'var(--c-navy)')}
                        onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-3)')}
                      >
                        Try it <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we approach AI */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)', ...sectionBorder }}>
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <p className="eyebrow">Our approach</p>
            <h2
              className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
            >
              How we think about AI
            </h2>
            <p className="font-body max-w-2xl mx-auto mt-4" style={{ color: 'var(--c-text-2)' }}>
              AI is useful exactly where it reliably improves outcomes. Not everywhere. Here are the four areas
              where we've seen consistent results.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PILLARS.map(({ Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="p-7 rounded-xl bg-white h-full flex items-start gap-5" style={{ border: '1px solid var(--c-border)' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--c-blue-light)' }}>
                    <Icon className="w-5 h-5" style={{ color: 'var(--c-blue)' }} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-2" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-padding bg-white" style={sectionBorder}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <Reveal>
              <p className="eyebrow">Our principles</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 mb-4"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Responsible AI by default
              </h2>
              <p className="font-body leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
                AI systems require the same engineering discipline as any production system — plus additional
                consideration for explainability, fairness, and human oversight. These principles guide every
                AI feature we ship.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  Discuss AI for your business <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/book-demo"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                >
                  Book a demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="space-y-3">
              {PRINCIPLES.map((principle, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="flex items-start gap-4 p-4 rounded-xl" style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)' }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-success)' }} />
                    <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{principle}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who benefits */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)', ...sectionBorder }}>
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <p className="eyebrow">Built for</p>
            <h2
              className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
            >
              Who benefits from our AI capabilities
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                Icon: Users,
                title: 'Staffing & HR teams',
                description: 'RecruitAI automates sourcing, screening, and scheduling — reducing time-to-hire and improving candidate quality without growing headcount.',
              },
              {
                Icon: Zap,
                title: 'Marketing & communication teams',
                description: 'Aurum Signal generates and adapts multilingual content across channels — automating routine communication while keeping the brand consistent.',
              },
              {
                Icon: BarChart3,
                title: 'SaaS founders & engineers',
                description: 'We help embed AI into your product — from data pipelines and model integration to UX design and production monitoring.',
              },
            ].map(({ Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="p-7 rounded-xl bg-white h-full" style={{ border: '1px solid var(--c-border)' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-5" style={{ background: 'var(--c-navy-light)' }}>
                    <Icon className="w-5 h-5" style={{ color: 'var(--c-navy)' }} />
                  </div>
                  <h3 className="font-display font-semibold mb-3" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
              Ready to add AI to your product?
            </h2>
            <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              We've shipped AI in recruitment, communication, health, and billing platforms.
              Let's discuss how it applies to your domain.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ background: '#ffffff', color: 'var(--c-navy)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
              >
                Start a conversation <ArrowRight className="w-4 h-4" />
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
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              >
                See all products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AICapabilities;
