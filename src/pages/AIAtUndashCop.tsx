import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import AIBadge from '../components/AIBadge';
import ProductionStatus from '../components/ProductionStatus';
import {
  SparklesIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  CogIcon,
  ChartBarIcon,
  ArrowRightIcon,
  ArrowTrendingUpIcon,
  LockClosedIcon,
  EyeIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const AIAtUndashCop = () => {
  return (
    <div>
      <SEOHead
        title="AI at Undash-cop - Production-Ready AI Engineering"
        description="AI is embedded in our engineering practice. With 7+ years of system-building experience, 70%+ of our products integrate AI at core levels. Production-ready, continuously evolving."
        keywords="AI engineering, production AI, AI integration, machine learning, AI-first company, enterprise AI"
      />

      {/* Hero Section */}
      <section className="ai-section-padding-lg bg-ai-base-light border-b border-neutral-200">
        <div className="container-custom">
          <div className="max-w-ai-wide mx-auto text-center">
            <div className="flex items-center justify-center gap-ai-gap mb-ai-content flex-wrap">
              <AIBadge variant="subtle" size="md" />
              <ProductionStatus status="production" />
            </div>
            <h1 className="ai-hero-title mb-ai-content">
              AI as an Embedded Engineering Practice
            </h1>
            <p className="ai-body-lg mb-ai-content max-w-ai-content mx-auto">
              After 7+ years of building production systems, AI has become a core capability across our products. 
              More than 70% of our platforms integrate AI at fundamental levels—not as an add-on, but as an embedded 
              engineering practice that improves reliability, speed, and outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-ai-content-lg">
              <Link to="/contact" className="btn-primary btn-lg inline-flex items-center justify-center">
                Talk to Our AI Engineers
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/products" className="btn-outline btn-lg inline-flex items-center justify-center">
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AI Philosophy Section */}
      <section className="ai-section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-ai-content mx-auto">
            <div className="text-center mb-ai-content-lg">
              <h2 className="ai-headline mb-ai-content">What "AI-First" Means at Undash-cop</h2>
              <p className="ai-body-lg max-w-ai-narrow mx-auto">
                AI-first is not a marketing position. It's an engineering approach where AI capabilities are 
                designed into systems from the start, evaluated for production readiness, and continuously 
                improved based on real usage data.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-ai-gap-lg">
              <div className="text-center">
                <div className="w-16 h-16 ai-accent-bg rounded-xl flex items-center justify-center mx-auto mb-ai-content">
                  <CogIcon className="w-8 h-8 ai-accent" />
                </div>
                <h3 className="heading-subsection mb-ai-content">Embedded, Not Added</h3>
                <p className="ai-body">
                  AI capabilities are architected into systems from the ground up. They're not retrofitted 
                  features—they're fundamental components that enhance core functionality.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 ai-accent-bg rounded-xl flex items-center justify-center mx-auto mb-ai-content">
                  <ShieldCheckIcon className="w-8 h-8 ai-accent" />
                </div>
                <h3 className="heading-subsection mb-ai-content">Production-Ready</h3>
                <p className="ai-body">
                  Every AI integration undergoes the same rigorous engineering standards as our core systems. 
                  Reliability, monitoring, and fallback mechanisms are built in, not bolted on.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 ai-accent-bg rounded-xl flex items-center justify-center mx-auto mb-ai-content">
                  <ArrowTrendingUpIcon className="w-8 h-8 ai-accent" />
                </div>
                <h3 className="heading-subsection mb-ai-content">Continuously Evolving</h3>
                <p className="ai-body">
                  AI models and integrations improve based on production data and user feedback. We monitor 
                  performance, iterate on models, and enhance capabilities as systems mature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Across Products Section */}
      <section className="ai-section-padding bg-ai-base-light-subtle">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-ai-content-lg">
              <h2 className="ai-headline mb-ai-content">AI Across Our Products</h2>
              <p className="ai-body-lg max-w-ai-content mx-auto">
                AI capabilities appear across our product portfolio, each integrated to solve specific 
                production challenges and deliver measurable value.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-ai-gap-lg">
              {/* Intelligent Automation */}
              <div className="card p-8">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <div className="w-12 h-12 ai-highlight-bg rounded-lg flex items-center justify-center flex-shrink-0">
                    <CogIcon className="w-6 h-6 ai-highlight" />
                  </div>
                  <div>
                    <h3 className="heading-card mb-2">Intelligent Automation</h3>
                    <p className="ai-body">
                      AI-driven workflows automate repetitive tasks, reduce manual errors, and improve 
                      consistency. From recruitment screening to invoice processing, automation handles 
                      routine operations while humans focus on complex decisions.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap mt-ai-content">
                  <AIBadge variant="subtle" size="sm" />
                  <span className="ai-caption">RecruitAI, EUP Dashboard</span>
                </div>
              </div>

              {/* Data Intelligence & Insights */}
              <div className="card p-8">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <div className="w-12 h-12 ai-highlight-bg rounded-lg flex items-center justify-center flex-shrink-0">
                    <ChartBarIcon className="w-6 h-6 ai-highlight" />
                  </div>
                  <div>
                    <h3 className="heading-card mb-2">Data Intelligence & Insights</h3>
                    <p className="ai-body">
                      Machine learning models analyze patterns, predict trends, and surface actionable 
                      insights from operational data. Analytics go beyond reporting—they provide 
                      recommendations and forecasts that inform strategic decisions.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap mt-ai-content">
                  <AIBadge variant="subtle" size="sm" />
                  <span className="ai-caption">EUP Dashboard, Metrics Platform</span>
                </div>
              </div>

              {/* AI-Assisted Platforms */}
              <div className="card p-8">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <div className="w-12 h-12 ai-highlight-bg rounded-lg flex items-center justify-center flex-shrink-0">
                    <SparklesIcon className="w-6 h-6 ai-highlight" />
                  </div>
                  <div>
                    <h3 className="heading-card mb-2">AI-Assisted Platforms</h3>
                    <p className="ai-body">
                      Platforms that use AI to enhance user experience—from content generation and 
                      translation to interview assistance and health guidance. AI capabilities are 
                      seamlessly integrated to augment human capabilities.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap mt-ai-content">
                  <AIBadge variant="subtle" size="sm" />
                  <span className="ai-caption">Aurum Signal, Game Of Coders, My Macros</span>
                </div>
              </div>

              {/* Quality, Security & Reliability */}
              <div className="card p-8">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <div className="w-12 h-12 ai-highlight-bg rounded-lg flex items-center justify-center flex-shrink-0">
                    <LockClosedIcon className="w-6 h-6 ai-highlight" />
                  </div>
                  <div>
                    <h3 className="heading-card mb-2">Quality, Security & Reliability</h3>
                    <p className="ai-body">
                      AI-powered monitoring, anomaly detection, and security systems ensure our platforms 
                      maintain high standards. Automated quality checks and threat detection run continuously, 
                      protecting data and maintaining system integrity.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap mt-ai-content">
                  <AIBadge variant="subtle" size="sm" />
                  <span className="ai-caption">All Production Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Engineer AI Section */}
      <section className="ai-section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-ai-content mx-auto">
            <div className="text-center mb-ai-content-lg">
              <h2 className="ai-headline mb-ai-content">How We Engineer AI</h2>
              <p className="ai-body-lg max-w-ai-narrow mx-auto">
                Our AI engineering process follows established software engineering principles. 
                We frame problems clearly, design robust data pipelines, select appropriate models, 
                and build monitoring systems that ensure reliability and continuous improvement.
              </p>
            </div>

            <div className="ai-content-spacing-lg">
              {/* Step 1 */}
              <div className="flex gap-ai-gap-lg">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-ai-accent-500 text-white rounded-lg flex items-center justify-center font-semibold text-lg">
                    1
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="heading-subsection mb-ai-content">Problem Framing</h3>
                  <p className="ai-body mb-ai-content">
                    We start by clearly defining the problem AI will solve. Is it automation, prediction, 
                    classification, or enhancement? We identify success metrics, constraints, and integration 
                    requirements before selecting any technology.
                  </p>
                  <p className="ai-caption italic">
                    Engineering principle: Define the problem before choosing the solution.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-ai-gap-lg">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-ai-accent-500 text-white rounded-lg flex items-center justify-center font-semibold text-lg">
                    2
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="heading-subsection mb-ai-content">Signal & Data Design</h3>
                  <p className="ai-body mb-ai-content">
                    We design data pipelines that capture relevant signals, ensure data quality, and 
                    maintain privacy. Data architecture supports both training and inference, with 
                    proper validation, transformation, and storage patterns.
                  </p>
                  <p className="ai-caption italic">
                    Engineering principle: Quality data architecture enables quality AI outcomes.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-ai-gap-lg">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-ai-accent-500 text-white rounded-lg flex items-center justify-center font-semibold text-lg">
                    3
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="heading-subsection mb-ai-content">Model Selection & Integration</h3>
                  <p className="ai-body mb-ai-content">
                    We evaluate models based on accuracy, latency, cost, and maintainability. Whether 
                    using pre-trained models, fine-tuning, or custom architectures, we integrate AI 
                    components as first-class system elements with proper APIs, error handling, and 
                    fallback mechanisms.
                  </p>
                  <p className="ai-caption italic">
                    Engineering principle: Choose the right tool for the job, not the newest tool.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-ai-gap-lg">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-ai-accent-500 text-white rounded-lg flex items-center justify-center font-semibold text-lg">
                    4
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="heading-subsection mb-ai-content">Monitoring & Evolution</h3>
                  <p className="ai-body mb-ai-content">
                    Production AI systems require continuous monitoring. We track performance metrics, 
                    detect drift, monitor costs, and collect feedback. Models are retrained and 
                    redeployed based on data, not assumptions. Evolution is systematic, not ad-hoc.
                  </p>
                  <p className="ai-caption italic">
                    Engineering principle: What gets measured gets improved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible AI & Governance Section */}
      <section className="ai-section-padding bg-ai-base-light-subtle">
        <div className="container-custom">
          <div className="max-w-ai-content mx-auto">
            <div className="text-center mb-ai-content-lg">
              <h2 className="ai-headline mb-ai-content">Responsible AI & Governance</h2>
              <p className="ai-body-lg max-w-ai-narrow mx-auto">
                AI systems require oversight, transparency, and accountability. We build governance 
                practices into our engineering process, ensuring AI serves users reliably and ethically.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-ai-gap-lg">
              <div className="card p-6">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <EyeIcon className="w-6 h-6 ai-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="heading-card mb-2">Transparency</h3>
                    <p className="ai-body">
                      We document AI capabilities, limitations, and decision-making processes. Users 
                      understand when and how AI is being used, and can access explanations for 
                      AI-driven outcomes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <ShieldCheckIcon className="w-6 h-6 ai-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="heading-card mb-2">Oversight</h3>
                    <p className="ai-body">
                      Human oversight remains central. Critical decisions involve human review, and 
                      AI systems include override mechanisms. We maintain human-in-the-loop processes 
                      where appropriate.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <ChartBarIcon className="w-6 h-6 ai-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="heading-card mb-2">Monitoring</h3>
                    <p className="ai-body">
                      Continuous monitoring tracks AI performance, detects anomalies, and identifies 
                      degradation. We set alerts, review logs, and maintain dashboards that provide 
                      visibility into AI system health.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-ai-gap mb-ai-content">
                  <LockClosedIcon className="w-6 h-6 ai-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="heading-card mb-2">Control</h3>
                    <p className="ai-body">
                      Users and administrators maintain control over AI-enabled features. Systems 
                      include configuration options, disable capabilities, and provide audit trails. 
                      Security and privacy are foundational, not optional.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience → Future Bridge Section */}
      <section className="ai-section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-ai-content mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-ai-content">
              <ClockIcon className="w-6 h-6 ai-accent" />
              <span className="ai-body-lg font-semibold text-neutral-900">7+ Years of System Building</span>
            </div>
            <h2 className="ai-headline mb-ai-content-lg">
              Experience Informs Our AI Evolution
            </h2>
            <p className="ai-body-lg mb-ai-content-lg max-w-ai-narrow mx-auto">
              Our journey into AI is not a pivot—it's an evolution. Seven years of building production 
              systems has taught us what reliability looks like, how to scale effectively, and why 
              engineering discipline matters. These lessons inform how we integrate AI.
            </p>
            <p className="ai-body mb-ai-content-lg max-w-ai-narrow mx-auto">
              We've seen what works in production and what doesn't. We understand the importance of 
              monitoring, the value of incremental improvement, and the necessity of fallback mechanisms. 
              AI capabilities inherit these engineering practices—they're not exceptions to our standards, 
              they're extensions of them.
            </p>
            <div className="flex items-center justify-center gap-ai-gap-lg flex-wrap ai-caption">
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
                Production-Ready Systems
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
                Continuous Investment in AI Maturity
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
                Engineering-Led Approach
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="ai-section-padding bg-neutral-900">
        <div className="container-custom">
          <div className="max-w-ai-content mx-auto text-center">
            <h2 className="ai-headline text-white mb-ai-content">
              Build Production Systems with AI
            </h2>
            <p className="ai-body-lg text-neutral-300 mb-ai-content-lg max-w-ai-narrow mx-auto">
              If you're evaluating technology partners for AI-enabled systems, let's discuss your 
              requirements. We bring engineering discipline, production experience, and a practical 
              approach to AI integration. No hype, just delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="btn-primary btn-lg inline-flex items-center justify-center"
              >
                Talk to Our AI Engineers
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/products"
                className="btn-outline-light btn-lg inline-flex items-center justify-center"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIAtUndashCop;
