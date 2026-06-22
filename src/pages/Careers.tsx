import { useState, useMemo, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import {
  MapPin,
  Clock,
  Briefcase,
  GraduationCap,
  Search,
  SlidersHorizontal,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import jobOpeningsData from '../data/jobOpeningsData';
import { fetchPublishedJobs, type JobOpening } from '../services/recruitmentApi';
import { Reveal } from '../components/ui/Reveal';
import { siteCanonical } from '../utils/seo';
import { buildCareersStructuredData } from '../utils/careersJobPostingSchema';

const hiringSteps = [
  { num: '01', title: 'Apply', detail: 'Submit your application and resume.' },
  { num: '02', title: 'Screen', detail: 'Initial profile review in 3-5 business days.' },
  { num: '03', title: 'Interview', detail: 'Role-focused technical and team interviews.' },
  { num: '04', title: 'Offer', detail: 'Final decision with clear next steps.' },
];

const values = [
  'Engineering-first quality standards',
  'Ownership and transparent communication',
  'Sustainable pace and work-life balance',
  'Continuous learning and mentorship',
];

const compensationLabel = 'Competitive (discussed during hiring)';

const selectStyle: React.CSSProperties = {
  background: 'var(--c-surface)',
  border: '1px solid var(--c-border)',
  borderRadius: '0.5rem',
  color: 'var(--c-text-2)',
  padding: '0.625rem 1rem',
  fontSize: '0.875rem',
  fontFamily: '"Inter", sans-serif',
  outline: 'none',
  appearance: 'none',
  width: '100%',
};

const Careers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [jobs, setJobs] = useState<JobOpening[]>(jobOpeningsData as JobOpening[]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState('');

  useEffect(() => {
    let active = true;
    fetchPublishedJobs()
      .then((list) => {
        if (active) setJobs(list);
      })
      .catch(() => {
        if (active) {
          setJobs(jobOpeningsData as JobOpening[]);
          setJobsError('Showing cached roles — live listings temporarily unavailable.');
        }
      })
      .finally(() => {
        if (active) setJobsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const careersStructuredData = useMemo(() => buildCareersStructuredData(jobs), [jobs]);

  const { departments, locations, types, filteredJobs, stats } = useMemo(() => {
    const dep = ['All', ...Array.from(new Set(jobs.map((j) => j.department)))];
    const loc = ['All', ...Array.from(new Set(jobs.map((j) => j.location)))];
    const typ = ['All', ...Array.from(new Set(jobs.map((j) => j.type)))];
    const filtered = jobs.filter((job) => {
      const q = searchTerm.toLowerCase();
      const matchesSearch =
        job.title.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));
      return (
        matchesSearch &&
        (selectedDepartment === 'All' || job.department === selectedDepartment) &&
        (selectedLocation === 'All' || job.location === selectedLocation) &&
        (selectedType === 'All' || job.type === selectedType)
      );
    });
    const teamCount = dep.length - 1;
    const locCount = loc.length - 1;
    const s = [
      { label: 'Open roles', value: jobs.length > 0 ? String(jobs.length) : '—' },
      { label: 'Teams hiring', value: teamCount > 0 ? String(teamCount) : '—' },
      { label: 'Locations', value: locCount > 0 ? String(locCount) : '—' },
    ];
    return {
      departments: dep,
      locations: loc,
      types: typ,
      filteredJobs: filtered,
      stats: s,
    };
  }, [jobs, searchTerm, selectedDepartment, selectedLocation, selectedType]);

  const inputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-blue)';
    (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(26,111,232,0.10)';
  };
  const inputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border)';
    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
  };

  return (
    <div style={{ background: 'var(--c-bg)' }}>
      <SEOHead
        title="Careers — Build with Undash-cop"
        description="Explore open roles across engineering, AI, product, design, data, and customer teams at Undash-cop. Hoskote & Bengaluru."
        canonicalUrl={siteCanonical('/careers')}
        keywords="careers, jobs, engineering jobs, AI jobs, product jobs, undash-cop hiring, Bengaluru tech jobs"
        structuredData={careersStructuredData}
      />

      {/* 1. Hero — purpose + jump CTAs */}
      <section className="pt-28 pb-12 md:pb-16 bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">Careers</p>
            <h1
              className="font-display font-bold leading-[1.15] tracking-[-0.02em] mt-1 mb-4"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.25rem)', color: 'var(--c-text-1)' }}
            >
              Build meaningful systems with us
            </h1>
            <p className="font-body text-lg leading-relaxed max-w-2xl mx-auto mb-8" style={{ color: 'var(--c-text-2)' }}>
              Product and engineering teams focused on reliability, clear execution, and long-term impact. See open roles
              below or introduce yourself anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
              <a
                href="#openings"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body font-semibold text-sm transition-colors duration-150"
                style={{ background: 'var(--c-blue)', color: '#ffffff' }}
              >
                View open roles
                <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
              <Link
                to="/send-resume"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-body font-semibold text-sm border transition-colors duration-150"
                style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-1)' }}
              >
                Send your resume
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. At-a-glance stats */}
      <section className="py-6 bg-white" style={{ borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-3 divide-x divide-[var(--c-border)] rounded-xl overflow-hidden" style={{ border: '1px solid var(--c-border)' }}>
            {stats.map((s) => (
              <div key={s.label} className="px-3 py-4 sm:px-6 sm:py-5 text-center">
                <p className="font-display font-bold text-xl sm:text-2xl tabular-nums" style={{ color: 'var(--c-text-1)' }}>
                  {s.value}
                </p>
                <p className="font-body text-[11px] sm:text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Open positions — primary task (moved above culture) */}
      <section
        id="openings"
        className="section-padding bg-white scroll-mt-[calc(var(--site-header-height)+1rem)]"
        style={{ borderBottom: '1px solid var(--c-border)' }}
      >
        <div className="container-custom">
          <Reveal className="mb-8 text-center md:text-left">
            <div className="md:flex md:items-end md:justify-between gap-6">
              <div>
                <p className="eyebrow mb-1">Roles</p>
                <h2 className="font-display font-semibold text-2xl md:text-[1.75rem]" style={{ color: 'var(--c-text-1)' }}>
                  Open positions
                </h2>
                <p className="font-body text-sm mt-2 max-w-xl mx-auto md:mx-0" style={{ color: 'var(--c-text-3)' }}>
                  {filteredJobs.length} role{filteredJobs.length !== 1 ? 's' : ''} match
                  {searchTerm || selectedDepartment !== 'All' || selectedLocation !== 'All' || selectedType !== 'All'
                    ? ' your search'
                    : ' right now'}
                  . Use search and filters to narrow the list.
                </p>
              </div>
            </div>
          </Reveal>

          {jobsError && (
            <p className="font-body text-sm text-center mb-4" style={{ color: 'var(--c-text-3)' }}>
              {jobsError}
            </p>
          )}
          {jobsLoading && (
            <p className="font-body text-sm text-center mb-4" style={{ color: 'var(--c-text-3)' }}>
              Loading open roles…
            </p>
          )}

          {/* Search + filters */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--c-text-3)' }} />
                <input
                  type="search"
                  placeholder="Search by title, skill, or keyword"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={inputFocus}
                  onBlur={inputBlur}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg font-body text-sm outline-none transition-all"
                  style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', color: 'var(--c-text-1)' }}
                  aria-label="Search open positions"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className={clsx(
                  'md:hidden flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-body text-sm font-medium transition-colors duration-150 flex-shrink-0',
                )}
                style={{
                  border: `1px solid ${showFilters ? 'var(--c-blue)' : 'var(--c-border)'}`,
                  color: showFilters ? 'var(--c-blue)' : 'var(--c-text-2)',
                  background: showFilters ? 'var(--c-blue-light)' : 'transparent',
                }}
                aria-expanded={showFilters}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden />
                Filters
              </button>
            </div>

            <div
              className={clsx(
                'mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3',
                !showFilters && 'max-md:hidden',
                'md:grid',
              )}
            >
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                style={selectStyle}
                aria-label="Filter by team"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All' ? 'All teams' : d}
                  </option>
                ))}
              </select>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                style={selectStyle}
                aria-label="Filter by location"
              >
                {locations.map((l) => (
                  <option key={l} value={l}>
                    {l === 'All' ? 'All locations' : l}
                  </option>
                ))}
              </select>
              <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)} style={selectStyle} aria-label="Filter by employment type">
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All types' : t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="rounded-xl overflow-hidden max-w-4xl mx-auto" style={{ border: '1px solid var(--c-border)' }}>
              {filteredJobs.map((job, i) => (
                <Reveal key={job.id} delay={Math.min(i * 0.03, 0.24)}>
                  <article
                    className="flex flex-col sm:flex-row sm:items-stretch gap-0 transition-colors duration-150 hover:bg-[var(--c-surface-2)]"
                    style={{
                      borderBottom: i < filteredJobs.length - 1 ? '1px solid var(--c-border)' : 'none',
                    }}
                  >
                    <Link
                      to={`/job/${job.slug}`}
                      className="flex-1 min-w-0 p-5 sm:p-6 block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-blue)] focus-visible:ring-inset"
                      style={{ color: 'inherit' }}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-display font-semibold text-left" style={{ color: 'var(--c-text-1)' }}>
                          {job.title}
                        </h3>
                        {job.featured && (
                          <span className="tag" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>
                            Featured
                          </span>
                        )}
                        {job.urgent && (
                          <span className="tag" style={{ background: '#fee2e2', color: '#DC2626' }}>
                            Urgent
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        <span className="tag flex items-center gap-1">
                          <Briefcase className="w-3 h-3" aria-hidden />
                          {job.department}
                        </span>
                        <span className="tag flex items-center gap-1">
                          <MapPin className="w-3 h-3" aria-hidden />
                          {job.location}
                        </span>
                        <span className="tag flex items-center gap-1">
                          <Clock className="w-3 h-3" aria-hidden />
                          {job.type}
                        </span>
                        {job.experience && (
                          <span className="tag flex items-center gap-1">
                            <GraduationCap className="w-3 h-3" aria-hidden />
                            {job.experience}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-xs mt-2 text-left" style={{ color: 'var(--c-text-3)' }}>
                        {compensationLabel}
                      </p>
                    </Link>
                    <div
                      className="flex sm:flex-col gap-2 p-5 sm:p-6 pt-0 sm:pt-6 sm:justify-center sm:min-w-[9.5rem] border-t sm:border-t-0 sm:border-l"
                      style={{ borderColor: 'var(--c-border)' }}
                    >
                      <button
                        type="button"
                        onClick={() => navigate(`/apply/${job.slug}`)}
                        className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
                        style={{ background: 'var(--c-blue)', color: '#ffffff' }}
                      >
                        Apply
                      </button>
                      <Link
                        to={`/job/${job.slug}`}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2.5 rounded-lg font-body text-sm font-semibold border transition-colors duration-150 whitespace-nowrap"
                        style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-2)' }}
                      >
                        Details
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 max-w-md mx-auto">
              <Briefcase className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--c-text-3)' }} aria-hidden />
              <h3 className="font-display font-semibold mb-2" style={{ color: 'var(--c-text-1)' }}>
                No matching roles
              </h3>
              <p className="font-body text-sm mb-6" style={{ color: 'var(--c-text-2)' }}>
                Try clearing filters or searching with different keywords. You can still share your profile for future openings.
              </p>
              <button type="button" onClick={() => navigate('/send-resume')} className="btn-primary">
                Send your resume
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Why join + hiring process (after listings) */}
      <section className="section-padding" style={{ background: 'var(--c-surface-2)', borderBottom: '1px solid var(--c-border)' }}>
        <div className="container-custom">
          <Reveal className="text-center mb-10 max-w-2xl mx-auto">
            <p className="eyebrow mb-1">Working here</p>
            <h2 className="font-display font-semibold leading-[1.2]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--c-text-1)' }}>
              What we value & how we hire
            </h2>
            <p className="font-body text-sm mt-3" style={{ color: 'var(--c-text-2)' }}>
              A quick look at culture and our interview flow before you apply.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Reveal>
              <div className="p-6 sm:p-7 rounded-xl bg-white h-full" style={{ border: '1px solid var(--c-border)' }}>
                <h3 className="font-display font-semibold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>
                  What to expect
                </h3>
                <ul className="space-y-3 list-none p-0 m-0">
                  {values.map((v) => (
                    <li key={v} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--c-success)' }} aria-hidden />
                      <span className="font-body text-sm" style={{ color: 'var(--c-text-2)' }}>
                        {v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="p-6 sm:p-7 rounded-xl bg-white h-full" style={{ border: '1px solid var(--c-border)' }}>
                <h3 className="font-display font-semibold text-lg mb-4" style={{ color: 'var(--c-text-1)' }}>
                  Hiring process
                </h3>
                <ol className="space-y-4 list-none p-0 m-0">
                  {hiringSteps.map((step) => (
                    <li key={step.num} className="flex gap-4">
                      <div
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-body text-xs font-semibold"
                        style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}
                        aria-hidden
                      >
                        {step.num}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm" style={{ color: 'var(--c-text-1)' }}>
                          {step.title}
                        </p>
                        <p className="font-body text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA */}
      <section className="py-14 md:py-20" style={{ background: 'var(--c-navy)' }}>
        <div className="container-custom text-center max-w-2xl mx-auto px-4">
          <Reveal>
            <h2 className="font-display font-bold text-white mb-3" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}>
              Don't see the right role?
            </h2>
            <p className="font-body text-base md:text-lg mb-8" style={{ color: '#8EA3B8' }}>
              Send your profile—we'll reach out when a fit opens. Questions? Talk to our team or book a short intro.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
              <Link
                to="/send-resume"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-display font-semibold text-sm md:text-base transition-colors"
                style={{ background: '#ffffff', color: 'var(--c-navy)' }}
              >
                Send resume <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-display font-semibold text-sm md:text-base border transition-colors"
                style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#C8D4E3' }}
              >
                Contact
              </Link>
              <Link
                to="/book-demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-display font-semibold text-sm md:text-base border transition-colors"
                style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#C8D4E3' }}
              >
                Book a demo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Careers;
