import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import SearchModal from '../components/SearchModal';
import { LocalPicture } from '../components/ui/LocalPicture';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === '/' || e.key === 'k') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setIsSearchOpen(true); }
    };
    const handleClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!t.closest('[data-dropdown]') && !t.closest('[data-dropdown-trigger]')) setActiveDropdown(null);
    };
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'AI', href: '/ai' },
    { name: 'About', href: '/about' },
    { name: 'Careers', href: '/careers' },
    {
      name: 'Resources',
      href: '#',
      dropdown: [
        { name: 'Blog', href: '/blog' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Resource Center', href: '/resources' },
      ],
    },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isDropdownActive = (items: { href: string }[]) => items.some(i => isActive(i.href));

  return (
    <header
      className={`sticky-nav ${isScrolled ? 'sticky-nav-scrolled' : ''}`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <LocalPicture
              webpSrc="/logo-64.webp"
              fallbackSrc="/logo-64.png"
              alt="Undash-cop"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
              loading="eager"
              fetchPriority="high"
            />
            <span
              className="font-display font-bold text-lg"
              style={{ color: 'var(--c-navy)' }}
            >
              Undash-cop
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <div
                    className="flex items-center gap-1 cursor-pointer"
                    data-dropdown-trigger
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <span
                      className="font-body text-sm transition-colors duration-150"
                      style={{
                        color: isDropdownActive(item.dropdown) ? 'var(--c-blue)' : 'var(--c-text-2)',
                        fontWeight: isDropdownActive(item.dropdown) ? 600 : 400,
                      }}
                    >
                      {item.name}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === item.name ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--c-text-3)' }}
                    />

                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          data-dropdown
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-3 w-48 rounded-xl py-1.5 z-[9999]"
                          style={{
                            background: 'var(--c-surface)',
                            border: '1px solid var(--c-border)',
                            boxShadow: '0 8px 24px rgba(15,42,74,0.12)',
                          }}
                          onMouseEnter={() => setActiveDropdown(item.name)}
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.href}
                              className="block px-4 py-2.5 font-body text-sm transition-colors duration-100"
                              style={{
                                color: isActive(sub.href) ? 'var(--c-blue)' : 'var(--c-text-2)',
                                background: isActive(sub.href) ? 'var(--c-blue-light)' : 'transparent',
                                fontWeight: isActive(sub.href) ? 600 : 400,
                              }}
                              onMouseOver={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface-2)'; (e.currentTarget as HTMLElement).style.color = 'var(--c-navy)'; } }}
                              onMouseOut={e => { if (!isActive(sub.href)) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; } }}
                              onClick={() => setActiveDropdown(null)}
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className="font-body text-sm transition-colors duration-150 relative pb-0.5"
                    style={{
                      color: isActive(item.href) ? 'var(--c-blue)' : 'var(--c-text-2)',
                      fontWeight: isActive(item.href) ? 600 : 400,
                    }}
                    onMouseOver={e => { if (!isActive(item.href)) (e.currentTarget as HTMLElement).style.color = 'var(--c-navy)'; }}
                    onMouseOut={e => { if (!isActive(item.href)) (e.currentTarget as HTMLElement).style.color = 'var(--c-text-2)'; }}
                  >
                    {item.name}
                    {isActive(item.href) && (
                      <span
                        className="absolute bottom-[-2px] left-0 right-0 h-[2px] rounded-full"
                        style={{ background: 'var(--c-blue)' }}
                      />
                    )}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Right: CTAs (secondary “Book demo” keeps lg nav unclamped; full wording from xl+) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              className="p-2 rounded-lg transition-colors duration-150"
              style={{ color: 'var(--c-text-2)' }}
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              to="/book-demo"
              aria-current={isActive('/book-demo') ? 'page' : undefined}
              className="btn-ghost whitespace-nowrap px-3 xl:px-4 py-2.5 font-semibold"
              style={{
                borderColor: isActive('/book-demo') ? 'var(--c-blue)' : undefined,
                color: isActive('/book-demo') ? 'var(--c-blue)' : undefined,
              }}
            >
              <span className="xl:hidden">Book demo</span>
              <span className="hidden xl:inline">Book a demo</span>
            </Link>
            <Link
              to="/contact"
              aria-current={isActive('/contact') ? 'page' : undefined}
              className="inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-lg font-body text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
              style={{ background: 'var(--c-blue)', color: '#ffffff' }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue-hover)'; }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-blue)'; }}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="lg:hidden flex items-center gap-1">
            <button
              type="button"
              className="p-2 rounded-lg transition-colors duration-150"
              style={{ color: 'var(--c-text-2)' }}
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              className="p-2 rounded-lg transition-colors duration-150"
              style={{ color: 'var(--c-text-2)' }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer — slides from right */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(15,42,74,0.3)', backdropFilter: 'blur(4px)' }}
              onClick={() => setIsMenuOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 flex flex-col lg:hidden"
              style={{ background: 'var(--c-surface)', borderLeft: '1px solid var(--c-border)' }}
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between px-5 h-16"
                style={{ borderBottom: '1px solid var(--c-border)' }}
              >
                <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                  <LocalPicture
                    webpSrc="/logo-64.webp"
                    fallbackSrc="/logo-64.png"
                    alt="Undash-cop"
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                    loading="eager"
                  />
                  <span className="font-display font-bold" style={{ color: 'var(--c-navy)' }}>Undash-cop</span>
                </Link>
                <button onClick={() => setIsMenuOpen(false)} style={{ color: 'var(--c-text-3)' }}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto py-4" style={{ borderBottom: '1px solid var(--c-border)' }}>
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.dropdown ? (
                      <>
                        <div
                          className="px-5 py-3 font-body text-sm font-medium flex items-center justify-between"
                          style={{ color: 'var(--c-text-2)', borderBottom: '1px solid var(--c-border)' }}
                        >
                          {item.name}
                          <ChevronDown className="w-4 h-4" />
                        </div>
                        {item.dropdown.map(sub => (
                          <Link
                            key={sub.name}
                            to={sub.href}
                            className="block px-8 py-2.5 font-body text-sm transition-colors duration-100"
                            style={{
                              color: isActive(sub.href) ? 'var(--c-blue)' : 'var(--c-text-2)',
                              background: isActive(sub.href) ? 'var(--c-blue-light)' : 'transparent',
                              borderBottom: '1px solid var(--c-border)',
                            }}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className="block px-5 py-3 font-body text-sm font-medium transition-colors duration-100"
                        style={{
                          color: isActive(item.href) ? 'var(--c-blue)' : 'var(--c-text-2)',
                          background: isActive(item.href) ? 'var(--c-blue-light)' : 'transparent',
                          borderBottom: '1px solid var(--c-border)',
                          fontWeight: isActive(item.href) ? 600 : 400,
                        }}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* CTAs */}
              <div className="p-5 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="btn-primary w-full justify-center text-sm py-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get a Quote
                </Link>
                <Link
                  to="/book-demo"
                  className="btn-ghost w-full justify-center text-sm py-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Book a demo
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};

export default Header;
