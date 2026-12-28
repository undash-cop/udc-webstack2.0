import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle, ArrowRight, Settings, Cloud,
  Sparkles, ExternalLink, TrendingUp, Package,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { aiProducts, hasFreeStart, products, productStatuses, type Product } from '../data/products.js';
import { Reveal } from '../components/ui/Reveal';
import ProductionStatus from '../components/ProductionStatus';
import { ProductArt } from '../components/sections/ProductArt';
import './Products.css';

const ART_KINDS = ['board', 'chart', 'chat', 'flow'] as const;

const artFor = (product: Product, index: number) =>
  product.filterTag === 'Finance' ? 'chart' : ART_KINDS[index % ART_KINDS.length];

function ProductCard({ product }: { product: Product }) {
  const index = products.indexOf(product);
  const detailPath = `/products/${product.slug}`;
  const year = product.launchDate
    ? `Since ${product.launchDate.slice(0, 4)}`
    : product.plannedLaunchYear ? `Coming ${product.plannedLaunchYear}` : null;

  return (
    <article className="product-card">
      <ProductArt kind={artFor(product, index)} />
      <div className="product-card-content">
        <div className="product-card-head">
          <div className="flex items-start gap-3">
            <div className="product-card-logo">
              <img src={product.photo} alt={`${product.name} logo`} className="w-full h-full object-contain" loading="lazy" decoding="async" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold" style={{ color: 'var(--c-text-1)', fontSize: '1rem', lineHeight: 1.3 }}>
                <Link to={detailPath}>{product.name}</Link>
              </h3>
              <p className="font-body text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>{product.category}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            <ProductionStatus status={product.productionStatus} label={productStatuses[product.status]} showIcon={false} />
            {product.isAIPowered && (
              <span className="tag flex items-center gap-1" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>
                <Sparkles className="w-2.5 h-2.5" /> AI
              </span>
            )}
            {year && (
              <span className="tag" style={{ background: 'var(--c-surface-2)', color: 'var(--c-text-3)' }}>{year}</span>
            )}
          </div>
        </div>

        <ul className="product-card-highlights">
          {product.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      <div className="product-card-actions">
        {product.link ? (
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-body text-sm font-semibold"
            style={{ background: 'var(--c-navy)', color: '#ffffff' }}
          >
            {product.isOpenSource ? 'View on GitHub' : hasFreeStart(product) ? 'Try it free' : 'Visit site'}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <Link
            to={`/book-demo?queue=${product.bookingQueue}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-body text-sm font-semibold"
            style={{ background: 'var(--c-navy)', color: '#ffffff' }}
          >
            Book a demo <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
        <Link to={detailPath} className="font-body text-sm font-medium" style={{ color: 'var(--c-text-2)' }}>
          View Details
        </Link>
      </div>
    </article>
  );
}

const FILTER_CATEGORIES = [
  { id: 'All', label: 'All Products' },
  { id: 'Business', label: 'Business Tools' },
  { id: 'Finance', label: 'Finance' },
  { id: 'AI', label: 'AI-Powered' },
  { id: 'Open Source', label: 'Open Source' },
];

const firstLaunchYear = Math.min(
  ...products.flatMap((p) => (p.launchDate ? [Number(p.launchDate.slice(0, 4))] : [])),
);
const yearsShipping = Math.max(1, new Date().getFullYear() - firstLaunchYear);

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? products
    : products.filter(p => p.filterTag === activeFilter);

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Products — Software, AI & Automation Solutions | Undash-cop"
        description={`${products.length} products across company operations, finance, recruitment, marketing automation, field services, and open-source billing. Built by Undash-cop.`}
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
                  {products.length} products across company operations, finance, recruitment, field services,
                  marketing automation, fitness, and open-source infrastructure, from live systems to upcoming launches.
                </p>
              </div>

              {/* Product stats strip */}
              <div className="flex gap-8 flex-shrink-0">
                {[
                  { value: `${products.length}`, label: 'Products' },
                  { value: `${aiProducts.length}`, label: 'AI-powered' },
                  { value: `${yearsShipping}+`, label: 'Years shipping' },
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
                    ({id === 'All' ? products.length : products.filter(p => p.filterTag === id).length})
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
              <Reveal key={product.slug} delay={index * 0.04}>
                <ProductCard product={product} />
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
