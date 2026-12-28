import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle, ArrowRight, Settings, Cloud,
  Sparkles, ExternalLink, TrendingUp, Package,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { slugify } from '../utils/slug.js';
import companyData from '../data/companyData.js';
import { Reveal } from '../components/ui/Reveal';
import ProductionStatus from '../components/ProductionStatus';
import { AI_PRODUCTS, PRODUCT_CATEGORIES } from '../data/productMeta';

interface Product {
  id: string; name: string; tagline?: string; description: string;
  logo: string; logoFrame?: 'square' | 'wide'; logoTransparent?: boolean;
  features: string[]; benefits: string[];
  category: string; link?: string; isAIPowered?: boolean;
  isOpenSource?: boolean; productionStatus?: 'production' | 'stable' | 'evolving';
  launchYear?: number;
}

interface CompanyProduct {
  name: string; tagline?: string; description: string; photo: string;
  logoFrame?: 'square' | 'wide'; logoTransparent?: boolean;
  link?: string; features?: string[]; benefits?: string[];
  launchDate?: string; industrySegment?: string;
}

const BETA_PRODUCTS = ['My Macros'];

const FILTER_CATEGORIES = [
  { id: 'All', label: 'All Products' },
  { id: 'Business', label: 'Business Tools' },
  { id: 'Finance', label: 'Finance' },
  { id: 'AI', label: 'AI-Powered' },
  { id: 'Open Source', label: 'Open Source' },
];

function getFilterTag(name: string): string {
  if (name === 'Metrics Billing Platform') return 'Open Source';
  if (AI_PRODUCTS.includes(name)) return 'AI';
  if (['EUP Suite 2.0', 'Serviso', 'YRB Services', 'Undash Studio', 'Fotralife'].includes(name)) return 'Business';
  if (['Futuro Expenses'].includes(name)) return 'Finance';
  return 'Business';
}

// Map each product to 3 concise capability bullets shown on the card
const CAPABILITY_HIGHLIGHTS: Record<string, string[]> = {
  'Fotralife': ['Bike rides, treks & outdoor events', 'Guides and planned itineraries', 'Community profiles & gear shop'],
  'Game Of Coders': ['Real-time AI interview assistant', 'Stealth overlay — undetectable', 'Mac, Windows & Linux support'],
  'Aurum Signal': ['20+ Indian language support', 'WhatsApp, email & social media', 'AI content generation & automation'],
  'EUP Suite 2.0': ['Tasks, leads & hiring in one place', 'GST invoicing with HSN/SAC', 'AI daily brief & follow-ups'],
  'Undash Studio': ['Chat-to-build AI website builder', 'Visual editor + live sandbox preview', 'One-click deploy or React export'],
  'Serviso': ['Automated invoice generation', 'Multi-currency & tax support', 'Payment tracking & reminders'],
  'Futuro Expenses': ['INR-first, GST-ready exports', 'RBI & DPDPA 2023 compliant', '50K+ active users, data in India'],
  'YRB Services': ['Work order & job management', 'Technician scheduling & dispatch', 'Customer portal & mobile app'],
  'RecruitAI': ['AI resume parsing', 'Ranked candidate shortlists', 'Interview scheduling'],
  'My Macros': ['AI-driven nutrition tracking', 'Macro & micronutrient goals', 'Offline support & privacy-first'],
  'Metrics Billing Platform': ['Multi-tenant usage-based billing', 'Razorpay + Cloudflare + RDS', 'Open source — clone & deploy'],
};

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const products: Product[] = companyData.products.map((p: CompanyProduct) => ({
    id: slugify(p.name),
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    logo: p.photo,
    logoFrame: p.logoFrame,
    logoTransparent: p.logoTransparent,
    features: p.features || [],
    benefits: p.benefits || [],
    category: PRODUCT_CATEGORIES[p.name] || 'Software',
    link: p.link,
    isAIPowered: AI_PRODUCTS.includes(p.name),
    isOpenSource: p.name === 'Metrics Billing Platform',
    productionStatus: BETA_PRODUCTS.includes(p.name) ? 'evolving' : 'production',
    launchYear: p.launchDate ? new Date(p.launchDate).getFullYear() : undefined,
  }));

  const filtered = activeFilter === 'All'
    ? products
    : products.filter(p => getFilterTag(p.name) === activeFilter);

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Products — Software, AI & Automation Solutions | Undash-cop"
        description="11 production-ready products across HR, finance, recruitment, marketing automation, field services, and open-source billing. Built by Undash-cop."
        canonicalUrl="https://undash-cop.com/products"
        keywords="products, software solutions, automation, AI products, billing platform, undash-cop"
      />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="eyebrow">Product Suite</p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mt-2">
              <div className="max-w-2xl">
                <h1
                  className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-4"
                  style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: 'var(--c-text-1)' }}
                >
                  Our Products &amp; Solutions
                </h1>
                <p className="font-body text-lg leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                  {products.length} production-ready systems across HR, finance, recruitment, field services,
                  marketing automation, and open-source infrastructure. Each built with engineering maturity
                  and deployed in production.
                </p>
              </div>

              {/* Product stats strip */}
              <div className="flex gap-8 flex-shrink-0">
                {[
                  { value: `${products.length}`, label: 'Products' },
                  { value: `${AI_PRODUCTS.length}`, label: 'AI-powered' },
                  { value: '7+', label: 'Years shipping' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="font-display font-bold text-2xl" style={{ color: 'var(--c-navy)' }}>{value}</p>
                    <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2 mt-8">
              {FILTER_CATEGORIES.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveFilter(id)}
                  className="px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-150"
                  style={{
                    background: activeFilter === id ? 'var(--c-navy)' : 'var(--c-surface-2)',
                    color: activeFilter === id ? '#ffffff' : 'var(--c-text-2)',
                    border: `1px solid ${activeFilter === id ? 'var(--c-navy)' : 'var(--c-border)'}`,
                  }}
                >
                  {label}
                  <span
                    className="ml-1.5 font-semibold"
                    style={{ opacity: 0.65, fontSize: '0.7rem' }}
                  >
                    ({id === 'All' ? products.length : products.filter(p => getFilterTag(p.name) === id).length})
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Product Grid ──────────────────────────────────────── */}
      <section className="section-padding" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((product, index) => (
              <Reveal key={product.id} delay={index * 0.04}>
                <motion.div
                  className="bg-white rounded-xl overflow-hidden flex flex-col h-full group transition-all duration-200"
                  style={{ border: '1px solid var(--c-border)' }}
                  whileHover={{ boxShadow: '0 4px 20px rgba(15,42,74,0.08)' }}
                >
                  {/* Card header */}
                  <div className="p-5" style={{ borderBottom: '1px solid var(--c-border)' }}>
                    <div className="flex items-start gap-4">
                      {/* Product logo */}
                      <div
                        className={
                          product.logoTransparent
                            ? product.logoFrame === 'wide'
                              ? 'h-14 w-[7.5rem] flex items-center justify-center flex-shrink-0'
                              : 'w-14 h-14 flex items-center justify-center flex-shrink-0'
                            : product.logoFrame === 'wide'
                              ? 'h-14 w-[7.5rem] rounded-xl flex items-center justify-center flex-shrink-0 bg-white'
                              : 'w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-white'
                        }
                        style={
                          product.logoTransparent
                            ? { padding: product.logoFrame === 'wide' ? '2px 0' : '4px' }
                            : { border: '1px solid var(--c-border)', padding: product.logoFrame === 'wide' ? '6px 8px' : '10px' }
                        }
                      >
                        <img
                          src={product.logo}
                          alt={`${product.name} logo`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold" style={{ color: 'var(--c-text-1)', fontSize: '1rem', lineHeight: 1.3 }}>
                            {product.name}
                          </h3>
                          {/* Status badge */}
                          <ProductionStatus status={product.productionStatus} showIcon={false} />
                        </div>
                        {product.tagline && (
                          <p className="font-body text-xs mt-0.5 leading-snug" style={{ color: 'var(--c-text-3)' }}>
                            {product.tagline}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Category tags row */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      <span className="tag">{product.category}</span>
                      {product.isAIPowered && (
                        <span className="tag flex items-center gap-1" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>
                          <Sparkles className="w-2.5 h-2.5" /> AI
                        </span>
                      )}
                      {product.isOpenSource && (
                        <span className="tag" style={{ background: '#F0FDF4', color: '#16A34A', border: '1px solid #BBF7D0' }}>
                          Open Source
                        </span>
                      )}
                      {product.launchYear && (
                        <span className="tag" style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-3)' }}>
                          Since {product.launchYear}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card body — capabilities */}
                  <div className="p-5 flex-1">
                    <p className="font-body text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--c-text-3)' }}>
                      Key capabilities
                    </p>
                    <ul className="space-y-2">
                      {(CAPABILITY_HIGHLIGHTS[product.name] || product.features.slice(0, 3)).map((cap, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle
                            className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                            style={{ color: 'var(--c-blue)' }}
                          />
                          <span className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
                            {cap}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card footer — CTAs */}
                  <div
                    className="p-5 flex flex-col sm:flex-row gap-3"
                    style={{ borderTop: '1px solid var(--c-border)', background: 'var(--c-surface-2)' }}
                  >
                    <Link
                      to={`/products/${product.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                      style={{ background: 'var(--c-navy)', color: '#ffffff' }}
                      onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-navy-mid)'; }}
                      onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-navy)'; }}
                    >
                      Learn more
                    </Link>
                    {product.link ? (
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                        style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)', background: 'white' }}
                        onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                        onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                      >
                        {product.isOpenSource ? 'View on GitHub' : 'Try it free'}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={`/book-demo?queue=${product.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                        style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)', background: 'white' }}
                        onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                        onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                      >
                        Book a demo
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Package className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--c-text-3)' }} />
              <p className="font-body" style={{ color: 'var(--c-text-2)' }}>No products match this filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Enterprise Solutions ──────────────────────────────── */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <p className="eyebrow">Custom Work</p>
            <h2
              className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
            >
              Don't see what you need?
            </h2>
            <p className="font-body max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              Beyond our product suite, we deliver custom software development, legacy system integration,
              and cloud migration. Tell us your requirements — we'll scope it and ship it.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[
              {
                Icon: Settings,
                title: 'Custom Development',
                description: 'Production-grade software built precisely to your specification. Engineering-first approach — clean architecture, tested, documented, and maintainable.',
                items: ['Web & mobile applications', 'API design & backend systems', 'Admin dashboards & internal tools', 'Ongoing maintenance & support'],
              },
              {
                Icon: TrendingUp,
                title: 'System Integration',
                description: 'Connect your existing systems without disruption. We bridge legacy platforms with modern APIs, ERP integrations, and third-party services.',
                items: ['ERP & CRM integrations', 'REST & webhook APIs', 'Data migration with zero downtime', 'Third-party service connectors'],
              },
              {
                Icon: Cloud,
                title: 'Cloud Migration & DevOps',
                description: 'Move to cloud with confidence. We plan, migrate, and operate your infrastructure on AWS, Azure, or Cloudflare — securely and cost-effectively.',
                items: ['AWS, Azure, Cloudflare deployment', 'CI/CD pipeline setup', 'Monitoring & observability', 'Cost optimization'],
              },
            ].map(({ Icon, title, description, items }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div
                  className="p-7 rounded-xl bg-white h-full flex flex-col"
                  style={{ border: '1px solid var(--c-border)' }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-5 flex-shrink-0"
                    style={{ background: 'var(--c-blue-light)' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: 'var(--c-blue)' }} />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                  <p className="font-body text-sm leading-relaxed mb-5" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                  <ul className="space-y-2 mt-auto">
                    {items.map(item => (
                      <li key={item} className="flex items-center gap-2 font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
                        <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--c-success)' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
            >
              Ready to ship production-grade software?
            </h2>
            <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              Whether you need one of our existing products or a custom-built system, our team is ready
              to scope and deliver.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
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
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'; }}
              >
                See our work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Products;
