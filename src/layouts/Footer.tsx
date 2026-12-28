import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import companyData from '../data/companyData.js';
import { LocalPicture } from '../components/ui/LocalPicture';
import { INFRA_STATUS_URL } from '../data/statusPageConfig';

type FooterLink = { label: string; path?: string; href?: string };

function isExternalFooterHref(href: string) {
  return /^https?:\/\//i.test(href);
}

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const telHref = companyData.address.phoneno.replace(/\s/g, '');

  const footerCols: { title: string; links: FooterLink[] }[] = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Our Team', path: '/about#team' },
        { label: 'Careers', path: '/careers' },
        { label: 'Blog', path: '/blog' },
      ],
    },
    {
      title: 'Products',
      links: [
        { label: 'All Products', path: '/products' },
        { label: 'Case Studies', path: '/case-studies' },
        { label: 'Resource Center', path: '/resources' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact Us', path: '/contact' },
        { label: 'Book a Demo', path: '/book-demo' },
        { label: 'Help Center', path: '/support' },
        { label: 'Status', href: INFRA_STATUS_URL },
        { label: 'Privacy Policy', path: '/privacy-policy' },
        { label: 'Terms & Conditions', path: '/terms-and-conditions' },
        { label: 'Refund Policy', path: '/refund-policy' },
        { label: 'Cookie Policy', path: '/cookies' },
      ],
    },
  ];

  const socialLinks = [
    { Icon: FacebookIcon, href: companyData.address.facebook, label: 'Facebook' },
    { Icon: TwitterIcon, href: companyData.address.twitter, label: 'Twitter' },
    { Icon: LinkedinIcon, href: companyData.address.linkedin, label: 'LinkedIn' },
    { Icon: InstagramIcon, href: companyData.address.instagram, label: 'Instagram' },
  ];

  return (
    <footer style={{ background: 'var(--c-navy)', color: '#ffffff' }}>
      <div className="container-custom py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-8 gap-y-6 md:gap-x-8 md:gap-y-10">
          {/* Brand — full width on mobile (2-col grid) */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-3 md:mb-4">
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  padding: '5px',
                }}
              >
                <LocalPicture
                  webpSrc="/logo-64.webp"
                  fallbackSrc="/logo-64.png"
                  alt="Undash-cop"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="font-display font-bold text-base md:text-lg text-white">Undash-cop</span>
            </Link>
            <p
              className="font-body text-xs sm:text-sm leading-snug md:leading-relaxed mb-4 md:mb-6 max-w-prose md:max-w-[200px] line-clamp-4 sm:line-clamp-none"
              style={{ color: '#8EA3B8' }}
            >
              {companyData.descriptorTag}
            </p>
            <div className="space-y-1.5 md:space-y-2.5">
              <a
                href={`mailto:${companyData.address.email}`}
                className="flex items-start gap-2 font-body text-xs sm:text-sm transition-colors duration-150 break-all"
                style={{ color: '#C8D4E3' }}
                onMouseOver={e => (e.currentTarget.style.color = '#ffffff')}
                onMouseOut={e => (e.currentTarget.style.color = '#C8D4E3')}
              >
                <Mail className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: '#8EA3B8' }} />
                {companyData.address.email}
              </a>
              <a
                href={`tel:${telHref}`}
                className="flex items-center gap-2 font-body text-xs sm:text-sm transition-colors duration-150"
                style={{ color: '#C8D4E3' }}
                onMouseOver={e => (e.currentTarget.style.color = '#ffffff')}
                onMouseOut={e => (e.currentTarget.style.color = '#C8D4E3')}
              >
                <Phone className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#8EA3B8' }} />
                {companyData.address.phoneno}
              </a>
              <div className="flex items-start gap-2 font-body text-xs sm:text-sm" style={{ color: '#C8D4E3' }}>
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: '#8EA3B8' }} />
                <span>Hoskote, Karnataka, India</span>
              </div>
            </div>
          </div>

          {/* Link cols: Company + Products side-by-side on mobile; Support spans 2 cols with 2 link columns */}
          {footerCols.map((col) => (
            <div
              key={col.title}
              className={col.title === 'Support' ? 'col-span-2 md:col-span-1' : ''}
            >
              <p
                className="font-body text-[11px] sm:text-xs font-semibold uppercase tracking-[0.10em] mb-2 md:mb-4"
                style={{ color: '#8EA3B8' }}
              >
                {col.title}
              </p>
              <ul
                className={
                  col.title === 'Support'
                    ? 'grid grid-cols-2 md:grid-cols-1 gap-x-3 gap-y-1.5 md:gap-y-3'
                    : 'space-y-1.5 md:space-y-3'
                }
              >
                {col.links.map((link) => (
                  <li key={link.href ?? link.path}>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={isExternalFooterHref(link.href) ? '_blank' : undefined}
                        rel={isExternalFooterHref(link.href) ? 'noopener noreferrer' : undefined}
                        className="font-body text-xs sm:text-sm transition-colors duration-150 block leading-snug"
                        style={{ color: '#C8D4E3' }}
                        onMouseOver={e => (e.currentTarget.style.color = '#ffffff')}
                        onMouseOut={e => (e.currentTarget.style.color = '#C8D4E3')}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.path!}
                        className="font-body text-xs sm:text-sm transition-colors duration-150 block leading-snug"
                        style={{ color: '#C8D4E3' }}
                        onMouseOver={e => (e.currentTarget.style.color = '#ffffff')}
                        onMouseOut={e => (e.currentTarget.style.color = '#C8D4E3')}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
                {col.title === 'Support' && (
                  <li>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event('openCookiePreferences'))}
                      className="font-body text-xs sm:text-sm transition-colors duration-150 block leading-snug text-left"
                      style={{ color: '#C8D4E3' }}
                      onMouseOver={e => (e.currentTarget.style.color = '#ffffff')}
                      onMouseOut={e => (e.currentTarget.style.color = '#C8D4E3')}
                    >
                      Cookie Settings
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.10)' }}>
        <div className="container-custom py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
          <p className="font-body text-xs" style={{ color: '#8EA3B8' }}>
            © {currentYear} Undash-cop Private Limited. All rights reserved.
          </p>
          <div className="flex gap-4">
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-colors duration-150"
                style={{ color: '#8EA3B8' }}
                onMouseOver={e => (e.currentTarget.style.color = '#ffffff')}
                onMouseOut={e => (e.currentTarget.style.color = '#8EA3B8')}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
