import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle, ArrowRight, Shield, Settings, Cloud,
  Globe, Lock, Users, Clock, BarChart3,
  ExternalLink, ChevronRight, ChevronDown, ChevronUp,
  Sparkles, Building2, Briefcase, Zap,
  type LucideIcon,
} from 'lucide-react';
import ProductSEO from '../components/ProductSEO';
import SEOHead from '../components/SEOHead';
import { hasFreeStart, productStatuses, resolveProduct } from '../data/products.js';
import { siteCanonical } from '../utils/seo';
import ProductionStatus from '../components/ProductionStatus';
import { trackContentView } from '../hooks/useAnalytics';
import { Reveal } from '../components/ui/Reveal';

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  BarChart3, Briefcase, Clock, Cloud, Globe, Lock, Settings, Shield, Sparkles, Users, Zap,
};

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
function FAQAccordion({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ border: '1px solid var(--c-border)' }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full px-6 py-4 flex items-center justify-between text-left"
            style={{ background: open === i ? 'var(--c-navy-light)' : 'var(--c-surface)' }}
          >
            <span className="font-display font-semibold text-sm pr-4" style={{ color: 'var(--c-text-1)' }}>
              {item.question}
            </span>
            {open === i
              ? <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-blue)' }} />
              : <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-text-3)' }} />
            }
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 pt-2" style={{ borderTop: '1px solid var(--c-border)', background: 'var(--c-surface)' }}>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{item.answer}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────
const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = resolveProduct(productId);

  useEffect(() => {
    if (!product) return;
    if (product.slug !== productId) navigate(`/products/${product.slug}`, { replace: true });
    trackContentView('product', product.slug);
  }, [product, productId, navigate]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ background: 'var(--c-bg)' }}>
        <SEOHead
          title="Product Not Found"
          description="This product page is unavailable. Browse Undash-cop products for HR, finance, AI, and field service software."
          noIndex
          canonicalUrl={siteCanonical('/products')}
        />
        <div className="text-center">
          <h1 className="font-display font-bold text-xl mb-3" style={{ color: 'var(--c-text-1)' }}>Product Not Found</h1>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            <ChevronRight className="w-4 h-4 rotate-180" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <ProductSEO product={product} />

      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom py-3">
          <nav className="flex items-center gap-2 font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
            <Link to="/" className="transition-colors hover:text-[var(--c-navy)]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="transition-colors hover:text-[var(--c-navy)]">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span style={{ color: 'var(--c-text-2)', fontWeight: 500 }}>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="pt-12 pb-16 bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Category + status row */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="tag">{product.category}</span>
                <ProductionStatus status={product.productionStatus} label={productStatuses[product.status]} />
                {product.isAIPowered && (
                  <span className="tag flex items-center gap-1" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>
                    <Sparkles className="w-2.5 h-2.5" /> AI-powered
                  </span>
                )}
                {product.launchDate && (
                  <span className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                    Since {product.launchDate.slice(0, 4)}
                  </span>
                )}
                {product.plannedLaunchYear && (
                  <span className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                    Coming {product.plannedLaunchYear}
                  </span>
                )}
              </div>

              <h1
                className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-4"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', color: 'var(--c-text-1)' }}
              >
                {product.name}
              </h1>

              {product.tagline && (
                <p
                  className="font-display font-semibold text-xl mb-5"
                  style={{ color: 'var(--c-blue)', lineHeight: 1.3 }}
                >
                  {product.tagline}
                </p>
              )}

              <p className="font-body text-lg leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
                {product.longDescription}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                {product.link && (
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                    style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                    onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                    onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                  >
                    {product.isOpenSource ? 'View on GitHub' : hasFreeStart(product) ? 'Try it free' : 'Visit site'}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to={`/book-demo?queue=${product.bookingQueue}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={product.link
                    ? { border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }
                    : { background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => {
                    if (product.link) e.currentTarget.style.borderColor = 'var(--c-navy)';
                    else e.currentTarget.style.background = 'var(--c-blue-hover)';
                  }}
                  onMouseOut={e => {
                    if (product.link) e.currentTarget.style.borderColor = 'var(--c-border-2)';
                    else e.currentTarget.style.background = 'var(--c-blue)';
                  }}
                >
                  Book a demo <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
                >
                  Talk to our team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right: product logo + key stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="hidden lg:block"
            >
              <div
                className="rounded-2xl p-10 text-center"
                style={{ background: 'var(--c-surface-2)', border: '1px solid var(--c-border)' }}
              >
                {/* Logo */}
                <div
                  className={
                    product.logoTransparent
                      ? product.logoFrame === 'wide'
                        ? 'w-full max-w-xs h-20 flex items-center justify-center mx-auto mb-6'
                        : 'w-28 h-28 flex items-center justify-center mx-auto mb-6'
                      : product.logoFrame === 'wide'
                        ? 'w-full max-w-xs h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white'
                        : 'w-28 h-28 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white'
                  }
                  style={
                    product.logoTransparent
                      ? { padding: product.logoFrame === 'wide' ? '4px 0' : '8px' }
                      : {
                          border: '1px solid var(--c-border)',
                          padding: product.logoFrame === 'wide' ? '12px 16px' : '20px',
                        }
                  }
                >
                  <img
                    src={product.photo}
                    alt={`${product.name}`}
                    className="w-full h-full object-contain"
                    loading="eager"
                    decoding="async"
                  />
                </div>

                {/* Capability bullets */}
                <div className="text-left space-y-3">
                  {product.features.slice(0, 5).map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-blue)' }} />
                      <span className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{f}</span>
                    </div>
                  ))}
                  {product.features.length > 5 && (
                    <p className="font-body text-xs pl-7" style={{ color: 'var(--c-text-3)' }}>
                      +{product.features.length - 5} more capabilities
                    </p>
                  )}
                </div>

                {/* Pricing */}
                <div
                  className="mt-6 pt-5 text-center"
                  style={{ borderTop: '1px solid var(--c-border)' }}
                >
                  <p className="font-body text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--c-text-3)' }}>Pricing</p>
                  <p className="font-display font-bold" style={{ color: 'var(--c-navy)' }}>{product.pricing}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Key Capabilities ─────────────────────────────────────── */}
      {product.capabilities.length > 0 && (
        <section className="section-padding" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal className="mb-12">
              <p className="eyebrow">How it works</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 max-w-2xl"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                What {product.name} delivers
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {product.capabilities.map(({ icon, title, description }, i) => {
                const Icon = CAPABILITY_ICONS[icon] ?? CheckCircle;
                return (
                <Reveal key={title} delay={i * 0.06}>
                  <div
                    className="p-6 rounded-xl bg-white flex items-start gap-5"
                    style={{ border: '1px solid var(--c-border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--c-blue-light)' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: 'var(--c-blue)' }} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold mb-1.5" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                      <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                    </div>
                  </div>
                </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Full Feature List ────────────────────────────────────── */}
      {product.features.length > 0 && (
        <section className="section-padding" style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <Reveal>
                <p className="eyebrow">Features &amp; benefits</p>
                <h2
                  className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1 mb-4"
                  style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
                >
                  Built to help you do more
                </h2>
                <p className="font-body leading-relaxed mb-8" style={{ color: 'var(--c-text-2)' }}>
                  {product.name} brings powerful, thoughtfully designed capabilities together in one place,
                  so you can move faster and get more done every day.
                </p>
                <Link
                  to={`/book-demo?queue=${product.bookingQueue}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  Get a demo <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {product.features.map((f, i) => (
                  <Reveal key={i} delay={i * 0.04}>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-success)' }} />
                      <span className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{f}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Who It's For ─────────────────────────────────────────── */}
      {product.whoItFor.length > 0 && (
        <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal className="text-center mb-12">
              <p className="eyebrow">Built for</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] leading-[1.2] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Who uses {product.name}
              </h2>
            </Reveal>

            <div className={`grid grid-cols-1 gap-5 ${product.whoItFor.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
              {product.whoItFor.map(({ persona, description }, i) => (
                <Reveal key={persona} delay={i * 0.07}>
                  <div
                    className="p-6 rounded-xl bg-white h-full"
                    style={{ border: '1px solid var(--c-border)' }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: 'var(--c-navy-light)' }}
                    >
                      <Building2 className="w-4 h-4" style={{ color: 'var(--c-navy)' }} />
                    </div>
                    <h3 className="font-display font-semibold mb-2" style={{ color: 'var(--c-text-1)' }}>{persona}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Technical Specifications ─────────────────────────────── */}
      {product.specifications && (
        <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <div className="container-custom">
            <Reveal className="mb-10">
              <p className="eyebrow">Technical details</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Specifications
              </h2>
            </Reveal>

            <div
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid var(--c-border)' }}
            >
              {([
                { key: 'platform', label: 'Platform', Icon: Globe },
                { key: 'deployment', label: 'Deployment', Icon: Cloud },
                { key: 'users', label: 'Users', Icon: Users },
                { key: 'support', label: 'Support', Icon: Clock },
                { key: 'security', label: 'Security', Icon: Shield },
                { key: 'integration', label: 'Integrations', Icon: Settings },
              ] as const).map(({ key, label, Icon }, i) => (
                <Reveal key={key} delay={i * 0.04}>
                  <div
                    className="flex items-start gap-5 px-6 py-4"
                    style={{
                      borderBottom: i < 5 ? '1px solid var(--c-border)' : 'none',
                      background: i % 2 === 0 ? 'var(--c-surface)' : 'var(--c-surface-2)',
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'var(--c-blue-light)' }}
                    >
                      <Icon className="w-4 h-4" style={{ color: 'var(--c-blue)' }} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--c-text-1)' }}>{label}</p>
                      <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{product.specifications[key]}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      {product.faq.length > 0 && (
        <section
          className="section-padding"
          style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}
        >
          <div className="container-custom max-w-3xl mx-auto">
            <Reveal className="text-center mb-10">
              <p className="eyebrow">FAQ</p>
              <h2
                className="font-display font-semibold tracking-[-0.02em] mt-1"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
              >
                Frequently asked questions
              </h2>
            </Reveal>
            <FAQAccordion items={product.faq} />
          </div>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
            >
              Ready to get started with {product.name}?
            </h2>
            <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              {product.isOpenSource
                ? 'Clone the repository, deploy, and customize it for your business — production-ready from day one.'
                : 'Talk to our team about your requirements. We\'ll walk you through a live demo and scope a plan for your business.'}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              {product.link && (
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                  style={{ background: '#ffffff', color: 'var(--c-navy)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
                >
                  {product.isOpenSource ? 'View on GitHub' : hasFreeStart(product) ? `Try ${product.name}` : `Visit ${product.name}`}
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <Link
                to={`/book-demo?queue=${product.bookingQueue}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={product.link
                  ? { border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }
                  : { background: '#ffffff', color: 'var(--c-navy)' }}
                onMouseOver={e => {
                  if (product.link) { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; }
                  else e.currentTarget.style.background = 'var(--c-surface-2)';
                }}
                onMouseOut={e => {
                  if (product.link) { e.currentTarget.style.color = '#C8D4E3'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; }
                  else e.currentTarget.style.background = '#ffffff';
                }}
              >
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.25)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.25)'; }}
              >
                Talk to our team <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
