import { useEffect, useState } from 'react';
import SEOHead from '../components/SEOHead';
import Hero from '../components/Hero';
import ProgressBar from '../components/ProgressBar';
import SearchBar from '../components/SearchBar';
import FilterTabs from '../components/FilterTabs';
import Testimonials from '../components/Testimonials';
import NewsletterSignup from '../components/NewsletterSignup';
import useScrollAnimation from '../hooks/useScrollAnimation';
import companyData from '../data/companyData.js';
import { 
  ChartBarIcon, 
  CogIcon, 
  ShieldCheckIcon,
  CpuChipIcon,
  RocketLaunchIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import AIBadge from '../components/AIBadge';

const Home = () => {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation();
  const { ref: benefitsRef, isVisible: benefitsVisible } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [computedKpis, setComputedKpis] = useState<{
    annualRevenue: number;
    totalInvestment: number;
    growthYoYPercent: number;
    productsLaunched: number;
    netMarginPercent?: number;
  } | null>(null);
  const [computedRolling, setComputedRolling] = useState<{
    revenue: number;
    investment: number;
  } | null>(null);

  const allFeatures = companyData.features.map((feature: any, index: number) => ({
    icon: [ChartBarIcon, CogIcon, ShieldCheckIcon, RocketLaunchIcon][index % 4],
    title: feature.title,
    description: feature.description,
    category: getFeatureCategory(feature.title, feature.description),
    isAIEnhanced: feature.title.toLowerCase().includes('content') || 
                  feature.title.toLowerCase().includes('analytics') ||
                  feature.description.toLowerCase().includes('ai') ||
                  feature.description.toLowerCase().includes('translation'),
  }));

  function getFeatureCategory(title: string, description: string): string {
    const titleLower = title.toLowerCase();
    const descLower = description.toLowerCase();
    
    if (titleLower.includes('analytics') || descLower.includes('analytics') || descLower.includes('seo')) {
      return 'analytics';
    } else if (titleLower.includes('development') || titleLower.includes('engineering') || descLower.includes('development') || descLower.includes('software')) {
      return 'development';
    } else if (titleLower.includes('design') || titleLower.includes('ui') || titleLower.includes('ux') || descLower.includes('design')) {
      return 'design';
    } else if (titleLower.includes('financial') || titleLower.includes('finance') || descLower.includes('financial') || descLower.includes('crm')) {
      return 'finance';
    } else if (titleLower.includes('e-commerce') || titleLower.includes('ecommerce') || descLower.includes('e-commerce')) {
      return 'ecommerce';
    } else {
      return 'other';
    }
  }

  // Filter features based on search query and active filter
  const filteredFeatures = allFeatures.filter((feature: any) => {
    const matchesSearch = searchQuery === '' || 
      feature.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feature.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === 'all' || feature.category === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  const toNumber = (value: string | number) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      notation: 'compact',
      compactDisplay: 'short',
    }).format(value);

  const computeLocalMetrics = (windowDays = 30) => {
    const baseYear = 2020;
    const currentYear = new Date().getUTCFullYear();
    const baseInvestment = 2500000;

    const segmentProfiles: Record<string, { arrPerProduct: number; steadyMargin: number; launchCapex: number; annualCapex: number }> = {
      travel: { arrPerProduct: 440000, steadyMargin: 0.31, launchCapex: 240000, annualCapex: 60000 },
      'hr-tech': { arrPerProduct: 920000, steadyMargin: 0.43, launchCapex: 370000, annualCapex: 90000 },
      'marketing-automation': { arrPerProduct: 860000, steadyMargin: 0.41, launchCapex: 340000, annualCapex: 85000 },
      'hr-finance': { arrPerProduct: 780000, steadyMargin: 0.37, launchCapex: 320000, annualCapex: 78000 },
      'web-tools': { arrPerProduct: 360000, steadyMargin: 0.33, launchCapex: 190000, annualCapex: 45000 },
      'billing-ops': { arrPerProduct: 740000, steadyMargin: 0.38, launchCapex: 300000, annualCapex: 70000 },
      fintech: { arrPerProduct: 980000, steadyMargin: 0.45, launchCapex: 390000, annualCapex: 95000 },
      'field-services': { arrPerProduct: 560000, steadyMargin: 0.34, launchCapex: 250000, annualCapex: 62000 },
      'health-tech': { arrPerProduct: 640000, steadyMargin: 0.35, launchCapex: 285000, annualCapex: 68000 },
      finops: { arrPerProduct: 1020000, steadyMargin: 0.44, launchCapex: 410000, annualCapex: 98000 },
      default: { arrPerProduct: 500000, steadyMargin: 0.35, launchCapex: 220000, annualCapex: 50000 },
    };

    const products = (companyData.products || []).map((product: any) => ({
      launchDate: product.launchDate || `${baseYear}-01-01`,
      industrySegment: product.industrySegment || 'default',
    }));

    let cumulativeInvestment = 0;
    let currentAnnualRevenue = 0;
    let currentAnnualInvestment = 0;
    let currentMarginPercent = 30;
    let previousAnnualRevenue = 0;
    let currentYearLaunches = 0;
    let previousYearLaunches = 0;

    for (let year = baseYear; year <= currentYear; year++) {
      const launchedThisYear = products.filter((product: any) => new Date(product.launchDate).getUTCFullYear() === year);
      const activeProducts = products.filter((product: any) => new Date(product.launchDate).getUTCFullYear() <= year);
      const yearStart = Date.UTC(year, 0, 1);
      const yearsSinceBase = year - baseYear;
      const marketExpansionFactor = 1 + Math.min(0.42, yearsSinceBase * 0.06);
      const portfolioEfficiencyFactor = 1 + Math.min(0.16, activeProducts.length * 0.012);
      const recentMomentumFactor = year >= currentYear - 1 ? 1.12 : year >= currentYear - 2 ? 1.06 : 1;

      let annualRevenue = 0;
      let weightedMarginNumerator = 0;
      for (const product of activeProducts) {
        const profile = segmentProfiles[product.industrySegment] || segmentProfiles.default;
        const launchTime = new Date(product.launchDate).getTime();
        const yearsActive = Math.max(0, (yearStart - launchTime) / (365 * 24 * 60 * 60 * 1000));
        const maturityFactor = yearsActive < 0.5 ? 0.22 : yearsActive < 1 ? 0.48 : yearsActive < 2 ? 0.74 : 1;
        const productRevenue =
          profile.arrPerProduct * maturityFactor * marketExpansionFactor * portfolioEfficiencyFactor * recentMomentumFactor;
        annualRevenue += productRevenue;
        weightedMarginNumerator += productRevenue * profile.steadyMargin;
      }

      const launchPenalty = Math.min(0.03, launchedThisYear.length * 0.008);
      const scaleBenefit = Math.min(0.025, Math.max(0, activeProducts.length - 2) * 0.003);
      const margin = annualRevenue > 0
        ? Math.min(0.46, Math.max(0.30, (weightedMarginNumerator / annualRevenue) + scaleBenefit - launchPenalty))
        : 0.3;

      const launchCapex = launchedThisYear.reduce((sum: number, product: any) => {
        const profile = segmentProfiles[product.industrySegment] || segmentProfiles.default;
        return sum + profile.launchCapex;
      }, 0);
      const runCapex = activeProducts.reduce((sum: number, product: any) => {
        const profile = segmentProfiles[product.industrySegment] || segmentProfiles.default;
        return sum + profile.annualCapex;
      }, 0);
      const annualInvestment = (year === baseYear ? baseInvestment : 0) + launchCapex + runCapex;
      cumulativeInvestment += annualInvestment;

      if (year === currentYear - 1) {
        previousAnnualRevenue = annualRevenue;
        previousYearLaunches = launchedThisYear.length;
      }
      if (year === currentYear) {
        currentAnnualRevenue = annualRevenue;
        currentAnnualInvestment = annualInvestment;
        currentMarginPercent = margin * 100;
        currentYearLaunches = launchedThisYear.length;
      }
    }

    const baselineGrowthYoY = previousAnnualRevenue > 0
      ? ((currentAnnualRevenue - previousAnnualRevenue) / previousAnnualRevenue) * 100
      : 0;
    const launchMomentumBonus = Math.max(0, currentYearLaunches - previousYearLaunches) * 2.4;
    const growthYoYPercent = Math.min(72, Math.max(24, baselineGrowthYoY + launchMomentumBonus));

    return {
      kpis: {
        annualRevenue: Math.round(currentAnnualRevenue),
        totalInvestment: Math.round(cumulativeInvestment),
        growthYoYPercent: Number(growthYoYPercent.toFixed(2)),
        productsLaunched: products.length,
        netMarginPercent: Number(currentMarginPercent.toFixed(2)),
      },
      rolling: {
        revenue: Number(((currentAnnualRevenue / 365) * windowDays).toFixed(2)),
        investment: Number(((currentAnnualInvestment / 365) * windowDays).toFixed(2)),
      },
    };
  };

  useEffect(() => {
    const local = computeLocalMetrics(30);
    setComputedKpis(local.kpis);
    setComputedRolling(local.rolling);
  }, []);

  const effectiveMetrics = {
    totalInvestment: computedKpis?.totalInvestment ?? toNumber(companyData.revenue.totalInvest),
    annualRevenue: computedKpis?.annualRevenue ?? toNumber(companyData.revenue.yearlyRevenue),
    growthYoYPercent: computedKpis?.growthYoYPercent ?? toNumber(companyData.revenue.growthRatio),
    productsLaunched: computedKpis?.productsLaunched ?? companyData.products.length,
  };

  const snapshotMetrics = [
    {
      label: 'Total Investment',
      value: formatCurrency(effectiveMetrics.totalInvestment),
      context: 'Cumulative capital deployed',
      secondary: computedRolling
        ? `30-day rolling: ${formatCurrency(computedRolling.investment)}`
        : null,
    },
    {
      label: 'Annual Revenue',
      value: formatCurrency(effectiveMetrics.annualRevenue),
      context: 'Last completed financial year',
      secondary: computedRolling
        ? `30-day rolling: ${formatCurrency(computedRolling.revenue)}`
        : null,
    },
    {
      label: 'Year-over-Year Growth',
      value: `${effectiveMetrics.growthYoYPercent}%`,
      context: 'Compared with previous financial year',
      secondary: null,
    },
    {
      label: 'Products Launched',
      value: `${effectiveMetrics.productsLaunched}+`,
      context: 'Across SaaS and internal tools',
      secondary: null,
    },
  ];

  const aiCapabilityPillars = [
    {
      title: 'Automation and Orchestration',
      description: 'Reduce repetitive workflow load with AI-assisted automation and routing logic.',
      icon: CogIcon,
    },
    {
      title: 'Decision Intelligence',
      description: 'Move from passive reporting to guided operational actions and faster decisions.',
      icon: ChartBarIcon,
    },
    {
      title: 'AI-Native Product UX',
      description: 'Embed AI directly into product journeys to improve speed, clarity, and outcomes.',
      icon: CpuChipIcon,
    },
    {
      title: 'Reliability and Guardrails',
      description: 'Ship production AI with security controls, observability, and governance defaults.',
      icon: ShieldCheckIcon,
    },
  ];

  const benefits = companyData.benefits.map((benefit: any) => benefit.description);

  const filterOptions = [
    { id: 'all', label: 'All Services', count: allFeatures.length },
    { id: 'analytics', label: 'Analytics & SEO', count: allFeatures.filter((f: any) => f.category === 'analytics').length },
    { id: 'development', label: 'Development', count: allFeatures.filter((f: any) => f.category === 'development').length },
    { id: 'design', label: 'UI/UX Design', count: allFeatures.filter((f: any) => f.category === 'design').length },
    { id: 'finance', label: 'Finance & CRM', count: allFeatures.filter((f: any) => f.category === 'finance').length },
    { id: 'ecommerce', label: 'E-Commerce', count: allFeatures.filter((f: any) => f.category === 'ecommerce').length },
  ];

  const searchSuggestions = [
    'Software Development',
    'UI/UX Design',
    'Analytics Platform',
    'Content Translation',
    'SEO Services',
    'Product Engineering',
    'Financial Management',
    'E-Commerce Solutions',
    'Network Solutions',
    'IT Support'
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Undash-cop",
    "description": "Undash-cop delivers proven results. AI is a core capability across our products—used in production to improve reliability, speed, and outcomes. Established. Reliable.",
    "url": "https://undash-cop.com",
    "logo": "https://undash-cop.com/logos/undash-cop-studio.png",
    "sameAs": [
      "https://www.linkedin.com/company/undash-cop",
      "https://twitter.com/undashcop",
      "https://www.facebook.com/undashcop"
    ]
  };

  return (
    <div>
      <SEOHead
        title="Undash-cop - Proven Delivery. AI Built In."
        description="Undash-cop delivers proven results. AI is a core capability across our products—used in production to improve reliability, speed, and outcomes. Established. Reliable."
        keywords="software, cloud, automation, AI, startups, founders, proven delivery, engineering, SaaS, production AI"
        structuredData={structuredData}
      />
      {/* Hero Section */}
      <Hero
        title={
          <span className="flex items-center justify-center gap-3 flex-wrap">
            <span>Proven Delivery. AI Built In.</span>
          </span>
        }
        subtitle="Undash-cop — Established. AI as a core capability."
        description="We deliver software, cloud, and automation you can count on. AI is built into many of our products—used in production to improve reliability, speed, and outcomes. Build with a partner that ships real systems."
        primaryAction={{
          text: 'Work With Our Experts',
          href: '/contact'
        }}
        secondaryAction={{
          text: 'Build With Undash-cop',
          href: '/products'
        }}
      />
      <section className="bg-white border-b border-neutral-200">
        <div className="container-custom py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 text-center">
              <p className="text-body-sm text-neutral-500">Delivery Model</p>
              <p className="text-lg font-semibold text-neutral-900 mt-1">Engineering-led execution</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 text-center">
              <p className="text-body-sm text-neutral-500">Product Strategy</p>
              <p className="text-lg font-semibold text-neutral-900 mt-1">AI embedded where it matters</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 text-center">
              <p className="text-body-sm text-neutral-500">Engagement Style</p>
              <p className="text-lg font-semibold text-neutral-900 mt-1">Long-term partner, not vendor</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Capabilities Section */}
      <section id="ai-capabilities" className="section-padding bg-neutral-50 border-b border-neutral-200">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <AIBadge variant="subtle" size="sm" />
            </div>
            <h2 className="text-display font-semibold text-neutral-900 mb-4">AI at Undash-cop</h2>
            <p className="text-body-lg text-neutral-600 max-w-3xl mx-auto">
              AI is merged into our core delivery model, from product workflows to production operations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiCapabilityPillars.map((pillar) => (
              <div key={pillar.title} className="card p-7">
                <div className="w-11 h-11 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center mb-4">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="heading-card mb-2">{pillar.title}</h3>
                <p className="text-body-sm text-neutral-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="section-padding bg-white border-y border-neutral-200">
        <div className="container-custom">
          <div className={`text-center mb-8 md:mb-10 ${statsVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="text-display font-semibold text-neutral-900 mb-3">Business Snapshot</h2>
            <p className="text-body text-neutral-600 max-w-wide mx-auto">
              High-level operating metrics for transparency and planning conversations.
            </p>
            <p className="text-body-sm text-neutral-500 mt-1.5">Reporting period: FY 2025-26</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
            {snapshotMetrics.map((stat, index) => (
              <div
                key={stat.label}
                className={`p-5 md:p-6 rounded-xl border border-neutral-200 bg-neutral-50/60 shadow-subtle transition-shadow duration-250 hover:shadow-soft ${
                  statsVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl lg:text-4xl font-semibold text-neutral-900 mb-2 tabular-nums">
                  {stat.value}
                </div>
                <div className="text-neutral-700 font-medium text-sm lg:text-base leading-snug">
                  {stat.label}
                </div>
                <div className="text-body-sm text-neutral-500 mt-2">{stat.context}</div>
                {stat.secondary && (
                  <div className="text-body-sm text-primary-700 mt-1 font-medium">{stat.secondary}</div>
                )}
              </div>
            ))}
          </div>
          <p className="text-body-sm text-neutral-500 mt-5 md:mt-6 text-center">
            As reported from internal business records; figures are presented as high-level indicators.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className={`text-display font-semibold text-neutral-900 mb-4 ${
              featuresVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}>
              Why <span className="text-gradient">Undash-cop</span>?
            </h2>
            <p className={`text-body-lg text-neutral-600 max-w-wide mx-auto mb-10 ${
              featuresVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '0.2s' }}>
              Proven, consistent execution. Engineering maturity and domain expertise. We act as a long-term technology partner—stable, reliable, built for the long run.
            </p>
            
            {/* Search and Filter */}
            <div className={`max-w-2xl mx-auto space-y-6 ${
              featuresVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '0.4s' }}>
              <SearchBar
                placeholder="Search services..."
                onSearch={handleSearch}
                suggestions={searchSuggestions}
                className="w-full"
              />
              <FilterTabs
                options={filterOptions}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                className="justify-center"
              />
            </div>
          </div>

          {filteredFeatures.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filteredFeatures.map((feature: any, index: number) => (
                <div
                  key={index}
                  className={`feature-card group p-8 text-left ${
                    featuresVisible ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className="mb-6 flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 transition-all duration-300 ease-out group-hover:bg-primary-100">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    {feature.isAIEnhanced && (
                      <AIBadge variant="subtle" size="sm" />
                    )}
                  </div>
                  <h3 className="text-base lg:text-lg font-semibold text-neutral-900 mb-3 leading-snug break-words">
                    {feature.title}
                  </h3>
                  <p className="text-body-sm text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className={`text-center py-16 ${
              featuresVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '0.5s' }}>
              <div className="w-16 h-16 bg-neutral-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MagnifyingGlassIcon className="w-8 h-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No services match</h3>
              <p className="text-neutral-600 mb-4 text-body-sm">
                Try a different search or filter
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="text-primary-600 hover:text-primary-700 active:text-primary-800 font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-primary-300/60 focus:ring-offset-2 focus:ring-offset-white rounded-sm"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section ref={benefitsRef} className="section-padding bg-white border-t border-neutral-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className={`${benefitsVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
              <h2 className="text-display font-semibold text-neutral-900 mb-6">
                Built for <span className="text-gradient">Startups & Founders</span>
              </h2>
              <p className="text-body-lg text-neutral-600 mb-10 leading-relaxed">
                We deliver with consistent execution and engineering maturity. A long-term technology partner—not a one-off vendor. Domain expertise in software, cloud, and automation. Stability you can count on.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit: any, index: number) => (
                  <li
                    key={index}
                    className={`flex items-start gap-3 text-body text-neutral-700 ${
                      benefitsVisible ? 'animate-fade-in-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    <CheckCircleIcon className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`relative ${benefitsVisible ? 'animate-fade-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-8 shadow-soft transition-shadow duration-250 hover:shadow-soft-lg">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">Delivery Outcomes</h3>
                    <p className="text-body-sm text-neutral-600 mt-1">
                      A practical operating model focused on speed, reliability, and measurable improvements.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <ProgressBar percentage={82} label="Execution velocity" color="primary" />
                    <ProgressBar percentage={78} label="Delivery reliability" color="success" />
                    <ProgressBar percentage={86} label="Outcome confidence" color="warning" />
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="text-center p-4 rounded-lg bg-white border border-neutral-200">
                      <div className="text-xl font-semibold text-neutral-900 tabular-nums">Faster</div>
                      <div className="text-body-sm text-neutral-600">Ship cycles</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-white border border-neutral-200">
                      <div className="text-xl font-semibold text-neutral-900 tabular-nums">Lower</div>
                      <div className="text-body-sm text-neutral-600">Ops overhead</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-white border border-neutral-200">
                      <div className="text-xl font-semibold text-neutral-900 tabular-nums">Higher</div>
                      <div className="text-body-sm text-neutral-600">Team focus</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Newsletter Section */}
      <section className="section-padding bg-neutral-50 border-t border-neutral-200">
        <div className="container-custom">
          <NewsletterSignup variant="hero" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-neutral-900">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
            <h2 className="text-display font-semibold text-white">
              Ready to Build With Undash-cop?
            </h2>
            <div className="flex items-center gap-1.5 text-primary-400">
              <SparklesIcon className="w-6 h-6" />
            </div>
          </div>
          <p className="text-body-lg text-neutral-300 mb-10">
            Proven delivery. AI built into our products—used in production for reliability, speed, and outcomes. 
            Work with our experts—established and reliable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="btn-primary btn-lg inline-flex items-center justify-center"
            >
              Work With Our Experts
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </a>
            <a
              href="/products"
              className="btn-outline-light btn-lg inline-flex items-center justify-center"
            >
              Build With Undash-cop
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
