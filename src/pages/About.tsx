import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Lightbulb,
  Users,
  Trophy,
  Globe,
  MapPin,
  Mail,
  ExternalLink,
  Sparkles,
  Building2,
  Handshake,
} from 'lucide-react';
import companyData from '../data/companyData';
import { Reveal } from '../components/ui/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import { formatCompanyLaunchDisplay } from '../utils/companyDates';
import { AllianceAboutListItem } from '../components/AllianceBranding';

const LinkedinIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const About = () => {
  const products = companyData.products ?? [];
  const members = companyData.members ?? [];

  const team = members.map((m: { name: string; title: string; photo: string; about: string; linkedin: string }) => ({
    name: m.name,
    position: m.title,
    image: m.photo || '/api/placeholder/300/300',
    bio: m.about,
    linkedin: m.linkedin,
  }));

  const values = [
    { Icon: Lightbulb, title: 'Engineering maturity', description: 'Technical depth and domain expertise. We ship with consistent execution, not hype.' },
    { Icon: Users, title: 'Long-term partnership', description: 'We act as a technology partner, not a one-off vendor. Relationships that last.' },
    { Icon: Trophy, title: 'Consistent execution', description: 'Code quality, on-time delivery, and support that stays with you. Proven track record.' },
    { Icon: Globe, title: 'Domain expertise', description: 'We understand software, cloud, and automation at depth. Solutions that fit and scale.' },
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Company launch',
      description:
        'Undash-cop launched on July 4, 2020 in Karnataka (Hoskote area), focused on practical software and automation for startups. Early analytics and operations work for initial clients shaped our delivery standards.',
    },
    { year: '2021', title: 'From projects to products', description: 'Turned recurring client needs into reusable products, with EUP Dashboard and Serviso becoming core offerings.' },
    { year: '2022', title: 'Domain depth and scale', description: 'Expanded into finance and IT operations with products like Futuro Expenses and YRB Services.' },
    { year: '2023', title: 'AI added to real workflows', description: 'Brought AI into production use-cases where it improved outcomes, including hiring workflows through RecruitAI.' },
    { year: '2024', title: 'Broader portfolio', description: 'Continued expanding the product mix while improving reliability and delivery operations.' },
    { year: '2025', title: 'Specialized product phase', description: 'Introduced focused products such as Aurum Signal, Game Of Coders, and Metrics Billing Platform.' },
    { year: '2026', title: 'Mature platform era', description: 'Evolved into a more integrated portfolio across software, AI, analytics, and reliability.' },
  ];

  const sectionBorder: React.CSSProperties = { borderBottom: '1px solid var(--c-border)' };
  const hq = companyData.address.headQuarters;
  const devOffice = companyData.address.devOffice;
  const mapUrl = companyData.address.mapLink;

  const heroStats = [
    { value: `${products.length}+`, label: 'Products in portfolio' },
    { value: String(team.length), label: 'Leadership' },
    { value: formatCompanyLaunchDisplay(), label: 'Launched' },
    { value: '2', label: 'Office locations' },
  ];

  const officialPartnerships = companyData.officialPartnerships ?? [];
  const notableClients = companyData.notableClients ?? [];
  const allianceTwoColumn = officialPartnerships.length > 0 && notableClients.length > 0;

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="About Undash-cop"
        description="Long-term technology partner for software, cloud, and AI. Official partners with NxtGen Partnerships and Anthropic Claude Networks. Serving teams including Fruition V Technologies and Hiring Journey LLC."
        keywords="Undash-cop, about, NxtGen Partnerships, Anthropic Claude Networks, Fruition V Technologies, Hiring Journey LLC, software company, Bangalore"
        canonicalUrl={siteCanonical('/about')}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 55% 50% at 20% 0%, rgba(0,194,255,0.09) 0%, transparent 55%),
            radial-gradient(ellipse 40% 45% at 85% 40%, rgba(26,111,232,0.06) 0%, transparent 55%),
            var(--c-bg)`,
          paddingTop: '5.5rem',
          paddingBottom: '4.5rem',
          ...sectionBorder,
        }}
      >
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel className="mb-5 inline-flex"><Building2 className="w-3 h-3" />About us</SectionLabel>
              <h1
                className="font-display font-extrabold tracking-tight mb-5 mt-2"
                style={{ fontSize: 'clamp(2.35rem, 6vw, 3.75rem)', lineHeight: 1.1, color: 'var(--c-text-1)' }}
              >
                Long-term partner for{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--c-blue) 0%, var(--c-cyan) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  serious delivery
                </span>
              </h1>
              <p className="font-body text-lg leading-relaxed max-w-2xl mx-auto mb-8" style={{ color: 'var(--c-text-2)' }}>
                Undash-cop combines engineering maturity with domain depth. We build software, cloud, and automation you can run in production — with AI
                where it earns its place. Based in Karnataka, trusted by teams who value reliability over hype.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-12">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                  style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
                >
                  Get in Touch <ArrowRight className="w-4 h-4" />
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
                  style={{ color: 'var(--c-blue)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--c-blue-hover)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--c-blue)'; }}
                >
                  Explore products
                </Link>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors duration-150"
                  style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-2)' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-1)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; }}
                >
                  We&apos;re hiring
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8" style={{ borderTop: '1px solid var(--c-border)' }}>
                {heroStats.map(({ value, label }) => (
                  <div key={label} className="text-center md:text-left">
                    <p className="font-display font-bold text-2xl md:text-3xl tabular-nums" style={{ color: 'var(--c-navy)' }}>{value}</p>
                    <p className="font-body text-xs mt-1" style={{ color: 'var(--c-text-3)' }}>{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-white" style={sectionBorder}>
        <div className="container-custom">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <SectionLabel className="mb-4 inline-flex"><Sparkles className="w-3 h-3" />Mission</SectionLabel>
                <h2
                  className="font-display font-bold tracking-[-0.02em] leading-[1.15] mb-4"
                  style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', color: 'var(--c-text-1)' }}
                >
                  Proven execution, partner mindset
                </h2>
                <p className="font-body leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                  Startups and growing businesses need a team that stays after launch. Our mission is to be that partner — shipping with discipline, owning outcomes, and
                  growing with you.
                </p>
              </div>
              <div
                className="lg:col-span-7 relative rounded-2xl p-8 md:p-10"
                style={{
                  background: 'linear-gradient(145deg, var(--c-navy) 0%, #1a2f45 100%)',
                  boxShadow: '0 24px 60px -24px rgba(15, 23, 42, 0.35)',
                }}
              >
                <span className="font-display text-6xl md:text-7xl leading-none opacity-20 select-none absolute top-6 left-6 md:left-8" style={{ color: 'rgba(255,255,255,0.35)' }}>&ldquo;</span>
                <blockquote className="relative z-[1] font-display font-semibold leading-relaxed text-white text-lg md:text-xl pl-4 md:pl-6 pt-6">
                  To deliver with proven, consistent execution. We combine engineering maturity and domain expertise so startups and growing businesses have a technology
                  partner they can rely on over the long term — not a vendor, a partner.
                </blockquote>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)', ...sectionBorder }}>
        <div className="container-custom">
          <Reveal className="text-center mb-12 md:mb-14">
            <SectionLabel className="mb-4 inline-flex">Values</SectionLabel>
            <h2 className="font-display font-bold tracking-[-0.02em] mt-1 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}>
              How we work
            </h2>
            <p className="font-body max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              Stability, depth, and long-term partnership — these principles show up in every engagement.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 md:p-7 rounded-2xl bg-white h-full"
                  style={{ border: '1px solid var(--c-border)', boxShadow: '0 1px 0 rgba(15, 23, 42, 0.04)' }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: 'var(--c-navy-light)' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: 'var(--c-navy)' }} />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                  <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{description}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Alliances: after Values — proof of partnerships & client work before timeline */}
      {(officialPartnerships.length > 0 || notableClients.length > 0) && (
        <section
          className="section-padding"
          style={{
            borderBottom: '1px solid var(--c-border)',
            background: 'var(--c-bg)',
          }}
        >
          <div className="container-custom">
            <Reveal className="text-center mb-10 md:mb-12">
              <SectionLabel className="mb-4 inline-flex"><Handshake className="w-3 h-3" />Alliance</SectionLabel>
              <h2 className="font-display font-bold tracking-[-0.02em] mt-1 mb-3" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', color: 'var(--c-text-1)' }}>
                Partnerships &amp; clients
              </h2>
              <p className="font-body max-w-2xl mx-auto text-[15px] md:text-base leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                Programs we belong to, and teams we ship for — each with a short description.
              </p>
            </Reveal>

            <div className="max-w-6xl mx-auto">
              <div
                className={
                  allianceTwoColumn
                    ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:items-stretch gap-y-10 gap-x-0 lg:gap-y-0'
                    : 'max-w-2xl mx-auto'
                }
              >
                {officialPartnerships.length > 0 && (
                  <Reveal
                    delay={0.05}
                    className={
                      allianceTwoColumn
                        ? 'min-w-0 lg:pr-10 xl:pr-12 pb-10 lg:pb-0 border-b lg:border-b-0 border-[var(--c-border)]'
                        : 'min-w-0'
                    }
                  >
                    <header className="mb-6 min-h-[3.25rem] flex flex-col justify-end">
                      <p className="font-display font-semibold text-[15px] tracking-tight mb-1" style={{ color: 'var(--c-text-1)' }}>
                        Official partners
                      </p>
                      <p className="font-body text-xs leading-snug max-w-md" style={{ color: 'var(--c-text-3)' }}>
                        Published alliance and technology partner relationships.
                      </p>
                    </header>
                    <ul className="list-none m-0 p-0 divide-y divide-[var(--c-border)]">
                      {officialPartnerships.map(p => (
                        <AllianceAboutListItem
                          key={p.name}
                          name={p.name}
                          url={p.url}
                          logo={p.logo}
                          logoFrame={p.logoFrame}
                          blurb={p.blurb}
                        />
                      ))}
                    </ul>
                  </Reveal>
                )}

                {allianceTwoColumn ? (
                  <div
                    className="hidden lg:block w-px shrink-0 self-stretch bg-[var(--c-border)]"
                    aria-hidden
                  />
                ) : null}

                {notableClients.length > 0 && (
                  <Reveal delay={0.08} className={allianceTwoColumn ? 'min-w-0 lg:pl-10 xl:pl-12 pt-10 lg:pt-0' : 'min-w-0'}>
                    <header className="mb-6 min-h-[3.25rem] flex flex-col justify-end">
                      <p className="font-display font-semibold text-[15px] tracking-tight mb-1" style={{ color: 'var(--c-text-1)' }}>
                        Client &amp; partner organizations
                      </p>
                      <p className="font-body text-xs leading-snug max-w-md" style={{ color: 'var(--c-text-3)' }}>
                        Representative engagements — not a complete client list.
                      </p>
                    </header>
                    <ul className="list-none m-0 p-0 divide-y divide-[var(--c-border)]">
                      {notableClients.map(c => (
                        <AllianceAboutListItem
                          key={c.name}
                          name={c.name}
                          url={c.url}
                          logo={c.logo}
                          logoFrame={c.logoFrame}
                          blurb={c.blurb}
                        />
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Timeline */}
      <section className="section-padding bg-white" style={sectionBorder}>
        <div className="container-custom">
          <Reveal className="text-center mb-12 md:mb-14">
            <SectionLabel className="mb-4 inline-flex">Journey</SectionLabel>
            <h2 className="font-display font-bold tracking-[-0.02em] mt-1 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}>
              From first commits to full portfolio
            </h2>
            <p className="font-body max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              A track record of execution — maturing the business and the product suite year over year.
            </p>
          </Reveal>

          <div className="relative max-w-4xl mx-auto">
            <div
              className="absolute left-[15px] md:left-1/2 top-2 bottom-2 w-px md:-translate-x-1/2"
              style={{ background: 'linear-gradient(180deg, var(--c-cyan) 0%, var(--c-border) 100%)' }}
            />
            <div className="space-y-5 md:space-y-6">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.03}>
                  <div className={`relative flex flex-col md:flex-row gap-0 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`pl-10 md:pl-0 md:w-[42%] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="p-5 md:p-6 rounded-2xl bg-white text-left"
                        style={{
                          border: '1px solid var(--c-border)',
                          boxShadow: '0 4px 24px rgba(15, 23, 42, 0.06)',
                        }}
                      >
                        <span className="font-mono text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--c-cyan)' }}>{m.year}</span>
                        <h3 className="font-display font-semibold text-lg mt-2 mb-2" style={{ color: 'var(--c-text-1)' }}>{m.title}</h3>
                        <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{m.description}</p>
                      </motion.div>
                    </div>
                    <div className="hidden md:flex items-start justify-center flex-shrink-0 w-[16%] pt-6">
                      <div
                        className="w-3.5 h-3.5 rounded-full flex-shrink-0 ring-4 ring-white"
                        style={{ background: 'var(--c-blue)', boxShadow: '0 0 0 2px var(--c-blue)' }}
                      />
                    </div>
                    <div className="absolute left-[9px] top-6 w-3 h-3 rounded-full md:hidden ring-4 ring-white" style={{ background: 'var(--c-blue)' }} />
                    <div className="hidden md:block md:w-[42%]" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)', ...sectionBorder }}>
        <div className="container-custom">
          <Reveal className="text-center mb-10 md:mb-12">
            <SectionLabel className="mb-4 inline-flex"><MapPin className="w-3 h-3" />Locations</SectionLabel>
            <h2 className="font-display font-bold tracking-[-0.02em] mt-1 mb-3" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}>
              Where we operate
            </h2>
            <p className="font-body max-w-xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              Headquarters near Hoskote and a dev centre in Bengaluru — both in Karnataka, India.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal delay={0}>
              <div className="h-full p-6 md:p-8 rounded-2xl bg-white" style={{ border: '1px solid var(--c-border)' }}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--c-navy-light)' }}>
                    <Building2 className="w-5 h-5" style={{ color: 'var(--c-navy)' }} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold" style={{ color: 'var(--c-text-1)' }}>Headquarters</h3>
                    <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>Hoskote, Karnataka</p>
                  </div>
                </div>
                <p className="font-body text-sm leading-relaxed mb-5" style={{ color: 'var(--c-text-2)' }}>{hq}</p>
                {mapUrl && (
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm font-semibold transition-colors"
                    style={{ color: 'var(--c-blue)' }}
                    onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--c-blue-hover)'; }}
                    onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--c-blue)'; }}
                  >
                    Open in Google Maps <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="h-full p-6 md:p-8 rounded-2xl bg-white" style={{ border: '1px solid var(--c-border)' }}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--c-cyan-dim)' }}>
                    <MapPin className="w-5 h-5" style={{ color: 'var(--c-cyan)' }} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold" style={{ color: 'var(--c-text-1)' }}>Development centre</h3>
                    <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>VR Bengaluru, Whitefield</p>
                  </div>
                </div>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{devOffice}</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
              <a
                href={`mailto:${companyData.address.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-body text-sm font-medium transition-colors"
                style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; }}
              >
                <Mail className="w-4 h-4" style={{ color: 'var(--c-blue)' }} />
                {companyData.address.email}
              </a>
              <a
                href={`tel:${companyData.address.phoneno.replace(/\s/g, '')}`}
                className="font-body text-sm font-medium"
                style={{ color: 'var(--c-text-2)' }}
              >
                {companyData.address.phoneno}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="section-padding bg-white" style={sectionBorder}>
        <div className="container-custom">
          <Reveal className="text-center mb-12 md:mb-14">
            <SectionLabel className="mb-4 inline-flex">Leadership</SectionLabel>
            <h2 className="font-display font-bold tracking-[-0.02em] mt-1 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}>
              People behind the products
            </h2>
            <p className="font-body max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              Experienced founders and operators — engineering, finance, and product — aligned on shipping value in production.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {team.map((member: { name: string; position: string; image: string; bio: string; linkedin: string }, i: number) => (
              <Reveal key={member.name} delay={i * 0.05}>
                <div
                  className="group text-center rounded-2xl overflow-hidden transition-all duration-300 h-full flex flex-col"
                  style={{
                    background: 'var(--c-surface-2)',
                    border: '1px solid var(--c-border)',
                    boxShadow: '0 1px 0 rgba(15, 23, 42, 0.04)',
                  }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px -16px rgba(15, 23, 42, 0.12)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0, 194, 255, 0.25)'; }}
                  onMouseOut={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 0 rgba(15, 23, 42, 0.04)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; }}
                >
                  <div className="relative aspect-square overflow-hidden" style={{ background: 'var(--c-muted)' }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      style={{ filter: 'grayscale(25%)' }}
                      onMouseOver={e => { (e.currentTarget as HTMLElement).style.filter = 'grayscale(0%)'; }}
                      onMouseOut={e => { (e.currentTarget as HTMLElement).style.filter = 'grayscale(25%)'; }}
                      onError={e => {
                        const target = e.currentTarget;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent && !parent.querySelector('.initials-avatar')) {
                          const div = document.createElement('div');
                          div.className = 'initials-avatar absolute inset-0 w-full h-full flex items-center justify-center font-display font-bold text-3xl';
                          div.style.cssText = `background: var(--c-navy-light); color: var(--c-navy);`;
                          div.textContent = member.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2);
                          parent.appendChild(div);
                        }
                      }}
                      loading="lazy"
                    />
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-3 right-3 w-9 h-9 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105"
                        style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <LinkedinIcon />
                      </a>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-grow text-left">
                    <p className="font-display font-semibold" style={{ color: 'var(--c-text-1)' }}>{member.name}</p>
                    <p className="font-body text-xs font-medium mt-1" style={{ color: 'var(--c-blue)' }}>{member.position}</p>
                    <p className="font-body text-xs mt-3 leading-relaxed line-clamp-3 flex-grow" style={{ color: 'var(--c-text-2)' }}>{member.bio}</p>
                  </div>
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
              Looking for a long-term technology partner?
            </h2>
            <p className="font-body text-lg mb-10 max-w-xl mx-auto" style={{ color: '#8EA3B8' }}>
              We deliver with consistent execution and engineering maturity. Get in touch to discuss how we can work together.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ background: '#ffffff', color: 'var(--c-navy)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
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
                to="/careers"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-display font-semibold text-base transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#C8D4E3' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = '#ffffff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = '#C8D4E3'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'; }}
              >
                Join our team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default About;
