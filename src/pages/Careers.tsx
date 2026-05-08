import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import SEOHead from '../components/SEOHead';
import jobOpeningsData from '../data/jobOpeningsData';
import {
  MapPinIcon,
  ClockIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const Careers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const jobs = jobOpeningsData;
  const departments = ['All', ...Array.from(new Set(jobs.map((job) => job.department)))];
  const locations = ['All', ...Array.from(new Set(jobs.map((job) => job.location)))];
  const types = ['All', ...Array.from(new Set(jobs.map((job) => job.type)))];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesType = selectedType === 'All' || job.type === selectedType;
    return matchesSearch && matchesDepartment && matchesLocation && matchesType;
  });

  const featuredJobs = filteredJobs.filter((job) => job.featured);
  const regularJobs = filteredJobs.filter((job) => !job.featured);

  const hiringSteps = [
    { title: 'Apply', detail: 'Submit your application and resume.' },
    { title: 'Screen', detail: 'Initial profile review in 3-5 business days.' },
    { title: 'Interview', detail: 'Role-focused technical and team interviews.' },
    { title: 'Offer', detail: 'Final decision with clear next steps.' }
  ];
  const compensationLabel = 'Compensation: Competitive (discussed during hiring)';

  const values = [
    'Engineering-first quality standards',
    'Ownership and transparent communication',
    'Sustainable pace and work-life balance',
    'Continuous learning and mentorship'
  ];

  const handleApplyNow = (jobId: number) => navigate(`/apply/${jobId}`);
  const handleViewDetails = (jobId: number) => navigate(`/job/${jobId}`);
  const handleSendResume = () => navigate('/send-resume');

  return (
    <div>
      <SEOHead
        title="Careers - Build with Undash-cop"
        description="Explore open roles across engineering, product, design, data, and customer teams. Join an engineering-first company building reliable software systems."
        canonicalUrl="https://undash-cop.com/careers"
        keywords="careers, jobs, engineering jobs, product jobs, design jobs, undash-cop hiring"
      />

      <section className="section-padding bg-neutral-50">
        <div className="container-custom text-center">
          <h1 className="text-display md:text-display-lg font-semibold text-neutral-900 mb-6">
            Build meaningful systems with us
          </h1>
          <p className="text-body-lg text-neutral-600 max-w-3xl mx-auto mb-10">
            We are a product and engineering team focused on reliability, thoughtful execution, and
            long-term impact. Explore open roles and find where you can contribute.
          </p>

          <div className="max-w-5xl mx-auto card p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search roles by title, skill, or keyword"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters((value) => !value)}
                className="flex items-center px-4 py-3 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                <FunnelIcon className="w-5 h-5 mr-2" />
                Filters
              </button>
            </div>

            {showFilters && (
              <div className="mt-6 pt-6 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg"
                >
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg"
                >
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg"
                >
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Card className="p-8">
            <h2 className="heading-section mb-4">What to expect here</h2>
            <div className="space-y-3">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-primary-600 mt-0.5" />
                  <span className="text-neutral-700">{value}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8">
            <h2 className="heading-section mb-4">Hiring process</h2>
            <div className="space-y-4">
              {hiringSteps.map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">{step.title}</h3>
                    <p className="text-sm text-neutral-600">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section id="openings" className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <h2 className="heading-section-lg mb-2">Open Positions</h2>
              <p className="text-neutral-600">
                {filteredJobs.length} role{filteredJobs.length !== 1 ? 's' : ''} matching your filters
              </p>
            </div>
          </div>

          {featuredJobs.length > 0 && (
            <div className="mb-8">
              <h3 className="heading-subsection mb-4">Featured roles</h3>
              <div className="space-y-4">
                {featuredJobs.map((job) => (
                  <Card key={job.id} className="p-6 border-primary-200">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-xl font-semibold text-neutral-900">{job.title}</h4>
                          <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full">Featured</span>
                          {job.urgent && <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">Urgent</span>}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 mb-3">
                          <span className="flex items-center gap-1"><BriefcaseIcon className="w-4 h-4" />{job.department}</span>
                          <span className="flex items-center gap-1"><MapPinIcon className="w-4 h-4" />{job.location}</span>
                          <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{job.type}</span>
                          <span className="flex items-center gap-1"><AcademicCapIcon className="w-4 h-4" />{job.experience}</span>
                        </div>
                        <p className="text-neutral-600 mb-4">{job.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {job.skills.slice(0, 6).map((skill) => (
                            <span key={skill} className="bg-primary-50 text-primary-700 text-xs px-2 py-1 rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="lg:min-w-[220px] space-y-3">
                        <div className="text-sm font-medium text-primary-600">{compensationLabel}</div>
                        <button onClick={() => handleApplyNow(job.id)} className="btn-primary w-full">
                          Apply Now
                        </button>
                        <button onClick={() => handleViewDetails(job.id)} className="btn-secondary w-full">
                          View Details
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {regularJobs.map((job) => (
              <Card key={job.id} className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-neutral-900 mb-2">{job.title}</h4>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 mb-3">
                      <span className="flex items-center gap-1"><BriefcaseIcon className="w-4 h-4" />{job.department}</span>
                      <span className="flex items-center gap-1"><MapPinIcon className="w-4 h-4" />{job.location}</span>
                      <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{job.type}</span>
                    </div>
                    <p className="text-neutral-600 mb-3">{job.description}</p>
                    <div className="text-sm font-medium text-primary-600">{compensationLabel}</div>
                  </div>
                  <div className="lg:min-w-[200px] space-y-3">
                    <button onClick={() => handleApplyNow(job.id)} className="btn-primary w-full">
                      Apply
                    </button>
                    <button onClick={() => handleViewDetails(job.id)} className="btn-secondary w-full">
                      Details
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <Card className="text-center py-12 mt-8">
              <BriefcaseIcon className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No matching roles found</h3>
              <p className="text-neutral-600 mb-5">Try different filters, or share your profile for future opportunities.</p>
              <button onClick={handleSendResume} className="btn-primary">
                Send Your Resume
              </button>
            </Card>
          )}
        </div>
      </section>

      <section className="section-padding bg-primary-600">
        <div className="container-custom text-center">
          <h2 className="heading-section text-white mb-0">Don’t see the perfect role?</h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Send your profile and we’ll reach out when a matching opportunity opens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleSendResume} className="btn-secondary btn-lg inline-flex items-center justify-center">
              Send Resume
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>
            <a href="/about" className="btn-outline-light btn-lg inline-flex items-center justify-center">
              Learn More About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
