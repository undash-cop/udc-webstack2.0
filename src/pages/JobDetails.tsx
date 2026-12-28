import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Briefcase, GraduationCap, ArrowLeft, ArrowRight, CheckCircle, Bookmark, BookmarkCheck } from 'lucide-react';
import { getJobByParam } from '../data/jobOpeningsData';
import { fetchJobBySlug, type JobOpening } from '../services/recruitmentApi';
import { Reveal } from '../components/ui/Reveal';
import SEOHead from '../components/SEOHead';
import { siteCanonical } from '../utils/seo';
import { buildJobDetailStructuredData, formatJobPosted } from '../utils/careersJobPostingSchema';

type Job = JobOpening;

const JobDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const compensationLabel = 'Competitive (discussed during hiring)';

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

  const jobStructuredData = useMemo(
    () => (job ? buildJobDetailStructuredData(job) : undefined),
    [job],
  );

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

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title={`${job.title} — Careers at Undash-cop`}
        description={job.description.length > 155 ? `${job.description.slice(0, 152)}…` : job.description}
        keywords={`${job.title}, ${job.department}, careers, Undash-cop, ${job.location}`}
        canonicalUrl={siteCanonical(`/job/${job.slug}`)}
        structuredData={jobStructuredData}
      />
      {/* Header bar */}
      <div className="py-6" style={{ background: 'var(--c-surface)', borderBottom: '1px solid var(--c-border)' }}>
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

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <h1 className="font-display font-bold text-2xl" style={{ color: 'var(--c-text-1)' }}>{job.title}</h1>
                {job.featured && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--c-cyan-dim)', color: 'var(--c-cyan)', border: '1px solid rgba(0,194,255,0.2)' }}>Featured</span>
                )}
                {job.urgent && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>Urgent</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 font-body text-sm" style={{ color: 'var(--c-text-3)' }}>
                <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.department}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.location}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.type}</span>
                <span className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5" style={{ color: 'var(--c-cyan)' }} />{job.experience}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 lg:min-w-[240px]">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(`/apply/${job.slug}`)}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </motion.button>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="p-2.5 rounded-xl transition-all duration-200"
                style={{ border: '1px solid var(--c-border)', color: isSaved ? 'var(--c-cyan)' : 'var(--c-text-3)', background: isSaved ? 'var(--c-cyan-dim)' : 'transparent' }}
              >
                {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            <Reveal>
              <div className="p-7 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
                <h2 className="font-display font-bold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>Job Description</h2>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{job.description}</p>
              </div>
            </Reveal>

            {job.responsibilities && job.responsibilities.length > 0 && (
              <Reveal delay={0.05}>
                <div className="p-7 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
                  <h2 className="font-display font-bold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>Responsibilities</h2>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((r: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-cyan)' }} />
                        <span className="font-body text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {job.skills && job.skills.length > 0 && (
              <Reveal delay={0.1}>
                <div className="p-7 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
                  <h2 className="font-display font-bold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>Required Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill: string) => (
                      <span
                        key={skill}
                        className="font-mono text-xs px-3 py-1.5 rounded-lg"
                        style={{ background: 'var(--c-elevated)', color: 'var(--c-text-2)', border: '1px solid var(--c-border)' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Sidebar */}
          <Reveal delay={0.08}>
            <div className="space-y-5">
              <div className="p-6 rounded-2xl" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
                <h3 className="font-display font-semibold mb-5" style={{ color: 'var(--c-text-1)' }}>Job Overview</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Department', value: job.department },
                    { label: 'Location', value: job.location },
                    { label: 'Job Type', value: job.type },
                    { label: 'Experience', value: job.experience },
                    { label: 'Compensation', value: compensationLabel },
                    { label: 'Posted', value: formatJobPosted(job.posted) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="font-mono text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--c-text-3)' }}>{label}</p>
                      <p className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl" style={{ background: 'var(--c-cyan-dim)', border: '1px solid rgba(0,194,255,0.2)' }}>
                <h3 className="font-display font-semibold mb-3" style={{ color: 'var(--c-text-1)' }}>Ready to Apply?</h3>
                <p className="font-body text-xs mb-4" style={{ color: 'var(--c-text-2)' }}>
                  Submit your application now and our team will review it within 3-5 business days.
                </p>
                <button
                  onClick={() => navigate(`/apply/${job.slug}`)}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
                >
                  Apply Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
