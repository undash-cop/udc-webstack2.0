import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, CheckCircle, BarChart3, Settings, Shield,
  Cpu, ChevronRight, Users, Globe, Clock, Zap, Sparkles,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import { formatCompanyLaunchDisplay, yearsSinceCompanyLaunch } from '../utils/companyDates';
import companyData from '../data/companyData.js';
import { Reveal } from '../components/ui/Reveal';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import HeroMockup from '../components/sections/HeroMockup';
import { aiProducts, launchedProducts } from '../data/products.js';

// ─── Helpers ─────────────────────────────────────────────────────────────────
type AllianceEntryLite = { name: string; url?: string; logo?: string; logoFrame?: 'square' | 'wide' };

function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

const metrics = {
  productsLaunched: launchedProducts.length,
  aiProducts: aiProducts.length,
  yearsInBusiness: yearsSinceCompanyLaunch(),
  leadershipTeam: companyData.members.length,
};

// ─── Subcomponents ────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="pt-28 pb-20 md:pb-28 bg-white"
      style={{ borderBottom: '1px solid var(--c-border)' }}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="eyebrow">
              Established · Engineering-First · Hoskote, Bangalore
            </p>
            <h1
              className="font-display font-bold leading-[1.15] tracking-[-0.02em] mb-5"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', color: 'var(--c-text-1)' }}
            >
              Proven Delivery.{' '}
              <span style={{ color: 'var(--c-blue)' }}>AI Built In.</span>
            </h1>
            <p
              className="font-body text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: 'var(--c-text-2)' }}
            >
              We deliver software, cloud, and automation you can count on. AI is built into many of our
              products — used in production to improve reliability, speed, and outcomes. Build with a
              partner that ships real systems.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
              >
                Work With Our Experts <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
              >
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
              >
                Explore Products
              </Link>
              <Link
                to="/ai"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                style={{ color: 'var(--c-blue)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--c-blue-hover)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--c-blue)'; }}
              >
                <Sparkles className="w-4 h-4" /> AI capabilities
              </Link>
            </div>

            {/* Quick stats strip */}
            <div className="flex flex-wrap gap-6">
              {[
                { value: `${metrics.productsLaunched}`, label: 'Products shipped' },
                { value: `${metrics.aiProducts}`, label: 'AI-powered products' },
                { value: `${metrics.yearsInBusiness}+`, label: 'Years in business' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display font-bold text-xl" style={{ color: 'var(--c-navy)' }}>{value}</p>
                  <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Dashboard mockup (visible on all breakpoints; capped width on small screens) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="min-w-0 flex justify-center lg:block lg:justify-start"
          >
            <div className="mt-10 w-full max-w-[min(100%,24rem)] sm:max-w-[26rem] mx-auto lg:mt-0 lg:max-w-none lg:mx-0">
              <HeroMockup />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const signals = [
    { Icon: CheckCircle, label: 'Production Proven' },
    { Icon: Shield, label: 'Security-First' },
    { Icon: Clock, label: 'On-time Delivery' },
    { Icon: Users, label: 'Trusted Partnerships' },
    { Icon: BarChart3, label: 'Proven Track Record' },
  ];
  return (
    <div
      className="py-8"
      style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}
    >
      <div className="container-custom">
        <p className="text-center font-body text-xs font-semibold uppercase tracking-[0.12em] mb-5" style={{ color: 'var(--c-text-3)' }}>
          Trusted by businesses across industries
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {signals.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="w-4 h-4" style={{ color: 'var(--c-blue)' }} />
              <span className="font-body text-sm font-medium" style={{ color: 'var(--c-text-2)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Partner rail + client pills — calm layout, single reveal (no stagger/layers). */
function PartnersClientsStrip() {
  const partners = (companyData.officialPartnerships ?? []) as AllianceEntryLite[];
  const clients = (companyData.notableClients ?? []) as AllianceEntryLite[];
  if (!partners.length && !clients.length) {
    return null;
  }

  const both = partners.length > 0 && clients.length > 0;

  return (
    <section
      className="py-12 md:py-14"
      style={{
        borderTop: '1px solid var(--c-border)',
        borderBottom: '1px solid var(--c-border)',
        background: 'var(--c-surface-2)',
      }}
    >
      <div className="container-custom max-w-5xl mx-auto px-4">
        <Reveal>
          <p
            className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-center mb-8 md:mb-10"
            style={{ color: 'var(--c-text-3)' }}
          >
            Alliances &amp; who we work with
          </p>
          <div
            className={
              both
                ? 'flex flex-col lg:flex-row lg:items-start lg:justify-center gap-8 lg:gap-0'
                : 'flex flex-col items-center text-center gap-6'
            }
          >
            {partners.length > 0 && (
              <div
                className={
                  both
                    ? 'flex-1 lg:pr-10 xl:pr-12 flex flex-col items-center lg:items-end lg:text-right min-w-0'
                    : 'flex flex-col items-center w-full max-w-xl'
                }
              >
                <span className="font-display font-semibold text-sm mb-4 block" style={{ color: 'var(--c-text-2)' }}>
                  Official partners
                </span>
                <div
                  className={
                    both
                      ? 'flex flex-wrap justify-center lg:justify-end items-center gap-x-8 gap-y-5'
                      : 'flex flex-wrap justify-center items-center gap-x-8 gap-y-5'
                  }
                >
                  {partners.map(p => (
                    <HomePartnerLogoMark key={p.name} entry={p} />
                  ))}
                </div>
              </div>
            )}

            {both ? (
              <>
                <div className="hidden lg:block w-px shrink-0 self-stretch min-h-[5rem] bg-[var(--c-border)]" aria-hidden />
                <div className="lg:hidden h-px w-full max-w-xs mx-auto bg-[var(--c-border)]" aria-hidden />
              </>
            ) : null}

            {clients.length > 0 && (
              <div
                className={
                  both
                    ? 'flex-1 lg:pl-10 xl:pl-12 flex flex-col items-center lg:items-start lg:text-left min-w-0'
                    : 'flex flex-col items-center w-full max-w-xl'
                }
              >
                <span className="font-display font-semibold text-sm mb-4 block" style={{ color: 'var(--c-text-2)' }}>
                  Serving teams including
                </span>
                <div
                  className={
                    both
                      ? 'flex flex-wrap justify-center lg:justify-start gap-2.5'
                      : 'flex flex-wrap justify-center gap-2.5'
                  }
                >
                  {clients.map(c => (
                    <HomeClientPill key={c.name} entry={c} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HomePartnerLogoMark({ entry }: { entry: AllianceEntryLite }) {
  const { name, url, logo, logoFrame = 'wide' } = entry;
  const mark = logo ? (
    logoFrame === 'square' ? (
      <span className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center">
        <img
          src={logo}
          alt=""
          className="max-h-full max-w-full object-contain object-center"
          loading="lazy"
          decoding="async"
        />
      </span>
    ) : (
      <img
        src={logo}
        alt=""
        className="h-10 sm:h-11 w-auto max-w-[min(11rem,44vw)] object-contain object-center"
        loading="lazy"
        decoding="async"
      />
    )
  ) : (
    <span className="font-body text-sm font-semibold" style={{ color: 'var(--c-text-1)' }}>
      {name}
    </span>
  );

  if (url) {
    return (
      <a
        href={url}
        target={isExternalUrl(url) ? '_blank' : undefined}
        rel={isExternalUrl(url) ? 'noopener noreferrer' : undefined}
        className="group inline-flex items-center justify-center px-2 py-1.5 opacity-[0.92] transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-cyan)] focus-visible:ring-offset-2"
        title={name}
      >
        {mark}
      </a>
    );
  }

  return <span className="inline-flex items-center">{mark}</span>;
}

function HomeClientPill({ entry }: { entry: AllianceEntryLite }) {
  const { name, url, logo, logoFrame = 'wide' } = entry;
  const inner = (
    <>
      {logo ? (
        <img
          src={logo}
          alt=""
          className={
            logoFrame === 'square'
              ? 'h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9'
              : 'h-6 w-6 shrink-0 rounded object-contain'
          }
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <span className="font-body text-sm font-medium">{name}</span>
    </>
  );

  const shell =
    'inline-flex items-center gap-2.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-2.5 max-w-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-cyan)] focus-visible:ring-offset-2';
  const shellStyle: React.CSSProperties = {
    color: 'var(--c-text-1)',
  };

  if (url) {
    return (
      <a
        href={url}
        target={isExternalUrl(url) ? '_blank' : undefined}
        rel={isExternalUrl(url) ? 'noopener noreferrer' : undefined}
        className={shell}
        style={shellStyle}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)';
        }}
      >
        {inner}
      </a>
    );
  }

  return (
    <span className={shell} style={shellStyle}>
      {inner}
    </span>
  );
}

function ServicesSection() {
  const iconMap = [BarChart3, Settings, Shield, Zap, Cpu, Globe];

  const services = companyData.features.map((f: { title: string; description: string }, i: number) => ({
    Icon: iconMap[i % iconMap.length] as React.ComponentType<{ className?: string; style?: React.CSSProperties }>,
    title: f.title,
    description: f.description,
  }));

  return (
    <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
      <div className="container-custom">
        <Reveal className="text-center mb-12">
          <p className="eyebrow">Our Services</p>
          <h2
            className="font-display font-semibold leading-[1.2] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
          >
            What We Build For You
          </h2>
          <p className="font-body max-w-2xl mx-auto mt-4 leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
            Proven, consistent execution. Engineering maturity and domain expertise. We act as a
            long-term technology partner — stable, reliable, built for the long run.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ Icon, title, description }: { Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>, title: string, description: string }, i: number) => (
            <Reveal key={title} delay={i * 0.05}>
              <div
                className="bg-white rounded-xl p-6 group transition-all duration-200 cursor-default h-full"
                style={{ border: '1px solid var(--c-border)' }}
                onMouseOver={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(26,111,232,0.08)';
                }}
                onMouseOut={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-5"
                  style={{ background: 'var(--c-blue-light)' }}
                >
                  <Icon className="w-5 h-5" style={{ color: 'var(--c-blue)' }} />
                </div>
                <h3
                  className="font-display font-semibold text-lg mb-2"
                  style={{ color: 'var(--c-text-1)' }}
                >
                  {title}
                </h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                  {description}
                </p>
                <div
                  className="mt-4 flex items-center gap-1 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ color: 'var(--c-blue)' }}
                >
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: metrics.productsLaunched, suffix: '', label: 'Products Launched', context: 'Across SaaS and open source' },
    { value: metrics.aiProducts, suffix: '', label: 'AI-Powered Products', context: 'AI built into the product' },
    { value: metrics.yearsInBusiness, suffix: '+', label: 'Years in Business', context: `${formatCompanyLaunchDisplay()} · Bangalore` },
    { value: metrics.leadershipTeam, suffix: '', label: 'Leadership Team', context: 'Engineering-first founders' },
  ];

  return (
    <section
      className="py-16 md:py-20"
      style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}
    >
      <div className="container-custom">
        <Reveal className="text-center mb-10">
          <p className="eyebrow">Business Snapshot</p>
          <h2
            className="font-display font-semibold leading-[1.2]"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
          >
            Numbers That Matter
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07}>
              <div
                className="text-center px-6 py-8"
                style={{
                  borderRight: i < stats.length - 1 ? '1px solid var(--c-border)' : 'none',
                }}
              >
                <div
                  className="font-display font-bold mb-2"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-navy)' }}
                >
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-body text-sm font-medium mb-1" style={{ color: 'var(--c-text-1)' }}>
                  {stat.label}
                </p>
                <p className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                  {stat.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const benefits = companyData.benefits.map((b: { title: string; description: string }) => b);

  const pillars = [
    { Icon: Settings, title: 'Engineering-first delivery', description: 'Technical depth and domain expertise. We ship with consistent execution, not hype.' },
    { Icon: Users, title: 'Long-term partnership', description: 'We act as a technology partner, not a one-off vendor. Relationships that last.' },
    { Icon: CheckCircle, title: 'Consistent execution', description: 'Code quality, on-time delivery, and support that stays with you. Proven track record.' },
    { Icon: Globe, title: 'Domain expertise', description: 'We understand software, cloud, and automation at depth. Solutions that fit and scale.' },
  ];

  return (
    <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <Reveal>
            <p className="eyebrow">Why Undash-cop</p>
            <h2
              className="font-display font-semibold leading-[1.2] tracking-[-0.02em] mt-1 mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}
            >
              Built for Startups &amp; Founders
            </h2>
            <p className="font-body leading-relaxed mb-6" style={{ color: 'var(--c-text-2)' }}>
              We deliver with consistent execution and engineering maturity. A long-term technology
              partner — not a one-off vendor. Domain expertise in software, cloud, and automation.
              Stability you can count on.
            </p>
            <ul className="space-y-3 mb-8">
              {benefits.map((b: { description: string }, i: number) => (
                <li key={i} className="flex items-start gap-3 font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-success)' }} />
                  {b.description}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
              >
                Talk to us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}
              >
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right: Numbered benefits */}
          <div className="space-y-4">
            {pillars.map(({ Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div
                  className="flex gap-4 items-start p-5 rounded-xl"
                  style={{ border: '1px solid var(--c-border)', background: 'var(--c-surface-2)' }}
                >
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: 'var(--c-blue-light)' }}
                  >
                    <Icon className="w-4 h-4" style={{ color: 'var(--c-blue)' }} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm mb-1" style={{ color: 'var(--c-text-1)' }}>
                      {title}
                    </h4>
                    <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                      {description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-16 md:py-20" style={{ background: 'var(--c-navy)' }}>
      <div className="container-custom text-center">
        <Reveal>
          <h2
            className="font-display font-bold leading-[1.2] text-white mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
          >
            Ready to Build With Undash-cop?
          </h2>
          <p className="font-body text-lg mb-8 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
            Proven delivery. AI built into our products — used in production for reliability,
            speed, and outcomes. Work with our experts — established and reliable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors duration-150"
              style={{ background: '#ffffff', color: 'var(--c-navy)' }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
            >
              Work With Our Experts <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/book-demo"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors duration-150"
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
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
const Home = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Undash-cop",
    "description": "Undash-cop delivers proven results. AI is a core capability across our products—used in production to improve reliability, speed, and outcomes. Established. Reliable.",
    "url": "https://undash-cop.com",
    "logo": "https://undash-cop.com/logo.png",
  };

  return (
    <div>
      <SEOHead
        title="Undash-cop - Proven Delivery. AI Built In."
        description="Undash-cop delivers proven results. AI is built into our products to improve reliability, speed, and outcomes. Established. Reliable."
        keywords="software, cloud, automation, AI, startups, founders, proven delivery, engineering, SaaS, production AI"
        canonicalUrl={siteCanonical('/')}
        structuredData={structuredData}
      />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <StatsSection />
      <WhyUsSection />
      <CTASection />
      <PartnersClientsStrip />
    </div>
  );
};

export default Home;
