import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const NotFound = () => (
  <div className="min-h-[80vh] flex flex-col justify-center items-center px-4" style={{ background: 'var(--c-bg)' }}>
    <SEOHead title="404 - Page Not Found" description="The page you're looking for doesn't exist." noIndex={true} />
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center max-w-md">
      <p className="font-display font-bold mb-3" style={{ fontSize: 'clamp(5rem, 20vw, 9rem)', lineHeight: 1, color: 'var(--c-navy)' }}>
        404
      </p>
      <h1 className="font-display font-bold text-2xl mb-3" style={{ color: 'var(--c-text-1)' }}>Page Not Found</h1>
      <p className="font-body mb-8" style={{ color: 'var(--c-text-2)' }}>
        The page you're looking for wasn't found. It may have been moved or removed.
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
        <Link to="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors" style={{ background: 'var(--c-blue)', color: '#ffffff' }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}>
          <Home className="w-4 h-4" /> Go Home
        </Link>
        <Link to="/book-demo" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors" style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}>
          Book a demo <ArrowRight className="w-4 h-4" />
        </Link>
        <button type="button" onClick={() => window.history.back()} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-semibold transition-colors" style={{ border: '1.5px solid var(--c-border-2)', color: 'var(--c-text-1)' }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-navy)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--c-border-2)'; }}>
          <ArrowLeft className="w-4 h-4" /> Go Back
        </button>
      </div>
      <div className="mt-8 pt-6 flex flex-wrap justify-center gap-4" style={{ borderTop: '1px solid var(--c-border)' }}>
        {[{ label: 'Products', href: '/products' }, { label: 'About', href: '/about' }, { label: 'Blog', href: '/blog' }, { label: 'Book a demo', href: '/book-demo' }, { label: 'Contact', href: '/contact' }].map(l => (
          <Link key={l.href} to={l.href} className="font-body text-sm transition-colors" style={{ color: 'var(--c-blue)' }}
            onMouseOver={e => (e.currentTarget.style.color = 'var(--c-blue-hover)')}
            onMouseOut={e => (e.currentTarget.style.color = 'var(--c-blue)')}>
            {l.label}
          </Link>
        ))}
      </div>
    </motion.div>
  </div>
);

export default NotFound;
