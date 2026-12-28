import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, HelpCircle, MessageSquare, Phone, Mail, Calendar,
  Search, ChevronDown, ChevronUp
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import companyData from '../data/companyData';
import { Reveal } from '../components/ui/Reveal';

const Support = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const faqData = [
    { id: 1, category: 'General', question: 'What services does Undash-cop provide?', answer: 'Undash-cop provides software, cloud, and automation solutions including custom development, web and mobile apps, cloud services, and automation. AI is a core capability across many of our products — used in production to improve reliability, speed, and outcomes.' },
    { id: 2, category: 'General', question: 'How long has Undash-cop been in business?', answer: 'Undash-cop was founded in 2020, building on products we started in 2019. Since then, we have built a strong track record of successful software, cloud, and automation deliveries, earning the trust of startups and growing businesses across industries.' },
    { id: 3, category: 'General', question: 'What industries do you serve?', answer: 'We serve healthcare, finance, e-commerce, manufacturing, education, real estate, and more. Our team adapts solutions to meet industry-specific requirements and compliance standards.' },
    { id: 4, category: 'General', question: 'How do you price your services?', answer: 'Our pricing is based on project scope, complexity, timeline, and specific requirements. We offer fixed-price projects, hourly rates, and retainer agreements. Contact us for a detailed quote.' },
    { id: 5, category: 'General', question: 'Do you offer free consultations?', answer: "Yes, we offer free initial consultations to discuss your project requirements and provide preliminary recommendations." },
    { id: 6, category: 'Technical', question: 'What technologies do you work with?', answer: 'We work with React, Vue.js, Angular, Node.js, Python, PHP, Java, .NET, AWS, Azure, Google Cloud, Docker, Kubernetes, and many more. We stay current with modern technologies to deliver stable, reliable solutions.' },
    { id: 7, category: 'Technical', question: 'Do you provide ongoing support and maintenance?', answer: 'Yes, we offer comprehensive support and maintenance including bug fixes, updates, security patches, performance optimization, and feature enhancements. We provide different support tiers to meet your specific needs.' },
    { id: 8, category: 'Technical', question: 'How do you ensure code quality and security?', answer: 'We follow industry best practices including code reviews, automated testing, security audits, and adherence to coding standards. Our process includes regular quality checks, security assessments, and performance optimization.' },
    { id: 9, category: 'Technical', question: 'Do you provide hosting and deployment services?', answer: 'Yes, we offer hosting and deployment using reliable cloud platforms like AWS, Azure, and Google Cloud. We handle server setup, configuration, monitoring, and maintenance.' },
    { id: 10, category: 'Account', question: 'How do I get started with a project?', answer: "Contact us through our website, email, or phone. We'll schedule a free consultation to discuss your requirements, provide recommendations, and create a detailed project plan." },
    { id: 11, category: 'Account', question: 'Can I track my project progress?', answer: 'Absolutely! We provide regular project updates and schedule regular check-in meetings to keep you informed of progress, milestones, and any issues.' },
    { id: 12, category: 'Account', question: 'What if I need changes during development?', answer: 'We have a flexible change management process. Changes are evaluated for impact on timeline and budget, and we discuss options with you before implementation.' },
    { id: 13, category: 'Integration', question: 'Do you integrate with third-party services?', answer: 'Yes, we integrate with payment gateways, CRM systems, email marketing platforms, analytics tools, social media APIs, and many more.' },
    { id: 14, category: 'Integration', question: 'Can you migrate data from our existing system?', answer: 'Yes, we provide data migration services to help you transition from legacy systems to new platforms with data integrity and minimal downtime.' },
    { id: 15, category: 'General', question: 'What is your response time for support requests?', answer: 'We aim to respond to all support requests within 24 hours during business days. For critical issues, we provide priority support with faster response times.' },
  ];

  const faqCategories = [
    { id: 'All', name: 'All Questions', count: faqData.length },
    { id: 'General', name: 'General', count: faqData.filter(f => f.category === 'General').length },
    { id: 'Technical', name: 'Technical', count: faqData.filter(f => f.category === 'Technical').length },
    { id: 'Account', name: 'Account', count: faqData.filter(f => f.category === 'Account').length },
    { id: 'Integration', name: 'Integrations', count: faqData.filter(f => f.category === 'Integration').length },
  ];

  const toggleItem = (id: number) => {
    setOpenItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const filteredFAQs = faqData.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const supportChannels = [
    { Icon: Mail, title: 'Email Support', description: 'Response within 24 hours', href: `mailto:${companyData.address.email}`, value: companyData.address.email, accent: 'cyan' as const },
    { Icon: Phone, title: 'Phone Support', description: 'Available during business hours', href: `tel:${companyData.address.phoneno}`, value: companyData.address.phoneno, accent: 'orange' as const },
    { Icon: MessageSquare, title: 'Contact Form', description: 'Detailed inquiry form', href: '/contact', value: 'Go to Contact', accent: 'cyan' as const },
    { Icon: Calendar, title: 'Book a demo', description: 'Schedule a product walkthrough', href: '/book-demo', value: 'Schedule', accent: 'cyan' as const },
  ];

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Support - Help Center"
        description="Get help with Undash-cop products and services. Find answers to frequently asked questions or contact our support team."
        canonicalUrl="https://undash-cop.com/support"
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: `radial-gradient(ellipse 60% 50% at 20% 50%, rgba(0,194,255,0.07) 0%, transparent 60%), var(--c-bg)`, paddingTop: '5rem', paddingBottom: '4rem' }}
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/" className="inline-flex items-center gap-2 mb-8 font-body text-sm transition-colors duration-200" style={{ color: 'var(--c-text-3)' }}
              onMouseOver={e => (e.currentTarget.style.color = 'var(--c-text-1)')}
              onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-3)')}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <span className="badge-cyan mb-5 inline-flex"><HelpCircle className="w-3 h-3" />Help Center</span>
            <h1 className="font-display font-extrabold tracking-tight mb-5 mt-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: '1.0', color: 'var(--c-text-1)' }}>
              How Can We Help?
            </h1>
            <p className="font-body font-light leading-relaxed" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem', maxWidth: '40rem' }}>
              Find answers to common questions, browse our documentation, or reach out directly to our team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-10" style={{ borderTop: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportChannels.map(({ Icon, title, description, href, value, accent }) => {
              const cardClass =
                'block group p-6 rounded-2xl transition-all duration-200';
              const cardStyle = { background: 'var(--c-surface)' as const, border: '1px solid var(--c-border)' };
              const onMouseOver = (e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.borderColor = accent === 'cyan' ? 'rgba(0,194,255,0.3)' : 'rgba(255,107,43,0.3)';
              };
              const onMouseOut = (e: React.MouseEvent<HTMLElement>) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)';
              };
              const body = (
                <>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: accent === 'cyan' ? 'var(--c-cyan-dim)' : 'var(--c-orange-dim)' }}>
                    <Icon className="w-5 h-5" style={{ color: accent === 'cyan' ? 'var(--c-cyan)' : 'var(--c-orange)' }} />
                  </div>
                  <h3 className="font-display font-semibold mb-1" style={{ color: 'var(--c-text-1)' }}>{title}</h3>
                  <p className="font-body text-xs mb-3" style={{ color: 'var(--c-text-3)' }}>{description}</p>
                  <span className="font-body text-sm" style={{ color: accent === 'cyan' ? 'var(--c-cyan)' : 'var(--c-orange)' }}>{value}</span>
                </>
              );
              return (
                <Reveal key={title}>
                  {href.startsWith('/') ? (
                    <Link to={href} className={cardClass} style={cardStyle} onMouseOver={onMouseOver} onMouseOut={onMouseOut}>
                      {body}
                    </Link>
                  ) : (
                    <a href={href} className={cardClass} style={cardStyle} onMouseOver={onMouseOver} onMouseOut={onMouseOut}>
                      {body}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: 'var(--c-surface)', borderTop: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="text-center mb-10">
            <span className="badge-orange mb-4 inline-flex">FAQ</span>
            <h2 className="font-display font-bold mt-3 mb-2" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--c-text-1)' }}>
              Frequently Asked Questions
            </h2>
          </Reveal>

          {/* Search + Category */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--c-text-3)' }} />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl font-body text-sm outline-none"
                style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
                onFocusCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-cyan)'; }}
                onBlurCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)'; }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {faqCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="px-3 py-1.5 rounded-lg font-body text-xs font-medium transition-all duration-200"
                style={{
                  background: selectedCategory === cat.id ? 'var(--c-cyan)' : 'var(--c-elevated)',
                  color: selectedCategory === cat.id ? 'var(--c-bg)' : 'var(--c-text-2)',
                  border: `1px solid ${selectedCategory === cat.id ? 'var(--c-cyan)' : 'var(--c-border)'}`,
                }}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {filteredFAQs.map((faq, i) => (
              <Reveal key={faq.id} delay={i * 0.03}>
                <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--c-elevated)', border: '1px solid var(--c-border)' }}>
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left"
                  >
                    <span className="font-body font-medium pr-4" style={{ color: 'var(--c-text-1)' }}>{faq.question}</span>
                    {openItems.includes(faq.id)
                      ? <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-cyan)' }} />
                      : <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--c-text-3)' }} />
                    }
                  </button>
                  <AnimatePresence>
                    {openItems.includes(faq.id) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1" style={{ borderTop: '1px solid var(--c-border)' }}>
                          <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}

            {filteredFAQs.length === 0 && (
              <div className="text-center py-10">
                <HelpCircle className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--c-text-3)' }} />
                <p className="font-body" style={{ color: 'var(--c-text-2)' }}>No FAQs match your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;
