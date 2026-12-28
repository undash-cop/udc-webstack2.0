import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { MapPin, Clock, Briefcase, GraduationCap, ArrowLeft, CheckCircle } from 'lucide-react';
import { fetchJobBySlug, getApplicationsEndpoint, type JobOpening } from '../services/recruitmentApi';
import { getJobByParam } from '../data/jobOpeningsData';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import { formatJobPosted } from '../utils/careersJobPostingSchema';

const applySchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters').max(50),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').max(50),
  email: z.string().email('Please enter a valid email address').max(100),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').max(15).regex(/^[+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number'),
  currentCompany: z.string().max(100).optional(),
  experience: z.string().min(1, 'Please select your experience level'),
  coverLetter: z.string().max(2000).optional(),
  resume: z.instanceof(File, { message: 'Resume is required' })
    .refine(f => f?.size <= 5 * 1024 * 1024, 'File size must be less than 5MB')
    .refine(f => ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(f?.type), 'Only PDF, DOC, and DOCX files are allowed'),
  linkedin: z.string().url('Please enter a valid LinkedIn URL').optional().or(z.literal('')),
  portfolio: z.string().url('Please enter a valid portfolio URL').optional().or(z.literal('')),
});

type ApplyFormData = z.infer<typeof applySchema>;

type Job = JobOpening;

const inputCls = (hasError: boolean) => ({
  width: '100%',
  padding: '0.75rem 1rem',
  background: 'var(--c-surface)',
  border: `1px solid ${hasError ? 'rgba(239,68,68,0.6)' : 'var(--c-border)'}`,
  borderRadius: '0.75rem',
  color: 'var(--c-text-1)',
  fontFamily: '"DM Sans", sans-serif',
  fontSize: '0.9375rem',
  outline: 'none',
} as React.CSSProperties);

const labelCls: React.CSSProperties = {
  display: 'block',
  fontSize: '0.875rem',
  fontWeight: 500,
  color: 'var(--c-text-2)',
  marginBottom: '0.5rem',
  fontFamily: '"DM Sans", sans-serif',
};

const ApplyJob = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const compensationLabel = 'Compensation: Competitive (shared during process)';

  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetchJobBySlug(slug)
      .then((found) => {
        if (!active) return;
        if (found) setJob(found as Job);
        else navigate('/careers');
      })
      .catch(() => {
        if (!active) return;
        const fallback = getJobByParam(slug);
        if (fallback) setJob(fallback as Job);
        else navigate('/careers');
      });
    return () => {
      active = false;
    };
  }, [slug, navigate]);

  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, reset } = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: { firstName: '', lastName: '', email: '', phone: '', currentCompany: '', experience: '', coverLetter: '', linkedin: '', portfolio: '' },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setValue('resume', file, { shouldValidate: true });
  };

  const onSubmit = async (data: ApplyFormData) => {
    try {
      const formData = new FormData();
      formData.append('job_id', job ? String(job.id) : '');
      if (job?.slug) formData.append('job_slug', job.slug);
      formData.append('first_name', data.firstName);
      formData.append('last_name', data.lastName);
      formData.append('email', data.email);
      formData.append('phone', data.phone);
      formData.append('current_company', data.currentCompany || '');
      formData.append('experience', data.experience);
      formData.append('cover_letter', data.coverLetter || '');
      formData.append('linkedin', data.linkedin || '');
      formData.append('portfolio', data.portfolio || '');
      formData.append('resume', data.resume);

      const response = await fetch(getApplicationsEndpoint(), { method: 'POST', body: formData });
      const result = await response.json();

      if (response.ok) {
        toast.success('Application submitted successfully! We will get back to you soon.', { duration: 5000, position: 'top-center' });
        reset();
        navigate('/careers');
      } else {
        throw new Error(result.error || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Failed to submit application. Please try again.', { duration: 5000, position: 'top-center' });
    }
  };

  if (!job) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-2 mx-auto mb-4 loading-spinner" />
          <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>Loading job details...</p>
        </div>
      </div>
    );
  }

  const sections = [
    {
      title: 'Personal Information',
      fields: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="apply-firstName" style={labelCls}>First Name *</label>
              <input
                id="apply-firstName"
                type="text"
                {...register('firstName')}
                style={inputCls(!!errors.firstName)}
                placeholder="Enter your first name"
                aria-invalid={errors.firstName ? true : undefined}
                aria-describedby={errors.firstName ? 'apply-firstName-err' : undefined}
              />
              {errors.firstName && <p id="apply-firstName-err" role="alert" className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
            </div>
            <div>
              <label htmlFor="apply-lastName" style={labelCls}>Last Name *</label>
              <input
                id="apply-lastName"
                type="text"
                {...register('lastName')}
                style={inputCls(!!errors.lastName)}
                placeholder="Enter your last name"
                aria-invalid={errors.lastName ? true : undefined}
                aria-describedby={errors.lastName ? 'apply-lastName-err' : undefined}
              />
              {errors.lastName && <p id="apply-lastName-err" role="alert" className="text-red-400 text-xs mt-1">{errors.lastName.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="apply-email" style={labelCls}>Email Address *</label>
              <input
                id="apply-email"
                type="email"
                {...register('email')}
                style={inputCls(!!errors.email)}
                placeholder="Enter your email"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'apply-email-err' : undefined}
              />
              {errors.email && <p id="apply-email-err" role="alert" className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="apply-phone" style={labelCls}>Phone Number *</label>
              <input
                id="apply-phone"
                type="tel"
                {...register('phone')}
                style={inputCls(!!errors.phone)}
                placeholder="Enter your phone number"
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? 'apply-phone-err' : undefined}
              />
              {errors.phone && <p id="apply-phone-err" role="alert" className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Professional Information',
      fields: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="apply-currentCompany" style={labelCls}>Current Company</label>
            <input
              id="apply-currentCompany"
              type="text"
              {...register('currentCompany')}
              style={inputCls(!!errors.currentCompany)}
              placeholder="Enter your current company"
              aria-invalid={errors.currentCompany ? true : undefined}
              aria-describedby={errors.currentCompany ? 'apply-currentCompany-err' : undefined}
            />
            {errors.currentCompany && <p id="apply-currentCompany-err" role="alert" className="text-red-400 text-xs mt-1">{errors.currentCompany.message}</p>}
          </div>
          <div>
            <label htmlFor="apply-experience" style={labelCls}>Years of Experience *</label>
            <select
              id="apply-experience"
              {...register('experience')}
              style={{ ...inputCls(!!errors.experience), appearance: 'none', cursor: 'pointer' }}
              aria-invalid={errors.experience ? true : undefined}
              aria-describedby={errors.experience ? 'apply-experience-err' : undefined}
            >
              <option value="">Select experience</option>
              <option value="0-1">0-1 years</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
            {errors.experience && <p id="apply-experience-err" role="alert" className="text-red-400 text-xs mt-1">{errors.experience.message}</p>}
          </div>
        </div>
      ),
    },
    {
      title: 'Online Presence',
      fields: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="apply-linkedin" style={labelCls}>LinkedIn Profile</label>
            <input
              id="apply-linkedin"
              type="url"
              {...register('linkedin')}
              style={inputCls(!!errors.linkedin)}
              placeholder="https://linkedin.com/in/yourprofile"
              aria-invalid={errors.linkedin ? true : undefined}
              aria-describedby={errors.linkedin ? 'apply-linkedin-err' : undefined}
            />
            {errors.linkedin && <p id="apply-linkedin-err" role="alert" className="text-red-400 text-xs mt-1">{errors.linkedin.message}</p>}
          </div>
          <div>
            <label htmlFor="apply-portfolio" style={labelCls}>Portfolio/Website</label>
            <input
              id="apply-portfolio"
              type="url"
              {...register('portfolio')}
              style={inputCls(!!errors.portfolio)}
              placeholder="https://yourportfolio.com"
              aria-invalid={errors.portfolio ? true : undefined}
              aria-describedby={errors.portfolio ? 'apply-portfolio-err' : undefined}
            />
            {errors.portfolio && <p id="apply-portfolio-err" role="alert" className="text-red-400 text-xs mt-1">{errors.portfolio.message}</p>}
          </div>
        </div>
      ),
    },
    {
      title: 'Documents',
      fields: (
        <div>
          <label htmlFor="apply-resume" style={labelCls}>Resume/CV *</label>
          <input
            id="apply-resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            style={{ ...inputCls(!!errors.resume), cursor: 'pointer' }}
            aria-invalid={errors.resume ? true : undefined}
            aria-describedby={errors.resume ? 'apply-resume-err apply-resume-hint' : 'apply-resume-hint'}
          />
          <p id="apply-resume-hint" className="font-mono text-xs mt-2" style={{ color: 'var(--c-text-3)' }}>PDF, DOC, or DOCX files only (Max 5MB)</p>
          {errors.resume && <p id="apply-resume-err" role="alert" className="text-red-400 text-xs mt-1">{errors.resume.message}</p>}
        </div>
      ),
    },
    {
      title: 'Cover Letter',
      fields: (
        <div>
          <label htmlFor="apply-coverLetter" style={labelCls}>Why are you interested in this position?</label>
          <textarea
            id="apply-coverLetter"
            {...register('coverLetter')}
            rows={5}
            style={{ ...inputCls(!!errors.coverLetter), resize: 'vertical', minHeight: '120px' }}
            placeholder="Tell us why you're interested in this position and what makes you a great fit..."
            aria-invalid={errors.coverLetter ? true : undefined}
            aria-describedby={errors.coverLetter ? 'apply-coverLetter-err' : undefined}
          />
          {errors.coverLetter && <p id="apply-coverLetter-err" role="alert" className="text-red-400 text-xs mt-1">{errors.coverLetter.message}</p>}
        </div>
      ),
    },
  ];

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title={`Apply for ${job.title}`}
        description={`Submit your application for ${job.title} — ${job.department}, ${job.location}. Undash-cop careers.`}
        keywords={`careers, apply, ${job.title}, Undash-cop`}
        canonicalUrl={siteCanonical(job ? `/apply/${job.slug}` : '/careers')}
        noIndex
      />
      {/* Header bar */}
      <div
        className="py-6"
        style={{ background: 'var(--c-surface)', borderBottom: '1px solid var(--c-border)' }}
      >
        <div className="container-custom">
          <button
            onClick={() => navigate('/careers')}
            className="flex items-center gap-2 mb-5 font-body text-sm transition-colors duration-200"
            style={{ color: 'var(--c-text-3)' }}
            onMouseOver={e => (e.currentTarget.style.color = 'var(--c-text-1)')}
            onMouseOut={e => (e.currentTarget.style.color = 'var(--c-text-3)')}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Careers
          </button>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-2xl mb-2" style={{ color: 'var(--c-text-1)' }}>
                Apply for {job.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 font-body text-sm" style={{ color: 'var(--c-text-3)' }}>
                <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.department}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.location}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.type}</span>
                <span className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.experience}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs font-semibold" style={{ color: 'var(--c-cyan)' }}>{compensationLabel}</p>
              <p className="font-mono text-xs mt-1" style={{ color: 'var(--c-text-3)' }}>Posted {formatJobPosted(job.posted)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="container-custom py-10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl p-8"
            style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}
          >
            <h2 className="font-display font-bold text-xl mb-2" style={{ color: 'var(--c-text-1)' }}>Application Form</h2>
            <p className="font-body text-sm mb-8" style={{ color: 'var(--c-text-2)' }}>
              Please fill out the form below to apply for this position. All fields marked with * are required.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {sections.map(({ title, fields }, i) => (
                <div key={title} className="pb-8" style={i < sections.length - 1 ? { borderBottom: '1px solid var(--c-border)' } : {}}>
                  <h3 className="font-display font-semibold mb-5 flex items-center gap-2" style={{ color: 'var(--c-text-1)' }}>
                    <CheckCircle className="w-4 h-4" style={{ color: 'var(--c-cyan)' }} />
                    {title}
                  </h3>
                  {fields}
                </div>
              ))}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/careers')}
                  className="btn-ghost px-8 py-3"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary px-8 py-3 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-[var(--c-bg)] border-t-transparent animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Application'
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

export default ApplyJob;
