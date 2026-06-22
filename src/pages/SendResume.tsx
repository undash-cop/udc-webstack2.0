import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { Reveal } from '../components/ui/Reveal';
import SEOHead from '../components/SEOHead';
import { getGeneralApplicationsEndpoint } from '../services/recruitmentApi';
import { siteCanonical } from '../utils/seo';

const ACCEPT_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

type ErrorKey = 'firstName' | 'lastName' | 'email' | 'resume';

const SendResume = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', currentRole: '',
    experience: '', skills: '', resume: null as File | null, linkedin: '',
    portfolio: '', message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrorKey, string>>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'firstName' || name === 'lastName' || name === 'email') {
      setFieldErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, resume: file }));
    setFieldErrors(prev => ({ ...prev, resume: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<ErrorKey, string>> = {};
    if (!formData.firstName.trim()) next.firstName = 'First name is required.';
    if (!formData.lastName.trim()) next.lastName = 'Last name is required.';
    if (!formData.email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) next.email = 'Enter a valid email address.';
    const f = formData.resume;
    if (!f) next.resume = 'Resume is required.';
    else if (f.size > 5 * 1024 * 1024) next.resume = 'File size must be 5MB or less.';
    else if (!ACCEPT_TYPES.includes(f.type)) next.resume = 'Only PDF, DOC, or DOCX files are allowed.';

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const body = new FormData();
      body.append('first_name', formData.firstName);
      body.append('last_name', formData.lastName);
      body.append('email', formData.email);
      body.append('phone', formData.phone || '');
      body.append('current_company', formData.currentRole || '');
      body.append('experience', formData.experience || '');
      body.append('message', formData.message || '');
      body.append('linkedin', formData.linkedin || '');
      body.append('portfolio', formData.portfolio || '');
      if (formData.resume) body.append('resume', formData.resume);

      const response = await fetch(getGeneralApplicationsEndpoint(), { method: 'POST', body });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit resume');
      }
      toast.success(result.message || 'Resume submitted successfully');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', currentRole: '', experience: '', skills: '', resume: null, linkedin: '', portfolio: '', message: '' });
      setFieldErrors({});
      navigate('/careers');
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : 'Failed to submit resume');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = (hasErr: boolean): React.CSSProperties => ({
    width: '100%', padding: '0.75rem 1rem',
    background: 'var(--c-surface)', border: `1px solid ${hasErr ? 'rgba(239,68,68,0.6)' : 'var(--c-border)'}`,
    borderRadius: '0.75rem', color: 'var(--c-text-1)',
    fontFamily: '"DM Sans", sans-serif', fontSize: '0.9375rem', outline: 'none',
  });

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.875rem', fontWeight: 500,
    color: 'var(--c-text-2)', marginBottom: '0.5rem', fontFamily: '"DM Sans", sans-serif',
  };

  const summaryErr = Object.values(fieldErrors).filter(Boolean)[0];

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Send Your Resume"
        description="Open application — submit your resume to Undash-cop for future openings in engineering, product, and operations."
        canonicalUrl={siteCanonical('/send-resume')}
        keywords="careers, Undash-cop resume, job application, open application"
      />
      <div className="container-custom section-padding">
        <button
          onClick={() => navigate('/careers')}
          className="inline-flex items-center gap-2 mb-8 font-body text-sm transition-colors duration-200"
          style={{ color: 'var(--c-text-3)' }}
          onMouseOver={e => (e.currentTarget.style.color = 'var(--c-text-1)')}
          onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-3)')}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Careers
        </button>

        <Reveal>
          <span className="badge-orange mb-5 inline-flex">Open Application</span>
          <h1 className="font-display font-extrabold tracking-tight mb-5 mt-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: '1.0', color: 'var(--c-text-1)' }}>
            Send Your Resume
          </h1>
          <p className="font-body font-light leading-relaxed mb-8" style={{ color: 'var(--c-text-2)', fontSize: '1.0625rem', maxWidth: '36rem' }}>
            Don't see a matching role? Send your profile and we'll reach out when an opportunity opens.
          </p>
        </Reveal>

        {summaryErr && (
          <div role="alert" className="mb-6 rounded-xl p-4 font-body text-sm" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', color: 'var(--c-error)' }}>
            {summaryErr}
          </div>
        )}

        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl p-8"
            style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sr-firstName" style={labelStyle}>First Name *</label>
                  <input
                    id="sr-firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    style={inputStyle(!!fieldErrors.firstName)}
                    placeholder="First name"
                    aria-invalid={fieldErrors.firstName ? true : undefined}
                    aria-describedby={fieldErrors.firstName ? 'sr-firstName-err' : undefined}
                  />
                  {fieldErrors.firstName && <p id="sr-firstName-err" role="alert" className="text-red-500 text-xs mt-1">{fieldErrors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="sr-lastName" style={labelStyle}>Last Name *</label>
                  <input
                    id="sr-lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    style={inputStyle(!!fieldErrors.lastName)}
                    placeholder="Last name"
                    aria-invalid={fieldErrors.lastName ? true : undefined}
                    aria-describedby={fieldErrors.lastName ? 'sr-lastName-err' : undefined}
                  />
                  {fieldErrors.lastName && <p id="sr-lastName-err" role="alert" className="text-red-500 text-xs mt-1">{fieldErrors.lastName}</p>}
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sr-email" style={labelStyle}>Email *</label>
                  <input
                    id="sr-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={inputStyle(!!fieldErrors.email)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={fieldErrors.email ? true : undefined}
                    aria-describedby={fieldErrors.email ? 'sr-email-err' : undefined}
                  />
                  {fieldErrors.email && <p id="sr-email-err" role="alert" className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="sr-phone" style={labelStyle}>Phone</label>
                  <input id="sr-phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} style={inputStyle(false)} placeholder="+91..." />
                </div>
              </div>

              {/* Professional */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sr-currentRole" style={labelStyle}>Current Role</label>
                  <input id="sr-currentRole" name="currentRole" type="text" value={formData.currentRole} onChange={handleInputChange} style={inputStyle(false)} placeholder="Software Engineer" />
                </div>
                <div>
                  <label htmlFor="sr-experience" style={labelStyle}>Years of Experience</label>
                  <select id="sr-experience" name="experience" value={formData.experience} onChange={handleInputChange} style={{ ...inputStyle(false), appearance: 'none', cursor: 'pointer' }}>
                    <option value="">Select experience</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
              </div>

              {/* Skills */}
              <div>
                <label htmlFor="sr-skills" style={labelStyle}>Key Skills</label>
                <input id="sr-skills" name="skills" type="text" value={formData.skills} onChange={handleInputChange} style={inputStyle(false)} placeholder="React, Python, AWS..." />
              </div>

              {/* Online presence */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sr-linkedin" style={labelStyle}>LinkedIn</label>
                  <input id="sr-linkedin" name="linkedin" type="url" value={formData.linkedin} onChange={handleInputChange} style={inputStyle(false)} placeholder="https://linkedin.com/in/..." />
                </div>
                <div>
                  <label htmlFor="sr-portfolio" style={labelStyle}>Portfolio</label>
                  <input id="sr-portfolio" name="portfolio" type="url" value={formData.portfolio} onChange={handleInputChange} style={inputStyle(false)} placeholder="https://..." />
                </div>
              </div>

              {/* Resume */}
              <div>
                <label htmlFor="sr-resume" style={labelStyle}>Resume/CV *</label>
                <input
                  id="sr-resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required={false}
                  style={{ ...inputStyle(!!fieldErrors.resume), cursor: 'pointer' }}
                  aria-invalid={fieldErrors.resume ? true : undefined}
                  aria-describedby={fieldErrors.resume ? 'sr-resume-err sr-resume-hint' : 'sr-resume-hint'}
                />
                <p id="sr-resume-hint" className="font-mono text-xs mt-1.5" style={{ color: 'var(--c-text-3)' }}>PDF, DOC, or DOCX — max 5MB</p>
                {fieldErrors.resume && <p id="sr-resume-err" role="alert" className="text-red-500 text-xs mt-1">{fieldErrors.resume}</p>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="sr-message" style={labelStyle}>Tell us about yourself</label>
                <textarea id="sr-message" name="message" value={formData.message} onChange={handleInputChange} rows={4}
                  style={{ ...inputStyle(false), resize: 'vertical', minHeight: '100px' }}
                  placeholder="What kind of role are you looking for? What are your career goals?" />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button type="button" onClick={() => navigate('/careers')} className="btn-ghost px-6 py-3">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="btn-primary px-8 py-3 flex items-center justify-center gap-2 flex-1">
                  {isSubmitting ? (
                    <><div className="w-4 h-4 rounded-full border-2 border-[var(--c-bg)] border-t-transparent animate-spin" />Submitting...</>
                  ) : (
                    <><CheckCircle className="w-4 h-4" />Submit Resume</>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SendResume;
