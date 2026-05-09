import { useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle, ChevronDown, ExternalLink } from 'lucide-react';
import HubSpotForm from '../components/HubSpotForm';
import companyData from '../data/companyData.js';
import { Reveal } from '../components/ui/Reveal';
import SEOHead from '../components/SEOHead';
import { siteCanonical, googleMapsSearchUrl } from '../utils/seo';
import { buildContactPageStructuredData, type ContactFaqItem } from '../utils/contactPageSchema';

const CONTACT_FAQS: ContactFaqItem[] = [
  {
    q: 'How quickly can you start a new project?',
    a: 'We typically begin new projects within 1-2 weeks of contract signing, depending on our current workload and project complexity.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'We work with modern technologies including React, Node.js, Python, AWS, Azure, and various databases and frameworks.',
  },
  {
    q: 'Do you provide ongoing support after project completion?',
    a: 'Yes, we offer comprehensive post-launch support including maintenance, updates, and technical assistance.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Absolutely! We have experience working with clients across different time zones and can accommodate various communication preferences.',
  },
];

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const telHref = companyData.address.phoneno.replace(/\s/g, '');

  const contactStructuredData = useMemo(
    () => buildContactPageStructuredData(CONTACT_FAQS),
    [],
  );

  const contactItems = [
    { Icon: Mail, label: 'Email Us', value: companyData.address.email, href: `mailto:${companyData.address.email}`, note: 'We respond within 24 hours' },
    { Icon: Phone, label: 'Call Us', value: companyData.address.phoneno, href: `tel:${telHref}`, note: 'Available during business hours' },
    { Icon: MapPin, label: 'Headquarters', value: 'Hoskote, Karnataka, India', href: null, note: 'Main office' },
    { Icon: MapPin, label: 'Development Office', value: 'Bengaluru, Karnataka, India', href: null, note: 'Engineering center' },
  ];

  const officeMapCards = [
    {
      label: 'Headquarters',
      address: companyData.address.headQuarters,
      mapSrc: companyData.address.mapLink,
      title: 'Undash-cop Headquarters',
      mapsHref: googleMapsSearchUrl(companyData.address.headQuarters),
    },
    {
      label: 'Development Office',
      address: companyData.address.devOffice,
      mapSrc: companyData.address.mapLinkDevOffice,
      title: 'Development Office Bengaluru',
      mapsHref: googleMapsSearchUrl(companyData.address.devOffice),
    },
  ];

  const handleFormSubmitted = useCallback(() => {
    setIsSubmitted(true);
  }, []);

  if (isSubmitted) {
    return (
      <div className="min-h-[min(70vh,32rem)] flex items-center justify-center px-4" style={{ background: 'var(--c-bg)' }}>
        <SEOHead title="Thank You for Contacting Undash-cop" description="Your message was received. We will respond within 24 hours." canonicalUrl={siteCanonical('/contact')} />
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md w-full">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: '#ECFDF5' }}>
            <CheckCircle className="w-7 h-7" style={{ color: 'var(--c-success)' }} />
          </div>
          <h2 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--c-text-1)' }}>Thank You!</h2>
          <p className="font-body mb-6" style={{ color: 'var(--c-text-2)' }}>
            Your message has been sent successfully. We'll get back to you within 24 hours.
          </p>
          <button type="button" onClick={() => setIsSubmitted(false)} className="btn-primary">Send Another Message</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Contact Undash-cop"
        description="Work with our experts — get in touch to discuss software, cloud, automation, and AI-driven products. Hoskote & Bengaluru, India."
        keywords="contact Undash-cop, software company contact, IT services India, get a quote"
        canonicalUrl={siteCanonical('/contact')}
        structuredData={contactStructuredData}
      />
      {/* Hero */}
      <section className="pt-28 pb-16 bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">Contact</p>
            <h1
              className="font-display font-bold leading-[1.15] tracking-[-0.02em] mt-1 mb-4"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: 'var(--c-text-1)' }}
            >
              Get in Touch
            </h1>
            <p className="font-body text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
              Tell us about your goals, stack, and timeline. We reply within one business day for most inquiries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main: Info + Form */}
      <section className="section-padding" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left panel — navy */}
            <div className="lg:col-span-2">
              <Reveal>
                <div className="rounded-2xl p-8 h-full" style={{ background: 'var(--c-navy)' }}>
                  <h3 className="font-display font-semibold text-xl text-white mb-2">Contact Information</h3>
                  <p className="font-body text-sm mb-8" style={{ color: '#8EA3B8' }}>
                    We're here to help. Choose the most convenient way to reach us.
                  </p>
                  <div className="space-y-6">
                    {contactItems.map(({ Icon, label, value, href, note }) => (
                      <div key={label} className="flex items-start gap-4">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(255,255,255,0.08)' }}>
                          <Icon className="w-4 h-4" style={{ color: '#8EA3B8' }} />
                        </div>
                        <div>
                          <p className="font-body text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#8EA3B8' }}>{label}</p>
                          {href ? (
                            <a href={href} className="font-body text-sm text-white transition-opacity hover:opacity-80">{value}</a>
                          ) : (
                            <p className="font-body text-sm text-white">{value}</p>
                          )}
                          <p className="font-body text-xs mt-0.5" style={{ color: '#5A7A9A' }}>{note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right form */}
            <div className="lg:col-span-3">
              <Reveal delay={0.1}>
                <div className="rounded-2xl p-8" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
                  <h3 className="font-display font-semibold text-xl mb-2" style={{ color: 'var(--c-text-1)' }}>Send us a message</h3>
                  <p className="font-body text-sm mb-7" style={{ color: 'var(--c-text-2)' }}>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                  <HubSpotForm
                    formId={companyData.hs_form_contact.contactFormId}
                    portalId={companyData.hs_form_contact.portalId}
                    onFormSubmitted={handleFormSubmitted}
                    className="w-full"
                  />
                  <div className="mt-5 pt-5" style={{ borderTop: '1px solid var(--c-border)' }}>
                    <p className="font-body text-xs text-center" style={{ color: 'var(--c-text-3)' }}>
                      Having trouble? Email us at{' '}
                      <a href={`mailto:${companyData.address.email}`} className="font-medium" style={{ color: 'var(--c-blue)' }}>
                        {companyData.address.email}
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Maps */}
      <section className="section-padding bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="text-center mb-10">
            <p className="eyebrow">Our Offices</p>
            <h2 className="font-display font-semibold leading-[1.2] mt-1" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}>
              Find Us
            </h2>
            <p className="font-body mt-3" style={{ color: 'var(--c-text-2)' }}>Our offices in Karnataka</p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {officeMapCards.map(({ label, address, mapSrc, title, mapsHref }) => (
              <Reveal key={label}>
                <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--c-border)' }}>
                  <div className="p-5" style={{ background: 'var(--c-surface-2)' }}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--c-blue-light)' }}>
                          <MapPin className="w-4 h-4" style={{ color: 'var(--c-blue)' }} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>{label}</h3>
                          <p className="font-body text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--c-text-3)' }}>{address}</p>
                        </div>
                      </div>
                    </div>
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 font-body text-xs font-semibold"
                      style={{ color: 'var(--c-blue)' }}
                      aria-label={`Open ${label} in Google Maps (opens in a new tab)`}
                    >
                      Open in Google Maps
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" aria-hidden />
                    </a>
                  </div>
                  <div className="h-64">
                    <iframe src={mapSrc} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={title} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)' }}>
        <div className="container-custom max-w-3xl mx-auto">
          <Reveal className="text-center mb-10">
            <p className="eyebrow">FAQ</p>
            <h2 className="font-display font-semibold leading-[1.2] mt-1" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--c-text-1)' }}>
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="space-y-3">
            {CONTACT_FAQS.map((faq) => (
              <details key={faq.q} className="group rounded-xl bg-white" style={{ border: '1px solid var(--c-border)' }}>
                <summary
                  className="flex w-full cursor-pointer list-none items-center justify-between gap-4 p-6 text-left font-display font-semibold pr-5 [&::-webkit-details-marker]:hidden"
                  style={{ color: 'var(--c-text-1)' }}
                >
                  {faq.q}
                  <ChevronDown className="h-5 w-5 flex-shrink-0 transition-transform duration-200 group-open:rotate-180" style={{ color: 'var(--c-blue)' }} aria-hidden />
                </summary>
                <div className="border-t px-6 pb-6 pt-0" style={{ borderColor: 'var(--c-border)' }}>
                  <p className="font-body text-sm leading-relaxed pt-4" style={{ color: 'var(--c-text-2)' }}>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
