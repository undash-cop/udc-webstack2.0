import { createElement, useState, useEffect, useRef, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, FileText, Settings, Users, Home, ArrowRight } from 'lucide-react';

interface SearchResult {
  id: string; title: string; description: string; url: string;
  type: 'page' | 'product' | 'blog' | 'feature'; category?: string;
}

const searchData: SearchResult[] = [
  { id: 'home', title: 'Home', description: 'Company overview and services', url: '/', type: 'page' },
  { id: 'products', title: 'Products', description: 'Software, cloud, and automation products', url: '/products', type: 'page' },
  { id: 'about', title: 'About', description: 'Company and team', url: '/about', type: 'page' },
  { id: 'blog', title: 'Blog', description: 'Technical insights and updates', url: '/blog', type: 'page' },
  { id: 'contact', title: 'Contact', description: 'Get in touch', url: '/contact', type: 'page' },
  { id: 'book-demo', title: 'Book a Demo', description: 'Schedule a product walkthrough', url: '/book-demo', type: 'page' },
  { id: 'careers', title: 'Careers', description: 'Join our team', url: '/careers', type: 'page' },
  { id: 'support', title: 'Support', description: 'Help and support', url: '/support', type: 'page' },
  { id: 'eup-suite-20', title: 'EUP Suite 2.0', description: 'HR and Finance management for startups', url: '/products/eup-suite-20', type: 'product', category: 'HR & Finance' },
  { id: 'serviso', title: 'Serviso', description: 'Business process automation tools', url: '/products/serviso', type: 'product', category: 'Business Tools' },
  { id: 'futuro-expenses', title: 'Futuro Expenses', description: 'Personal finance tracking app', url: '/products/futuro-expenses', type: 'product', category: 'Personal Finance' },
  { id: 'recruitai', title: 'RecruitAI', description: '87% automated recruitment platform', url: '/products/recruitai', type: 'product', category: 'AI + ATS' },
  { id: 'undash-studio', title: 'Undash Studio', description: 'AI website builder — chat to live site', url: '/products/undash-studio', type: 'product', category: 'AI · Web' },
  { id: 'game-of-coders', title: 'Game Of Coders', description: 'Real-time AI for technical interviews', url: '/products/game-of-coders', type: 'product', category: 'AI & Interview Tools' },
  { id: 'aurum-signal', title: 'Aurum Signal', description: 'AI-powered communication platform', url: '/products/aurum-signal', type: 'product', category: 'AI & Communication' },
];

const typeIcon: Record<string, ReactNode> = {
  page: createElement(Home, { className: 'w-4 h-4' }),
  product: createElement(Settings, { className: 'w-4 h-4' }),
  blog: createElement(FileText, { className: 'w-4 h-4' }),
  feature: createElement(Users, { className: 'w-4 h-4' }),
};

const SearchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (isOpen && inputRef.current) inputRef.current.focus(); }, [isOpen]);

  useEffect(() => {
    if (query.length < 2) { setResults([]); return; }
    setIsLoading(true);
    const t = setTimeout(() => {
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        (item.category && item.category.toLowerCase().includes(query.toLowerCase()))
      );
      setResults(filtered.slice(0, 8));
      setIsLoading(false);
      setSelectedIndex(0);
    }, 200);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(p => Math.min(p + 1, results.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(p => Math.max(p - 1, 0)); }
      else if (e.key === 'Enter' && results[selectedIndex]) handleResultClick(results[selectedIndex]);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, results, selectedIndex, onClose]);

  const handleResultClick = (result: SearchResult) => { navigate(result.url); onClose(); setQuery(''); setResults([]); };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50" style={{ background: 'rgba(15,42,74,0.4)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />
          <motion.div initial={{ opacity: 0, scale: 0.97, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15 }}
            className="fixed z-50 top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4"
          >
            <div className="rounded-xl overflow-hidden" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', boxShadow: '0 24px 64px rgba(15,42,74,0.16)' }}>
              {/* Input */}
              <div className="flex items-center px-4 py-3.5" style={{ borderBottom: '1px solid var(--c-border)' }}>
                <Search className="w-4 h-4 mr-3 flex-shrink-0" style={{ color: 'var(--c-text-3)' }} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search pages, products, articles..."
                  className="flex-1 bg-transparent border-none outline-none font-body text-sm"
                  style={{ color: 'var(--c-text-1)' }}
                />
                <button onClick={onClose} style={{ color: 'var(--c-text-3)' }}><X className="w-4 h-4" /></button>
              </div>
              {/* Results */}
              <div className="max-h-80 overflow-y-auto">
                {isLoading ? (
                  <div className="px-4 py-10 text-center">
                    <div className="w-5 h-5 rounded-full border-2 border-[var(--c-blue)] border-t-transparent mx-auto loading-spinner" />
                    <p className="font-body text-sm mt-3" style={{ color: 'var(--c-text-3)' }}>Searching...</p>
                  </div>
                ) : query.length < 2 ? (
                  <div className="px-4 py-10 text-center">
                    <p className="font-body text-sm" style={{ color: 'var(--c-text-3)' }}>Type at least 2 characters to search</p>
                  </div>
                ) : results.length === 0 ? (
                  <div className="px-4 py-10 text-center">
                    <p className="font-body text-sm" style={{ color: 'var(--c-text-3)' }}>No results for "{query}"</p>
                  </div>
                ) : (
                  <div className="py-1.5">
                    {results.map((result, index) => (
                      <button key={result.id} onClick={() => handleResultClick(result)}
                        className="w-full px-4 py-3 text-left flex items-start gap-3 transition-colors duration-100"
                        style={{ background: index === selectedIndex ? 'var(--c-blue-light)' : 'transparent' }}
                        onMouseOver={e => (e.currentTarget.style.background = 'var(--c-surface-2)')}
                        onMouseOut={e => (e.currentTarget.style.background = index === selectedIndex ? 'var(--c-blue-light)' : 'transparent')}
                      >
                        <div className="flex-shrink-0 mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--c-blue-light)', color: 'var(--c-blue)' }}>
                          {typeIcon[result.type]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-body font-medium text-sm truncate" style={{ color: 'var(--c-text-1)' }}>{result.title}</p>
                            <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 ml-2" style={{ color: 'var(--c-text-3)' }} />
                          </div>
                          <p className="font-body text-xs mt-0.5" style={{ color: 'var(--c-text-3)' }}>{result.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* Footer */}
              <div className="px-4 py-2.5 flex items-center justify-between" style={{ borderTop: '1px solid var(--c-border)', background: 'var(--c-surface-2)' }}>
                <div className="flex items-center gap-3 font-body text-xs" style={{ color: 'var(--c-text-3)' }}>
                  <span>↑↓ Navigate</span><span>↵ Select</span><span>Esc Close</span>
                </div>
                <span className="font-body text-xs" style={{ color: 'var(--c-text-3)' }}>{results.length} result{results.length !== 1 ? 's' : ''}</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
